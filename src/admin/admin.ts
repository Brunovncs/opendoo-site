import { startAuthentication, startRegistration } from '@simplewebauthn/browser';
import centroids from './country-centroids.json';
import world from './world-land.json';

/**
 * The private /admin/ page: passkey sign-in, then anonymous site statistics from worker/admin.ts,
 * after the OpenController and Texel dashboards. Portuguese only.
 */

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const DAYS_KEY = 'opendoo:admin-days';

type Num = number;
interface Stats {
  totals: { visitors: Num; views: Num; downloads: Num; downloaders: Num; github: Num };
  unit: 'hour' | 'day';
  timeline: { t: string; visitors: Num; views: Num; downloads: Num }[];
  hours: { h: Num; visitors: Num; views: Num }[];
  recent: { at: string; path: string; source: string; ref_host: string | null; campaign: string | null; country: string | null; city: string | null; device: string | null }[];
  places: { country: string; city: string | null; lat: Num | null; lon: Num | null; visitors: Num; downloaders: Num; mins: Num | null }[];
  sources: { source: string; visitors: Num; downloaders: Num }[];
  referrers: { host: string; visitors: Num; downloaders: Num }[];
  campaigns: { source: string; medium: string | null; campaign: string | null; visitors: Num; downloaders: Num }[];
  landing: { path: string; visitors: Num; downloaders: Num }[];
  pages: { path: string; views: Num; visitors: Num; secs: Num | null; scroll: Num | null }[];
  clicks: { name: string; label: string | null; n: Num; visitors: Num }[];
  countries: { key: string; visitors: Num; downloaders: Num; mins: Num | null }[];
  systems: { key: string; visitors: Num }[];
  devices: { key: string; visitors: Num }[];
  browsers: { key: string; visitors: Num }[];
  langs: { key: string; visitors: Num }[];
  bots: { bot: string; hits: Num; pages: Num; last: string }[];
  botPages: { bot: string; path: string; hits: Num }[];
}
interface Prev {
  totals: { visitors: Num; downloaders: Num; github: Num };
  sources: { source: string; visitors: Num }[];
  countries: string[];
}
interface AppLive { today: Num; freshToday: Num; reportsToday: Num; lastPing: Num | null }
interface Live { now5: Num; now30: Num; hour: Num; today: Num; yesterday: Num; downloadsToday: Num; lastView: Num | null; lastDownload: Num | null; app: AppLive | null }
interface AppReport { id: Num; at: string; install: string | null; version: string | null; lang: string | null; os: string | null; message: string; email: string | null; context: string | null; country: string | null; diagnostics: boolean }
interface App {
  totals: { active: Num; fresh: Num; runs: Num; failed: Num; reports: Num };
  prev: { active: Num; fresh: Num; reports: Num };
  unit: 'hour' | 'day';
  timeline: { t: string; active: Num; fresh: Num }[];
  cohorts: { week: string; installs: Num; back: Num[]; open: Num[] }[];
  versions: { key: string; installs: Num }[];
  langs: { key: string; installs: Num }[];
  systems: { key: string; installs: Num }[];
  countries: { key: string; installs: Num }[];
  failures: { cause: string; n: Num; installs: Num }[];
  reports: AppReport[];
}

const AI = new Set(['chatgpt', 'perplexity', 'claude', 'gemini', 'copilot', 'deepseek', 'grok', 'meta-ai', 'mistral', 'phind']);
const AI_BOT = /gpt|claude|perplexity|openai|anthropic|gemini|meta|mistral|duckassist/i;

// ---- formatting -----------------------------------------------------------------------------

const int = new Intl.NumberFormat('pt-BR');
const fmt = (n: number | null | undefined) => int.format(Number(n) || 0);
const pct = (part: number, whole: number) => (whole ? `${new Intl.NumberFormat('pt-BR', { maximumFractionDigits: part / whole < 0.1 ? 1 : 0 }).format((part / whole) * 100)}%` : '–');
const ago = (m: number | null | undefined) => (m == null ? '–' : m < 1 ? 'agora' : m < 60 ? `há ${m} min` : m < 1440 ? `há ${Math.floor(m / 60)} h` : `há ${Math.floor(m / 1440)} d`);
const secs = (s: number | null) => (s == null ? '–' : s < 60 ? `${Math.round(s)} s` : `${Math.floor(s / 60)} min ${Math.round(s % 60)} s`);
const stamp = (t: string) => `${t.slice(8, 10)}/${t.slice(5, 7)} ${t.slice(11, 16)}`;
const regions = new Intl.DisplayNames(['pt-BR'], { type: 'region' });
const countryName = (code: string | null) => {
  if (!code || code === '?') return 'Desconhecido';
  try {
    return regions.of(code) ?? code;
  } catch {
    return code;
  }
};
const SOURCE_NAMES: Record<string, string> = {
  direct: 'Direto', internal: 'Do próprio site', chatgpt: 'ChatGPT', github: 'GitHub', youtube: 'YouTube', duckduckgo: 'DuckDuckGo',
  deepseek: 'DeepSeek', 'meta-ai': 'Meta AI', x: 'X', opencontroller: 'OpenController', alternativeto: 'AlternativeTo', hackernews: 'Hacker News',
};
const sourceName = (s: string) => SOURCE_NAMES[s] ?? s.charAt(0).toUpperCase() + s.slice(1);

