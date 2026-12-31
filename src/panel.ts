// Settings panel: a gear button and a <dialog>. The only writer of `settings`, so nothing here has to listen for changes.
// Static parts are built once. Each lamp owns one card that is added, removed or partly refilled, never re-rendered as a list.
import { channelsOf, defaultParams, modelOf, models, type ModelId } from './lights/models';
import { DMX_CHANNELS, type Aim, type Lights, type Status } from './lights/types';
import { changed, isLocalIPv4, newId, settings, ZONES, type Effect, type Fixture, type Zone } from './settings';

const ZONE_NAMES: Record<Zone, string> = { left: 'Lewa', right: 'Prawa', topLeft: 'Góra lewa', topRight: 'Góra prawa' };
const EFFECT_NAMES: Record<Effect, string> = { dim: 'Przyciemnienie', flash: 'Rozbłysk', none: 'Brak' };
const STATUS_TEXT: Record<Status, string> = {
  off: 'Sterowanie lampami jest wyłączone.',
  connecting: 'Brak połączenia z serwerem na tym komputerze. Próbuję połączyć…',
  connected: 'Wysyłam sygnał do sieci lamp. To nie potwierdza, że same lampy go odbierają.',
  offNetwork:
    'Ten komputer nie jest w sieci lamp, więc nic do nich nie dociera. Połącz Wi-Fi z siecią freeDMX (np. lightcp).',
  replaced: 'Światłami steruje teraz inna karta. Odśwież tę stronę, żeby je przejąć.',
};
const MAX_FIXTURES = 64; // sanitize() in settings.ts drops everything above this on the next load
const REFRESH_MS = 100;
const CONFIRM_MS = 4000;
const GEAR_FOCUS_MS = 5000;
// Test positions of a moving head: enough to see which way it faces and which way it turns. They never touch the settings.
const AIMS = { tilt: ['Pochylenie', [90, 128, 166]], pan: ['Obrót', [108, 128, 148]] } as const;
const FIRST_AIM: Aim = { pan: 128, tilt: 90 }; // tilted, because a head pointing straight down hardly moves its spot by panning

let uid = 0;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> = {},
  ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function setText(node: HTMLElement, text: string) {
  if (node.textContent !== text) node.textContent = text;
}

const describe = (control: HTMLElement, node: HTMLElement) => {
  node.id ||= `panel-${++uid}`;
  control.setAttribute('aria-describedby', `${control.getAttribute('aria-describedby') ?? ''} ${node.id}`.trim());
  return node;
};

function field(label: string, control: HTMLElement, hint?: string) {
  control.id = `panel-${++uid}`;
  const root = el('div', { className: 'field' }, el('label', { htmlFor: control.id }, label), control);
  if (hint) root.append(describe(control, el('p', { className: 'hint' }, hint)));
  return root;
}

function slider(
  label: string,
  range: { min: number; max: number; step: number },
  value: number,
  format: (v: number) => string,
  onInput: (v: number) => void,
  hint?: string,
) {
  const { min, max, step } = range;
  const input = el('input', { type: 'range', min: `${min}`, max: `${max}`, step: `${step}`, value: `${value}` });
  const shown = el('span', { className: 'value', ariaHidden: 'true' });
  const show = () => (shown.textContent = input.ariaValueText = format(input.valueAsNumber));
  input.addEventListener('input', () => {
    onInput(input.valueAsNumber);
    changed();
    show();
  });
  show();
  const root = field(label, input, hint);
  root.classList.add('slider');
  input.before(shown);
  return { root, input };
}

const SHARE = { min: 0, max: 1, step: 0.01 };
const percent = (v: number) => `${Math.round(v * 100)}%`;

function color(label: string, value: string, onInput: (v: string) => void) {
  const input = el('input', { type: 'color', value });
  input.addEventListener('input', () => {
    onInput(input.value);
    changed();
  });
  const root = field(label, input);
  root.classList.add('row');
  return root;
}

function checkbox(checked: boolean, onChange: (v: boolean) => void) {
  const input = el('input', { type: 'checkbox', role: 'switch', checked });
  input.addEventListener('change', () => {
    onChange(input.checked);
    changed();
  });
  return input;
}