// ---- DOM helpers ----------------------------------------------------------------------------

function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: { className?: string; text?: string; title?: string } = {}, ...children: (Node | string)[]) {
  const node = document.createElement(tag);
  if (props.className) node.className = props.className;
  if (props.text !== undefined) node.textContent = props.text;
  if (props.title) node.title = props.title;
  node.append(...children);
  return node;
}

type Cell = string | number | Node;
interface Col<R> { label: string; value: (r: R) => Cell; num?: boolean }

/** A table with a faint bar behind each row, sized by `bar`. Long tables show `max` rows and a toggle. */
function table<R>(target: HTMLElement, rows: R[], cols: Col<R>[], opts: { bar?: (r: R) => number; max?: number; empty?: string } = {}) {
  if (!rows.length) return target.replaceChildren(el('p', { className: 'table-empty', text: opts.empty ?? 'Nada no período.' }));
  const top = opts.bar ? Math.max(...rows.map(opts.bar), 1) : 0;
  const max = opts.max ?? 12;
  const head = el('thead', {}, el('tr', {}, ...cols.map((c) => el('th', { className: c.num ? 'num' : '', text: c.label }))));
  const body = el('tbody');
  rows.forEach((r, i) => {
    const tr = el('tr', {}, ...cols.map((c) => el('td', { className: c.num ? 'num' : '' }, (() => { const v = c.value(r); return v instanceof Node ? v : String(v); })())));
    if (opts.bar) tr.style.setProperty('--bar', `${(opts.bar(r) / top) * 100}%`);
    if (i >= max) tr.hidden = true;
    body.append(tr);
  });
  const parts: Node[] = [el('table', { className: opts.bar ? 'bars' : '' }, head, body)];
  if (rows.length > max) {
    const more = el('button', { className: 'more', text: `Ver todos (${rows.length})` });
    more.type = 'button';
    more.addEventListener('click', () => {
      body.querySelectorAll('tr').forEach((tr) => (tr.hidden = false));
      more.remove();
    });
    parts.push(more);
  }
  target.replaceChildren(...parts);
}

const muted = (text: string) => el('span', { className: 'muted', text });

// ---- charts ---------------------------------------------------------------------------------

const SVG = 'http://www.w3.org/2000/svg';
function svg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>) {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

function niceMax(max: number) {
  if (max <= 0) return { top: 1, ticks: [0, 1] };
  const step = 10 ** Math.floor(Math.log10(max / 3));
  const units = [1, 2, 2.5, 5, 10].map((m) => m * step).filter((u) => Number.isInteger(u));
  const unit = units.find((s) => Math.ceil(max / s) <= 4) ?? Math.max(step * 10, 1);
  const top = Math.ceil(max / unit) * unit;
  return { top, ticks: Array.from({ length: Math.round(top / unit) + 1 }, (_, i) => i * unit) };
}

function showTip(event: MouseEvent, title: string, lines: { color: string; label: string; value: string }[]) {
  const t = $('chart-tip');
  t.replaceChildren(
    el('b', { text: title }),
    ...lines.map((l) => {
      const swatch = el('i');
      swatch.style.background = l.color;
      return el('div', {}, swatch, l.label, el('em', { text: l.value }));
    }),
  );
  t.hidden = false;
  const w = t.offsetWidth, h = t.offsetHeight;
  t.style.left = `${Math.max(8, Math.min(event.clientX + 14, innerWidth - w - 8))}px`;
  t.style.top = `${event.clientY + 14 + h > innerHeight - 8 ? Math.max(8, event.clientY - h - 14) : event.clientY + 14}px`;
}
const hideTip = () => ($('chart-tip').hidden = true);

interface Series<R> { label: string; color: string; value: (r: R) => number }

function legend(target: HTMLElement, series: { label: string; color: string }[]) {
  target.replaceChildren(
    ...series.map((s) => {
      const swatch = el('i');
      swatch.style.background = s.color;
      return el('span', {}, swatch, s.label);
    }),
  );
}

/** Overlapping columns (the first series behind, wider), with a tooltip per column. */
function chart<R>(target: HTMLElement, rows: R[], series: Series<R>[], label: (r: R) => string, tipTitle = label) {
  const width = target.clientWidth || 600;
  const height = target.clientHeight || 200;
  const maxV = Math.max(0, ...rows.flatMap((r) => series.map((s) => s.value(r))));
  if (!maxV) return target.replaceChildren(el('div', { className: 'chart-empty', text: 'Sem dados no período.' }));
  const { top, ticks } = niceMax(maxV);
  const m = { l: 36, r: 6, t: 8, b: 22 };
  const plotW = width - m.l - m.r;
  const plotH = height - m.t - m.b;
  const band = plotW / rows.length;
  const y = (v: number) => m.t + plotH - (v / top) * plotH;
  const x = (i: number) => m.l + band * i + band / 2;
  const root = svg('svg', { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': series.map((s) => s.label).join(', ') });
  for (const t of ticks) {
    root.append(svg('line', { class: 'grid', x1: m.l, x2: width - m.r, y1: y(t), y2: y(t) }));
    const tx = svg('text', { x: m.l - 6, y: y(t) + 4, 'text-anchor': 'end' });
    tx.textContent = int.format(t);
    root.append(tx);
  }
  const every = Math.max(1, Math.ceil(rows.length / Math.max(2, Math.floor(plotW / 48))));
  rows.forEach((r, i) => {
    if ((rows.length - 1 - i) % every) return;
    const tx = svg('text', { x: x(i), y: height - 6, 'text-anchor': 'middle' });
    tx.textContent = label(r);
    root.append(tx);
  });
  series.forEach((s, k) => {
    const barW = Math.max(1.5, Math.min(22, band * (k ? 0.4 : 0.72)));
    rows.forEach((r, i) => {
      const v = s.value(r);
      if (!v) return;
      const h = Math.max(plotH - (y(v) - m.t), 1);
      root.append(svg('rect', { x: x(i) - barW / 2, y: m.t + plotH - h, width: barW, height: h, rx: Math.min(3, barW / 2), fill: s.color }));
    });
  });
  rows.forEach((r, i) => {
    const hit = svg('rect', { class: 'hit', x: m.l + band * i, y: m.t, width: band, height: plotH });
    hit.addEventListener('mousemove', (event) => showTip(event, tipTitle(r), series.map((s) => ({ color: s.color, label: s.label, value: fmt(s.value(r)) }))));
    hit.addEventListener('mouseleave', hideTip);
    root.append(hit);
  });
  target.replaceChildren(root);
}

// ---- world map ------------------------------------------------------------------------------

/** Natural Earth land sampled every 1.5° (copied from the OpenController site), drawn equirectangular. */
const MW = 1000;
const UNIT = MW / 360;
const MH = (world.top - world.bottom) * UNIT;
const px = (lon: number) => (lon + 180) * UNIT;
const py = (lat: number) => (world.top - lat) * UNIT;
const LAND = (() => {
  const s = world.step * UNIT;
  const r = (n: number) => Math.round(n * 10) / 10;
  let d = '';
  world.land.forEach((runs, row) => {
    for (const run of runs.split(' ').filter(Boolean)) {
      const [start, length] = run.split(':').map(Number);
      for (let col = start; col < start + length; col++) d += `M${r((col + 0.5) * s)} ${r((row + 0.5) * s)}h0`;
    }
  });
  return d;
})();

interface Place { key: string; name: string; lat: number; lon: number; visitors: number; downloaders: number; mins: number | null }

function drawMap(target: HTMLElement, places: Place[], size: number) {
  const root = svg('svg', { viewBox: `0 0 ${MW} ${MH}`, role: 'img', 'aria-label': `Mapa com ${places.length} lugares` });
  root.append(svg('path', { d: LAND, class: 'land' }));
  const top = Math.max(...places.map((p) => p.visitors), 1);
  const dots = places.map((p) => ({ ...p, r: 2.5 + size * Math.sqrt(p.visitors / top) })).sort((a, b) => b.r - a.r);
  for (const p of dots) {
    const g = svg('g', {});
    const live = p.mins !== null && p.mins < 60;
    const cx = px(p.lon), cy = py(p.lat);
    if (live) g.append(svg('circle', { cx, cy, r: p.r, class: 'ping' }));
    g.append(svg('circle', { cx, cy, r: p.r, class: live ? 'dot live' : 'dot' }));
    const core = p.r * Math.sqrt(Math.min(p.downloaders / Math.max(p.visitors, 1), 1));
    if (core > 0) g.append(svg('circle', { cx, cy, r: core, class: 'core' }));
    g.addEventListener('mousemove', (event) =>
      showTip(event, p.name, [
        { color: 'transparent', label: 'Visitantes', value: fmt(p.visitors) },
        { color: 'transparent', label: 'Baixaram', value: fmt(p.downloaders) },
        { color: 'transparent', label: 'Última visita', value: ago(p.mins) },
      ]),
    );
    g.addEventListener('mouseleave', hideTip);
    root.append(g);
  }
  target.replaceChildren(root);
  if (!places.length) target.append(el('p', { className: 'map-empty', text: 'Sem visitas no período.' }));
}

let placeMode: 'country' | 'city' = 'country';

function renderPlaces(s: Stats) {
  const centers = centroids as Record<string, number[]>;
  const visitors = s.totals.visitors;
  if (placeMode === 'country') {
    const rows = s.countries;
    drawMap($('map'), rows.flatMap((c) => (centers[c.key] ? [{ key: c.key, name: countryName(c.key), lat: centers[c.key][0], lon: centers[c.key][1], visitors: c.visitors, downloaders: c.downloaders, mins: c.mins }] : [])), 20);
    table($('places'), rows, [
      { label: 'País', value: (r) => countryName(r.key) },
      { label: 'Visitantes', value: (r) => fmt(r.visitors), num: true },
      { label: 'Baixaram', value: (r) => fmt(r.downloaders), num: true },
      { label: 'Do total', value: (r) => pct(r.visitors, visitors), num: true },
      { label: 'Última', value: (r) => ago(r.mins), num: true },
    ], { bar: (r) => r.visitors, max: 10 });
  } else {
    const rows = s.places.filter((p) => p.city && p.lat !== null && p.lon !== null);
    drawMap($('map'), rows.map((c) => ({ key: `${c.country}|${c.city}`, name: `${c.city}, ${countryName(c.country)}`, lat: c.lat!, lon: c.lon!, visitors: c.visitors, downloaders: c.downloaders, mins: c.mins })), 7);
    table($('places'), rows, [
      { label: 'Cidade', value: (r) => `${r.city}, ${countryName(r.country)}` },
      { label: 'Visitantes', value: (r) => fmt(r.visitors), num: true },
      { label: 'Baixaram', value: (r) => fmt(r.downloaders), num: true },
      { label: 'Última', value: (r) => ago(r.mins), num: true },
    ], { bar: (r) => r.visitors, max: 10, empty: 'Nenhuma cidade no período.' });
  }
  for (const b of $('place-mode').querySelectorAll<HTMLButtonElement>('button')) b.setAttribute('aria-pressed', String(b.dataset.mode === placeMode));
}

// ---- sections -------------------------------------------------------------------------------

const css = (name: string) => getComputedStyle(document.body).getPropertyValue(name).trim();

function trend(now: number, before: number | undefined) {
  if (before === undefined) return null;
  if (!before) return now ? el('span', { className: 'trend up', text: 'novo' }) : null;
  const change = (now - before) / before;
  if (Math.abs(change) < 0.05) return el('span', { className: 'trend', text: '=' });
  return el('span', { className: `trend ${change > 0 ? 'up' : 'down'}`, text: `${change > 0 ? '+' : ''}${Math.round(change * 100)}%` });
}

function tile(label: string, value: number, before: number | undefined, note?: string) {
  const head = el('p', { className: 'tile-value', text: fmt(value) });
  const t = trend(value, before);
  if (t) head.append(t);
  return el('div', { className: 'tile' }, el('p', { className: 'tile-label', text: label }), head, ...(note ? [el('p', { className: 'tile-note', text: note })] : []));
}

function renderTiles(s: Stats, prev: Prev | null) {
  const t = s.totals;
  const p = prev?.totals;
  const fromAI = s.sources.filter((r) => AI.has(r.source)).reduce((n, r) => n + r.visitors, 0);
  const prevAI = prev ? prev.sources.filter((r) => AI.has(r.source)).reduce((n, r) => n + r.visitors, 0) : undefined;
  const agents = s.bots.filter((b) => AI_BOT.test(b.bot)).reduce((n, b) => n + b.hits, 0);
  $('tiles').replaceChildren(
    tile('Visitantes', t.visitors, p?.visitors, `${fmt(t.views)} páginas vistas`),
    tile('Clicaram em baixar', t.downloaders, p?.downloaders, `${pct(t.downloaders, t.visitors)} dos visitantes`),
    tile('Cliques em baixar', t.downloads, undefined, 'contando repetições'),
    tile('Foram ao GitHub', t.github, p?.github, `${pct(t.github, t.visitors)} dos visitantes`),
    tile('Vieram de IAs', fromAI, prevAI, 'ChatGPT, Claude, Perplexity…'),
    tile('Lido por IAs', agents, undefined, 'páginas abertas por assistentes'),
  );
}

/** A few lines worth a look: what moved against the period before, and what is new. */
function renderSignals(s: Stats, prev: Prev | null) {
  const lines: Node[] = [];
  const add = (tone: 'good' | 'bad' | 'info', text: string) => lines.push(el('li', { className: tone, text }));
  if (prev) {
    const before = prev.totals.visitors;
    const now = s.totals.visitors;
    if (before >= 10 && Math.abs(now - before) / before >= 0.25) add(now > before ? 'good' : 'bad', `Visitantes ${now > before ? 'subiram' : 'caíram'} ${Math.round((Math.abs(now - before) / before) * 100)}% contra o período anterior (${fmt(before)} → ${fmt(now)}).`);
    const known = new Set(prev.sources.map((r) => r.source));
    const fresh = s.sources.filter((r) => !known.has(r.source) && r.source !== 'direct' && r.visitors >= 2);
    if (fresh.length) add('info', `Origens novas: ${fresh.slice(0, 5).map((r) => `${sourceName(r.source)} (${fmt(r.visitors)})`).join(', ')}.`);
    const seen = new Set(prev.countries);
    const countries = s.countries.filter((c) => c.key !== '?' && !seen.has(c.key));
    if (countries.length && prev.countries.length) add('info', `Países novos: ${countries.slice(0, 6).map((c) => countryName(c.key)).join(', ')}${countries.length > 6 ? ` e mais ${countries.length - 6}` : ''}.`);
  }
  const best = [...s.sources].filter((r) => r.visitors >= 5).sort((a, b) => b.downloaders / b.visitors - a.downloaders / a.visitors)[0];
  if (best && best.downloaders) add('good', `Quem vem de ${sourceName(best.source)} baixa mais: ${pct(best.downloaders, best.visitors)} de ${fmt(best.visitors)}.`);
  const page = s.pages.find((p) => p.views >= 10 && p.secs !== null && p.secs < 8);
  if (page) add('bad', `${page.path} tem ${fmt(page.views)} visitas e as pessoas saem em ${secs(page.secs)}.`);
  const agents = s.bots.filter((b) => AI_BOT.test(b.bot)).reduce((n, b) => n + b.hits, 0);
  if (agents) add('info', `Assistentes de IA leram ${fmt(agents)} páginas do site no período.`);
  if (!lines.length) add('info', 'Nada fora do normal no período.');
  $('signals').replaceChildren(el('h2', { text: 'Pra olhar' }), el('ul', {}, ...lines));
}

function renderLive(l: Live) {
  const n = (v: number) => el('b', { text: fmt(v) });
  const dot = el('span', { className: `pulse ${l.now5 ? 'on' : ''}` });
  $('live').replaceChildren(
    el('span', { title: 'Atualiza a cada minuto' }, dot, n(l.now5), ' agora ', muted(`/ ${fmt(l.now30)} em 30 min`)),
    el('span', {}, n(l.hour), ' na última hora'),
    el('span', { title: `${fmt(l.yesterday)} ontem até esta hora` }, n(l.today), ' hoje ', muted(`/ ${fmt(l.yesterday)} ontem`)),
    el('span', {}, n(l.downloadsToday), ' downloads hoje'),
    el('span', {}, 'último acesso ', el('b', { text: ago(l.lastView) })),
    el('span', {}, 'último download ', el('b', { text: ago(l.lastDownload) })),
    ...(l.app
      ? [
          el('span', { className: 'live-app' }, n(l.app.today), ' no app hoje ', muted(`/ ${fmt(l.app.freshToday)} novos`)),
          el('span', {}, n(l.app.reportsToday), ' relatos hoje'),
          el('span', {}, 'último sinal do app ', el('b', { text: ago(l.app.lastPing) })),
        ]
      : []),
  );
}

// ---- the app --------------------------------------------------------------------------------

const LANG_NAMES: Record<string, string> = { en: 'Inglês', 'pt-BR': 'Português', es: 'Espanhol', fr: 'Francês', 'zh-CN': 'Chinês', ja: 'Japonês' };
const CAUSE_NAMES: Record<string, string> = {
  auth: 'Login da IA', credits: 'Sem créditos', rateLimit: 'Limite por minuto', usageLimit: 'Limite do plano', down: 'IA fora do ar',
  network: 'Rede', timeout: 'Tempo esgotado', stalled: 'Travou', contextTooLong: 'Conversa longa demais', noModel: 'Modelo indisponível',
  noTools: 'Sem ferramentas', moderation: 'Bloqueada pela IA', cutOff: 'Resposta cortada', interrupted: 'Interrompida',
  emptyAnswer: 'Resposta vazia', notInstalled: 'IA não instalada', nodeMissing: 'Node.js ausente', storage: 'Disco ou arquivo',
  permission: 'Permissão do Windows', unknown: 'Desconhecida',
};
const causeName = (c: string) => CAUSE_NAMES[c] ?? c;

function renderApp(a: App) {
  const t = a.totals;
  $('app-tiles').replaceChildren(
    tile('Usaram o app', t.active, a.prev.active, 'instalações que abriram'),
    tile('Instalações novas', t.fresh, a.prev.fresh, 'primeira abertura no período'),
    tile('Ações rodadas', t.runs, undefined, t.active ? `${new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }).format(t.runs / t.active)} por instalação` : undefined),
    tile('Ações com falha', t.failed, undefined, `${pct(t.failed, t.runs)} das ações`),
    tile('Relatos', t.reports, a.prev.reports, 'enviados pelo app'),
  );

  const label = (r: App['timeline'][number]) => (a.unit === 'hour' ? `${r.t.slice(11, 13)}h` : `${r.t.slice(8, 10)}/${r.t.slice(5, 7)}`);
  const active = { label: 'Usaram', color: css('--accent') || '#b8993f', value: (r: App['timeline'][number]) => r.active };
  const fresh = { label: 'Novas', color: css('--accent-hi') || '#ffeaa7', value: (r: App['timeline'][number]) => r.fresh };
  legend($('app-timeline-legend'), [active, fresh]);
  chart($('app-timeline'), a.timeline, [active, fresh], label, (r) => (a.unit === 'hour' ? stamp(r.t) : `${r.t.slice(8, 10)}/${r.t.slice(5, 7)}`));

  const share = (back: number, open: number) => (open ? el('span', { title: `${fmt(back)} de ${fmt(open)}` }, pct(back, open)) : muted('–'));
  table($('app-cohorts'), a.cohorts, [
    { label: 'Semana', value: (c) => `${c.week.slice(8, 10)}/${c.week.slice(5, 7)}` },
    { label: 'Novas', value: (c) => fmt(c.installs), num: true },
    ...[0, 1, 2, 3].map((k) => ({ label: `Sem. ${k + 1}`, value: (c: App['cohorts'][number]) => share(c.back[k], c.open[k]), num: true })),
  ], { empty: 'Nenhuma instalação nova nas últimas 8 semanas.' });

  table($('app-failures'), a.failures, [
    { label: 'Causa', value: (r) => causeName(r.cause) },
    { label: 'Vezes', value: (r) => fmt(r.n), num: true },
    { label: 'Instalações', value: (r) => fmt(r.installs), num: true },
  ], { bar: (r) => r.n, empty: 'Nenhuma falha no período.' });
  table($('app-countries'), a.countries, [
    { label: 'País', value: (r) => countryName(r.key) },
    { label: 'Instalações', value: (r) => fmt(r.installs), num: true },
  ], { bar: (r) => r.installs });
  const breakdown = (id: string, title: string, rows: { key: string; installs: Num }[], name: (k: string) => string = (k) => k) =>
    table($(id), rows, [{ label: title, value: (r) => (r.key === '?' ? muted('Desconhecido') : name(r.key)) }, { label: '', value: (r) => fmt(r.installs), num: true }], { bar: (r) => r.installs, max: 8 });
  breakdown('app-versions', 'Versão', a.versions);
  breakdown('app-langs', 'Idioma', a.langs, (k) => LANG_NAMES[k] ?? k);
  breakdown('app-systems', 'Windows', a.systems);

  if (!a.reports.length) return $('app-reports').replaceChildren(el('p', { className: 'table-empty', text: 'Nenhum relato no período.' }));
  $('app-reports').replaceChildren(
    ...a.reports.map((r) => {
      const meta = [stamp(r.at), r.version && `v${r.version}`, r.lang && (LANG_NAMES[r.lang] ?? r.lang), r.os, r.country && countryName(r.country), r.context].filter(Boolean).join(' · ');
      const parts: Node[] = [el('p', { className: 'report-meta', text: meta }), el('p', { className: 'report-text', text: r.message })];
      if (r.email) {
        const mail = el('a', { text: r.email });
        (mail as HTMLAnchorElement).href = `mailto:${r.email}`;
        parts.push(el('p', { className: 'report-mail' }, 'Responder: ', mail));
      }
      if (r.diagnostics) {
        const box = el('details', { className: 'report-diag' }, el('summary', { text: 'Diagnóstico' }));
        box.addEventListener('toggle', async () => {
          if (!(box as HTMLDetailsElement).open || box.querySelector('pre')) return;
          const res = await api<{ diagnostics: string | null }>(`view=report&id=${r.id}`).catch(() => null);
          box.append(el('pre', { text: res?.status === 200 ? (res.data.diagnostics ?? '') : 'Não deu para carregar.' }));
        }, { once: false });
        parts.push(box);
      }
      return el('article', { className: 'report' }, ...parts);
    }),
  );
}

const CLICK_NAMES: Record<string, string> = { download: 'Baixou', outbound: 'Link externo', link: 'Link', button: 'Botão', expand: 'Abriu' };

function render(s: Stats, prev: Prev | null, days: number) {
  const range = days === 1 ? 'últimas 24 horas' : `últimos ${days} dias`;
  $('admin-range').textContent = `${range[0].toUpperCase()}${range.slice(1)} · visitante é por dia: o mesmo navegador em dois dias conta duas vezes.`;
  renderTiles(s, prev);
  renderSignals(s, prev);
  renderPlaces(s);

  const accent = css('--accent') || '#b8993f';
  const accentHi = css('--accent-hi') || '#ffeaa7';
  const tl = [{ label: 'Visitantes', color: 'rgb(255 255 255 / 0.18)', value: (r: Stats['timeline'][number]) => r.visitors }, { label: 'Cliques em baixar', color: accentHi, value: (r: Stats['timeline'][number]) => r.downloads }];
  legend($('timeline-legend'), tl);
  const tlLabel = (r: Stats['timeline'][number]) => (s.unit === 'hour' ? `${r.t.slice(11, 13)}h` : `${r.t.slice(8, 10)}/${r.t.slice(5, 7)}`);
  chart($('timeline'), s.timeline, tl, tlLabel, (r) => (s.unit === 'hour' ? stamp(r.t) : `${r.t.slice(8, 10)}/${r.t.slice(5, 7)}`));
  chart($('hours'), s.hours, [{ label: 'Visitantes', color: accent, value: (r) => r.visitors }], (r) => `${r.h}h`);

  const visitors = s.totals.visitors;
  table($('sources'), s.sources, [
    { label: 'Origem', value: (r) => (AI.has(r.source) ? el('span', {}, sourceName(r.source), ' ', el('span', { className: 'tag', text: 'IA' })) : sourceName(r.source)) },
    { label: 'Visitantes', value: (r) => fmt(r.visitors), num: true },
    { label: 'Baixaram', value: (r) => fmt(r.downloaders), num: true },
    { label: 'Taxa', value: (r) => pct(r.downloaders, r.visitors), num: true },
  ], { bar: (r) => r.visitors });
  table($('referrers'), s.referrers, [
    { label: 'Site', value: (r) => r.host },
    { label: 'Visitantes', value: (r) => fmt(r.visitors), num: true },
    { label: 'Baixaram', value: (r) => fmt(r.downloaders), num: true },
  ], { bar: (r) => r.visitors, max: 8 });
  table($('campaigns'), s.campaigns, [
    { label: 'Campanha', value: (r) => [r.source, r.medium, r.campaign].filter(Boolean).join(' / ') },
    { label: 'Visitantes', value: (r) => fmt(r.visitors), num: true },
    { label: 'Baixaram', value: (r) => fmt(r.downloaders), num: true },
  ], { bar: (r) => r.visitors, max: 8, empty: 'Nenhum link com utm no período.' });
  table($('landing'), s.landing, [
    { label: 'Página', value: (r) => r.path },
    { label: 'Visitantes', value: (r) => fmt(r.visitors), num: true },
    { label: 'Baixaram', value: (r) => fmt(r.downloaders), num: true },
    { label: 'Do total', value: (r) => pct(r.visitors, visitors), num: true },
  ], { bar: (r) => r.visitors });
  table($('pages'), s.pages, [
    { label: 'Página', value: (r) => r.path },
    { label: 'Vistas', value: (r) => fmt(r.views), num: true },
    { label: 'Visitantes', value: (r) => fmt(r.visitors), num: true },
    { label: 'Tempo', value: (r) => secs(r.secs), num: true },
    { label: 'Rolagem', value: (r) => (r.scroll == null ? '–' : `${r.scroll}%`), num: true },
  ], { bar: (r) => r.views });
  table($('clicks'), s.clicks, [
    { label: 'Clique', value: (r) => el('span', {}, el('span', { className: `tag ${r.name === 'download' ? 'accent' : ''}`, text: CLICK_NAMES[r.name] ?? r.name }), ' ', r.label ?? '') },
    { label: 'Vezes', value: (r) => fmt(r.n), num: true },
    { label: 'Pessoas', value: (r) => fmt(r.visitors), num: true },
  ], { bar: (r) => r.n });
  const who = (target: string, label: string, rows: { key: string; visitors: number }[], name: (k: string) => string = (k) => (k === '?' ? 'Desconhecido' : k)) =>
    table($(target), rows, [
      { label, value: (r) => name(r.key) },
      { label: 'Visitantes', value: (r) => pct(r.visitors, visitors), num: true },
    ], { bar: (r) => r.visitors, max: 6 });
  who('systems', 'Sistema', s.systems);
  who('devices', 'Aparelho', s.devices, (k) => ({ desktop: 'Computador', mobile: 'Celular', tablet: 'Tablet' })[k] ?? (k === '?' ? 'Desconhecido' : k));
  who('browsers', 'Navegador', s.browsers);
  who('langs', 'Idioma do site', s.langs);
  table($('bots'), s.bots, [
    { label: 'Robô', value: (r) => r.bot },
    { label: 'Acessos', value: (r) => fmt(r.hits), num: true },
    { label: 'Páginas', value: (r) => fmt(r.pages), num: true },
    { label: 'Último', value: (r) => stamp(r.last), num: true },
  ], { bar: (r) => r.hits, empty: 'Nenhum robô no período.' });
  table($('bot-pages'), s.botPages, [
    { label: 'Página', value: (r) => r.path },
    { label: 'Robô', value: (r) => r.bot },
    { label: 'Acessos', value: (r) => fmt(r.hits), num: true },
  ], { bar: (r) => r.hits, max: 10, empty: 'Nenhum robô no período.' });
  table($('recent'), s.recent, [
    { label: 'Quando', value: (r) => stamp(r.at) },
    { label: 'Página', value: (r) => r.path },
    { label: 'Origem', value: (r) => [sourceName(r.source), r.ref_host, r.campaign].filter(Boolean).join(' · ') },
    { label: 'Onde', value: (r) => [r.city, countryName(r.country)].filter(Boolean).join(', ') },
    { label: 'Aparelho', value: (r) => r.device ?? '–' },
  ], { max: 60 });
  last = s;
  lastPrev = prev;
}


let last: Stats | null = null;
let lastPrev: Prev | null = null;
let liveTimer = 0;

const getDays = () => {
  const d = Number(localStorage.getItem(DAYS_KEY));
  return [1, 7, 30, 90, 365].includes(d) ? d : 30;
};

async function api<T>(query: string, init?: RequestInit): Promise<{ status: number; data: T }> {
  const res = await fetch(`/api/admin?${query}`, { cache: 'no-store', credentials: 'same-origin', ...init });
  const data = (await res.json().catch(() => ({}))) as T;
  return { status: res.status, data };
}

const post = <T>(action: string, body: object = {}) => api<T & { error?: string }>(`action=${action}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

function gate(title: string, text: string, mode: 'login' | 'setup' | 'none') {
  $('admin-body').hidden = true;
  $('admin-controls').hidden = true;
  $('admin-gate').hidden = false;
  $('gate-title').textContent = title;
  $('gate-text').textContent = text;
  $('setup-form').hidden = mode !== 'setup';
  $('login-btn').hidden = mode !== 'login';
}

const ERRORS: Record<string, string> = {
  migration: 'Falta rodar a migração do D1 (npx wrangler d1 migrations apply opendoo-site --remote).',
  rate: 'Tentativas demais. Espere um pouco.',
  forbidden: 'Token errado, ou já existe uma passkey.',
  expired: 'Demorou demais. Tente de novo.',
  unverified: 'A passkey não foi aceita.',
  unknown: 'Essa passkey não é deste painel.',
  origin: 'Origem diferente da configurada (ADMIN_ORIGIN).',
};
const say = (id: string, error: string | undefined) => ($(id).textContent = error ? (ERRORS[error] ?? `Erro: ${error}`) : '');

async function register(setupToken?: string, msg = 'gate-msg') {
  try {
    const opts = await post<{ options: Parameters<typeof startRegistration>[0]['optionsJSON']; challengeId: string }>('register-options', { setupToken });
    if (opts.status !== 200) return say(msg, opts.data.error);
    const response = await startRegistration({ optionsJSON: opts.data.options });
    const name = navigator.userAgent.includes('Mobile') ? 'celular' : 'computador';
    const done = await post('register', { setupToken, challengeId: opts.data.challengeId, response, name });
    if (done.status !== 200) return say(msg, done.data.error);
    $(msg).textContent = 'Passkey criada.';
    if (msg === 'gate-msg') void boot();
  } catch (e) {
    $(msg).textContent = (e as Error).name === 'NotAllowedError' ? 'Cancelado.' : (e as Error).message;
  }
}

async function login() {
  try {
    const opts = await post<{ options: Parameters<typeof startAuthentication>[0]['optionsJSON']; challengeId: string }>('login-options');
    if (opts.status !== 200) return say('gate-msg', opts.data.error);
    const response = await startAuthentication({ optionsJSON: opts.data.options });
    const done = await post('login', { challengeId: opts.data.challengeId, response });
    if (done.status !== 200) return say('gate-msg', done.data.error);
    void boot();
  } catch (e) {
    $('gate-msg').textContent = (e as Error).name === 'NotAllowedError' ? 'Cancelado.' : (e as Error).message;
  }
}

async function loadLive() {
  if (document.visibilityState !== 'visible') return;
  const res = await api<Live>('view=live').catch(() => null);
  if (res?.status === 200) renderLive(res.data);
}

async function load(days = getDays()) {
  for (const b of document.querySelectorAll<HTMLButtonElement>('[data-days]')) b.setAttribute('aria-pressed', String(Number(b.dataset.days) === days));
  $('admin-body').classList.add('is-loading');
  const res = await api<{ stats: Stats; prev: Prev | null; error?: string }>(`view=stats&days=${days}`);
  $('admin-body').classList.remove('is-loading');
  if (res.status === 401) return gate('Entrar', 'A sessão expirou.', 'login');
  if (res.status !== 200) return gate('Não deu', ERRORS[res.data.error ?? ''] ?? `Erro ${res.status}.`, 'none');
  render(res.data.stats, res.data.prev, days);
  const app = await api<{ app: App }>(`view=app&days=${days}`).catch(() => null);
  if (app?.status === 200) {
    lastApp = app.data.app;
    renderApp(app.data.app);
  } else $('app-tiles').replaceChildren(el('p', { className: 'table-empty', text: 'Os números do app não carregaram.' }));
}
let lastApp: App | null = null;

async function boot() {
  const res = await api<{ signedIn?: boolean; setup?: boolean; error?: string }>('view=session').catch(() => null);
  if (!res || res.status !== 200) return gate('Não deu', ERRORS[res?.data.error ?? ''] ?? 'O painel não respondeu.', 'none');
  if (!res.data.signedIn)
    return res.data.setup
      ? gate('Primeiro acesso', 'Ainda não há passkey. Cole o ADMIN_SETUP_TOKEN para criar a primeira; depois apague o segredo no Cloudflare.', 'setup')
      : gate('Entrar', 'Use a passkey deste painel.', 'login');
  $('admin-gate').hidden = true;
  $('admin-body').hidden = false;
  $('admin-controls').hidden = false;
  await Promise.all([load(), loadLive()]);
  clearInterval(liveTimer);
  liveTimer = window.setInterval(loadLive, 60_000);
}

document.addEventListener('visibilitychange', () => void loadLive());
$('admin-controls').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-days]');
  if (!b) return;
  localStorage.setItem(DAYS_KEY, b.dataset.days!);
  void load(Number(b.dataset.days));
});
$('admin-reload').addEventListener('click', () => void Promise.all([load(), loadLive()]));
$('place-mode').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-mode]');
  if (!b || !last) return;
  placeMode = b.dataset.mode as typeof placeMode;
  renderPlaces(last);
});
$('setup-form').addEventListener('submit', (e) => {
  e.preventDefault();
  void register($<HTMLInputElement>('setup-token').value.trim());
});
$('login-btn').addEventListener('click', () => void login());
$('add-passkey').addEventListener('click', () => void register(undefined, 'foot-msg'));
$('logout').addEventListener('click', async () => {
  await post('logout');
  clearInterval(liveTimer);
  gate('Entrar', 'Você saiu.', 'login');
});
let resize = 0;
addEventListener('resize', () => {
  clearTimeout(resize);
  resize = window.setTimeout(() => {
    if (last) render(last, lastPrev, getDays());
    if (lastApp) renderApp(lastApp);
  }, 200);
});

void boot();