function toggle(label: string, hint: string, checked: boolean, onChange: (v: boolean) => void) {
  const input = checkbox(checked, onChange);
  const note = el('span', { className: 'hint' }, hint);
  const name = el('span', { id: `panel-${++uid}` }, label);
  input.setAttribute('aria-labelledby', name.id);
  describe(input, note);
  return el('label', { className: 'toggle' }, el('span', {}, name, note), input);
}

function select<T extends string>(options: readonly (readonly [T, string])[], value: T, onChange: (v: T) => void) {
  const node = el('select', {}, ...options.map(([v, text]) => el('option', { value: v }, text)));
  node.value = value;
  node.addEventListener('change', () => onChange(node.value as T));
  return node;
}

/**
 * A typed field. Written on `change` (Enter, leaving the field), not on every key: "39" passes through "3", which would
 * briefly send this lamp's values to another lamp's channels.
 */
function typed(label: string, input: HTMLInputElement, problem: () => string, commit: () => void, current: () => string) {
  const root = field(label, input);
  const error = describe(input, el('p', { className: 'error', role: 'alert' }));
  root.append(error);
  const report = (text: string) => {
    setText(error, text);
    input.ariaInvalid = text ? 'true' : null;
  };
  input.addEventListener('input', () => problem() || report(''));
  input.addEventListener('change', () => {
    const text = problem();
    report(text && `${text} Nadal działa: ${current()}.`);
    if (text) return;
    commit();
    changed();
  });
  return root;
}

function integer(label: string, min: number, max: number, get: () => number, set: (v: number) => void) {
  const input = el('input', {
    type: 'number',
    min: `${min}`,
    max: `${max}`,
    step: '1',
    required: true,
    value: `${get()}`,
  });
  return typed(
    label,
    input,
    () => (input.validity.valid ? '' : `Wpisz liczbę od ${min} do ${max}.`),
    () => set(input.valueAsNumber),
    () => `${get()}`,
  );
}

const lastChannel = (f: Fixture) => f.address + channelsOf(f).length - 1;
const span = (f: Fixture) => `kanały ${f.address}–${lastChannel(f)}`;
const nameOf = (f: Fixture) => `${modelOf(f.model).label} (${span(f)})`;
const overlaps = (a: Fixture, b: Fixture) => a.address <= lastChannel(b) && b.address <= lastChannel(a);

function firstFreeAddress(f: Fixture): number | undefined {
  const probe = { ...f, address: 1 };
  for (; lastChannel(probe) <= DMX_CHANNELS; probe.address++) {
    if (!settings.fixtures.some((other) => overlaps(probe, other))) return probe.address;
  }
  return undefined;
}

function problems(f: Fixture): string {
  const list = settings.fixtures
    .filter((other) => other !== f && overlaps(f, other))
    .map((other) => `${nameOf(f)} i ${nameOf(other)} mają wspólne kanały. Zmień adres jednej z nich.`);
  if (lastChannel(f) > DMX_CHANNELS) {
    const last = DMX_CHANNELS - channelsOf(f).length + 1;
    list.push(`${nameOf(f)} wychodzi poza kanał ${DMX_CHANNELS}. Najwyższy możliwy adres to ${last}.`);
  }
  return list.join('\n');
}

const icon = (path: string) => {
  const box = el('span', { className: 'icon', ariaHidden: 'true' });
  box.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`; // constant markup only
  return box;
};
const GEAR =
  '<circle cx="12" cy="12" r="3"/><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>';
const CROSS = '<path d="M6 6l12 12M18 6L6 18"/>';

interface Card {
  root: HTMLElement;
  summary: HTMLElement;
  test: HTMLButtonElement;
  aims: { axis: keyof Aim; value: number; button: HTMLButtonElement }[]; // empty for lamps that do not move
  stop: HTMLButtonElement;
  update(): void;
}

export function createPanel({ lights, rebuild, resize }: { lights: Lights; rebuild: () => void; resize: () => void }) {
  const l = settings.lights;

  // holding an arrow key on the slider fires `change` on every repeat; one rebuild at the end is enough
  let rebuildTimer: ReturnType<typeof setTimeout> | undefined;
  const rebuildSoon = () => {
    clearTimeout(rebuildTimer);
    rebuildTimer = setTimeout(rebuild, 150);
  };

  // --- Obraz
  const extraColor = (label: string, using: string, key: 'second' | 'third') => {
    const flag = `${key}On` as const;
    const root = color(label, settings.colors[key], (v) => (settings.colors[key] = v));
    const use = checkbox(settings[flag], (v) => {
      settings[flag] = v;
      if (v) rebuildSoon();
    });
    use.ariaLabel = using;
    root.append(use);
    return root;
  };
  const freq = slider(
    'Ilość kolorowych kształtów',
    SHARE,
    settings.accentFreq,
    percent,
    (v) => (settings.accentFreq = v),
    '0% to brak, 50% to zwykła ilość. Obraz zmieni się po puszczeniu suwaka.',
  );
  freq.input.addEventListener('change', rebuildSoon);
  const picture = [
    el(
      'div',
      { className: 'group' },
      color('Kolor domyślny', settings.colors.default, (v) => (settings.colors.default = v)),
      extraColor('Drugi kolor', 'Używaj drugiego koloru', 'second'),
      extraColor('Trzeci kolor', 'Używaj trzeciego koloru', 'third'),
    ),
    el(
      'div',
      { className: 'group' },
      field(
        'Limit rozdzielczości',
        select([['1080', 'Full HD'], ['1440', 'QHD (1440p)'], ['2160', '4K UHD']] as const, settings.resolution, (value) => {
          settings.resolution = value;
          resize();
          changed();
        }),
        'Na dużym ekranie wybierz wyższy limit. Jeśli przejścia tracą płynność, wróć do Full HD.',
      ),
      freq.root,
      toggle(
        'Białe tło',
        'Co kilka minut tło na chwilę robi się białe.',
        settings.whiteBackground,
        (v) => (settings.whiteBackground = v),
      ),
    ),
  ];

  // --- Światła
  const status = el('p', { className: 'status', role: 'status' });
  const host = el('input', { type: 'text', value: l.host, autocomplete: 'off', spellcheck: false, inputMode: 'decimal' });
  const meters = ZONES.map((zone) => {
    const bar = el('meter', { min: 0, max: 1, ariaLabel: ZONE_NAMES[zone] });
    const active = el('span', { className: 'active' }, 'efekt');
    return { zone, bar, active, root: el('div', { className: 'meter' }, el('span', {}, ZONE_NAMES[zone]), bar, active) };
  });
  const perSceneChanged = () => dialog.classList.toggle('per-scene', l.perScene);
  const group = (title: string, ...children: Node[]) => el('div', { className: 'group' }, el('h3', {}, title), ...children);
  const lighting = [
    el(
      'div',
      { className: 'group' },
      toggle('Sterowanie lampami', 'Główny włącznik. Po wyłączeniu lampy gasną, a obraz działa dalej.', l.on, (v) => {
        l.on = v;
        if (!v) lights.test(null);
        refresh();
      }),
      status,
    ),
    group(
      'Połączenie',
      typed(
        'Adres IP urządzenia freeDMX',
        host,
        () => (isLocalIPv4(host.value.trim()) ? '' : 'Wpisz adres z sieci lokalnej, na przykład 192.168.4.1.'),
        () => (l.host = host.value = host.value.trim()),
        () => l.host,
      ),
      el(
        'div',
        { className: 'columns' },
        integer('Net', 0, 127, () => l.net, (v) => (l.net = v)),
        integer('Subnet', 0, 15, () => l.subnet, (v) => (l.subnet = v)),
        integer('Universe', 0, 15, () => l.universe, (v) => (l.universe = v)),
      ),
    ),
    group(
      'Kolor i efekt',
      color('Kolor bazowy lamp', l.color, (v) => (l.color = v)),
      slider('Jasność', SHARE, l.brightness, percent, (v) => (l.brightness = v)).root,
      field(
        'Efekt',
        select(Object.entries(EFFECT_NAMES) as [Effect, string][], l.effect, (v) => {
          l.effect = v;
          changed();
        }),
          'Reakcja na kolor przy krawędzi. W scenach sterujących lampami wybierz „Brak”, żeby wyłączyć reakcję na ruch obrazu.',
      ),
      slider('Siła efektu', SHARE, l.strength, percent, (v) => (l.strength = v)).root,
      slider(
        'Czułość',
        SHARE,
        l.sensitivity,
        percent,
        (v) => (l.sensitivity = v),
        'Im wyższa, tym mniejszy kształt uruchamia efekt.',
      ).root,
      slider(
        'Najkrótsza przerwa między efektami',
        { min: 0.5, max: 15, step: 0.5 },
        l.gap,
        (v) => `${v.toLocaleString('pl')} s`,
        (v) => (l.gap = v),
        'Liczona osobno dla każdej strony.',
      ).root,
    ),
    group(
      'Podgląd stref na żywo',
      el('p', { className: 'hint' }, 'Paski pokazują sygnał ze sceny lub ilość koloru przy krawędziach obrazu.'),
      ...meters.map((m) => m.root),
    ),
    group(
      'Zachowanie',
      slider('Tempo głowic', SHARE, l.movement, percent, (v) => (l.movement = v), 'Jak daleko się wychylają, ustawisz niżej przy każdej lampie.').root,
      slider('Pulsowanie LED parów', SHARE, l.pulse, percent, (v) => (l.pulse = v), 'Na zmianę lewy i prawy, a przy włączonej symetrii razem.').root,
      toggle('Symetria', 'Obie strony reagują razem, a głowy ruszają się lustrzanie.', l.symmetry, (v) => (l.symmetry = v)),
      toggle('Fala przez ramę', 'Efekt z boku trafia najpierw do głowy, chwilę później do TourLED.', l.wave, (v) => (l.wave = v)),
      toggle(
        'Układ na scenę',
        'Obraz prowadzi figury głowic, obrót Quad Phase i wzory Revo. W sześciu nowych scenach LED-y czasem przechodzą w biel. Wyłącz, żeby ustawić wzór i obrót ręcznie.',
        l.perScene,
        (v) => {
          l.perScene = v;
          perSceneChanged();
        },
      ),
      toggle('Przygaszanie przy białym tle', 'Lampy ciemnieją, gdy tło robi się białe.', l.counter, (v) => (l.counter = v)),
      toggle('Oddychanie', 'TourLED lekko falują razem z jasnością obrazu.', l.breathing, (v) => (l.breathing = v)),
    ),
  ];

  // --- Lampy
  const cards = new Map<string, Card>();
  const list = el('ul', { className: 'lamps' });
  const testHint = el('p', { className: 'hint', id: `panel-${++uid}` });
  const updateCards = () => cards.forEach((c) => c.update());

  function addCard(f: Fixture): Card {
    const title = el('span', { className: 'title', id: `panel-${++uid}` });
    const info = el('span', { className: 'hint' });
    const warning = el('p', { className: 'error', role: 'status' });
    const test = el('button', { type: 'button', className: 'test' });
    test.setAttribute('aria-describedby', `${title.id} ${testHint.id}`);
    test.addEventListener('click', () => {
      lights.test(lights.testing === f.id ? null : f.id);
      refresh();
    });

    const stop = el('button', { type: 'button' }, 'Zatrzymaj test');
    stop.addEventListener('click', () => {
      lights.test(null);
      refresh();
    });
    const aims: Card['aims'] = [];
    const positions = () => {
      aims.length = 0;
      if (!('panCenter' in f.params)) return [];
      const rows = (['tilt', 'pan'] as const).map((axis) => {
        const [name, values] = AIMS[axis];
        const label = el('span', { id: `panel-${++uid}` }, name);
        const buttons = values.map((value) => {
          const button = el('button', { type: 'button', ariaLabel: `${name} ${value}` }, `${value}`);
          button.addEventListener('click', () => {
            const from = (lights.testing === f.id && lights.aim) || FIRST_AIM;
            lights.test(f.id, { ...from, [axis]: value });
            refresh();
          });
          aims.push({ axis, value, button });
          return button;
        });
        const row = el('div', { className: 'aims', role: 'group' }, label, ...buttons);
        row.setAttribute('aria-labelledby', label.id);
        return row;
      });
      const hint = 'Głowica jedzie tam od razu po kliknięciu. Zapisane ustawienia się nie zmieniają.';
      return [el('div', { className: 'field' }, el('h3', {}, 'Test pozycji'), el('p', { className: 'hint' }, hint), ...rows, stop)];
    };

    // the parts that depend on the model; refilled only when the model changes
    const perModel = el('div', { className: 'group' });
    const fill = () => {
      const model = modelOf(f.model);
      const mode = select(Object.keys(model.modes).map((m) => [m, m] as const), f.mode, (v) => {
        f.mode = v;
        changed();
        updateCards();
      });
      perModel.replaceChildren(
        el(
          'div',
          { className: 'columns' },
          field('Tryb', mode),
          integer('Adres', 1, DMX_CHANNELS, () => f.address, (v) => {
            f.address = v;
            updateCards();
          }),
        ),
        ...positions(),
        ...model.params.map((p) => {
          const hint =
            p.key === 'wheel'
              ? 'Instrukcja lampy nie podaje, gdzie jest czerwony. Przesuwaj, aż głowa zaświeci na czerwono.'
              : p.key === 'speed'
                ? 'Najszybciej jest na jednym z końców, 0 albo 255. Klikaj pozycje testowe i zostaw ten szybszy.'
                : undefined;
          const { root } = slider(p.label, { ...p, step: 1 }, f.params[p.key] ?? p.def, String, (v) => {
            f.params[p.key] = v;
            if (p.key.endsWith('Center') && lights.testing === f.id) lights.test(f.id); // follow the slider, not the test position
          }, hint);
          root.classList.toggle('manual', !!p.perScene);
          return root;
        }),
      );
    };
    fill();

    const model = select(
      Object.entries(models).map(([id, m]) => [id as ModelId, m.label] as const),
      f.model,
      (v) => {
        f.model = v;
        f.mode = Object.keys(modelOf(v).modes)[0]!;
        f.params = defaultParams(v);
        changed();
        fill();
        updateCards();
      },
    );
    const zone = select(ZONES.map((z) => [z, ZONE_NAMES[z]] as const), f.zone, (v) => {
      f.zone = v;
      changed();
      updateCards();
    });

    const remove = el('button', { type: 'button', className: 'remove' }, 'Usuń lampę');
    let armed: ReturnType<typeof setTimeout> | undefined;
    remove.addEventListener('click', (e) => {
      if (e.detail > 1) return; // a double click must not confirm its own question
      if (!armed) {
        remove.textContent = 'Kliknij jeszcze raz, żeby usunąć';
        armed = setTimeout(() => {
          armed = undefined;
          remove.textContent = 'Usuń lampę';
        }, CONFIRM_MS);
        return;
      }
      clearTimeout(armed);
      if (lights.testing === f.id) lights.test(null);
      const next = (root.nextElementSibling ?? root.previousElementSibling)?.querySelector('summary');
      settings.fixtures.splice(settings.fixtures.indexOf(f), 1);
      cards.delete(f.id);
      root.remove();
      (next ?? addButton).focus();
      changed();
      updateCards();
    });

    const summary = el('summary', {}, el('span', {}, title, info));
    const root = el(
      'li',
      {},
      test,
      el(
        'details',
        {},
        summary,
        el('div', { className: 'group body' }, field('Model', model), field('Miejsce', zone), perModel, remove),
      ),
      warning,
    );
    const card: Card = {
      root,
      summary,
      test,
      aims,
      stop,
      update() {
        setText(title, modelOf(f.model).label);
        setText(info, `${ZONE_NAMES[f.zone]}, tryb ${f.mode}, ${span(f)}`);
        setText(warning, problems(f));
      },
    };
    cards.set(f.id, card);
    list.append(root);
    return card;
  }

  let newModel = Object.keys(models)[0] as ModelId;
  const addError = el('p', { className: 'error', role: 'alert' });
  const addButton = el('button', { type: 'button' }, 'Dodaj');
  addButton.addEventListener('click', () => {
    const f: Fixture = {
      id: newId(),
      model: newModel,
      mode: Object.keys(modelOf(newModel).modes)[0]!,
      address: 1,
      zone: 'left',
      params: defaultParams(newModel),
    };
    const address = firstFreeAddress(f);
    if (settings.fixtures.length >= MAX_FIXTURES || !address) {
      setText(addError, address ? `Można dodać najwyżej ${MAX_FIXTURES} lampy.` : 'Brak wolnych kanałów na tę lampę.');
      return;
    }
    setText(addError, '');
    f.address = address;
    settings.fixtures.push(f);
    changed();
    const card = addCard(f);
    updateCards();
    refresh();
    card.root.querySelector('details')!.open = true;
    card.summary.focus({ preventScroll: true });
    card.root.scrollIntoView({ block: 'nearest' });
  });
  settings.fixtures.forEach(addCard);
  updateCards();
  const newLamp = field(
    'Nowa lampa',
    select(Object.entries(models).map(([id, m]) => [id as ModelId, m.label] as const), newModel, (v) => (newModel = v)),
    'Dostanie pierwszy wolny adres.',
  );
  newLamp.classList.add('add');
  newLamp.append(addButton, addError);

  // --- dialog
  const section = (title: string, ...children: Node[]) => {
    const heading = el('h2', { id: `panel-${++uid}`, tabIndex: -1 }, title);
    const root = el('section', {}, heading, ...children);
    root.setAttribute('aria-labelledby', heading.id);
    const jump = el('button', { type: 'button' }, title);
    jump.addEventListener('click', () => {
      root.scrollIntoView();
      heading.focus({ preventScroll: true });
    });
    return { root, jump };
  };
  const sections = [
    section('Obraz', ...picture),
    section('Światła', ...lighting),
    section('Lampy', testHint, list, newLamp),
  ];
  const heading = el('h1', { id: `panel-${++uid}` }, 'Ustawienia');
  const close = el('button', { type: 'button', className: 'icon-button', ariaLabel: 'Zamknij ustawienia' }, icon(CROSS));
  const dialog = el(
    'dialog',
    { className: 'panel' },
    el('header', {}, heading, close, el('nav', { ariaLabel: 'Sekcje' }, ...sections.map((s) => s.jump))),
    el('div', { className: 'scroll' }, ...sections.map((s) => s.root)),
  );
  dialog.setAttribute('aria-labelledby', heading.id);
  dialog.setAttribute('closedby', 'any'); // Esc and a click on the backdrop; a slider dragged out of the panel does not count
  perSceneChanged();

  function refresh() {
    setText(status, STATUS_TEXT[lights.status]);
    status.dataset.status = lights.status;
    for (const m of meters) {
      const { level, active } = lights.zones[m.zone];
      m.bar.value = level;
      m.active.classList.toggle('on', active);
    }
    setText(
      testHint,
      !l.on
        ? 'Przycisk „Sprawdź” działa dopiero po włączeniu sterowania lampami w sekcji Światła.'
        : lights.status === 'connected'
          ? '„Sprawdź” świeci tylko tą jedną lampą i samo kończy się po 2 minutach. Potem lampy od razu wracają do pokazu.'
          : 'Sygnał nie dochodzi teraz do lamp, więc „Sprawdź” żadnej nie zaświeci.',
    );
    for (const [id, card] of cards) {
      const testing = lights.testing === id;
      card.test.disabled = !l.on;
      card.test.classList.toggle('on', testing);
      setText(card.test, testing ? 'Zatrzymaj' : 'Sprawdź');
      card.stop.disabled = !testing;
      for (const { axis, value, button } of card.aims) {
        button.disabled = !l.on;
        button.ariaPressed = `${testing && lights.aim?.[axis] === value}`;
      }
    }
  }

  // In page fullscreen (F) the browser would use Esc to leave fullscreen instead of closing the panel.
  const keyboard = (navigator as any).keyboard;
  let live: ReturnType<typeof setInterval> | undefined;
  const gear = el('button', { type: 'button', className: 'gear', ariaLabel: 'Ustawienia' }, icon(GEAR));
  gear.addEventListener('click', () => {
    if (dialog.open) return;
    dialog.showModal();
    refresh();
    clearInterval(live);
    live = setInterval(refresh, REFRESH_MS);
    keyboard?.lock?.(['Escape'])?.catch(() => {});
  });
  dialog.addEventListener('close', () => {
    lights.test(null);
    clearInterval(live);
    keyboard?.unlock?.();
  });
  close.addEventListener('click', (e) => {
    if (e.detail < 2) dialog.close(); // it sits where the gear was: a double click on the gear must not close the panel
  });
  dialog.addEventListener('keydown', (e) => {
    e.stopPropagation(); // F, N and arrows belong to the window
    if (e.repeat && e.key === 'Enter') e.preventDefault(); // a held Enter would press a button many times
  });

  // focus returns here after closing; without this a focused gear would stay on the big screen all night
  let gearTimer: ReturnType<typeof setTimeout> | undefined;
  gear.addEventListener('focus', () => {
    clearTimeout(gearTimer);
    gearTimer = setTimeout(() => gear.blur(), GEAR_FOCUS_MS);
  });

  document.body.append(gear, dialog);
  return {
    get open() {
      return dialog.open;
    },
    showGear(visible: boolean) {
      gear.classList.toggle('visible', visible);
    },
  };
}
