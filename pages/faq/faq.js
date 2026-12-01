// Page "FAQ": the overview is a map of all questions of the FAQ, every part in a row of its own (a bar above a row of cards). The map is drawn here from the data of
// layout.js (positions, wrapped titles, the routes of the lines, written by llm/faq_map/build_faq_map.py); the colours come from CSS variables (--p0-card ... in
// style.css, for the light and the dark mode), so the map follows the mode. Nothing is routed in the browser.
// There are two layouts of the map: one with a column for every part (the bar of the part above its cards, the parts side by side) and a tall one (the parts one below the
// other, a row of cards under each bar) for narrow pages; the page takes the columns when their width allows a readable size and fits the size of the map to the window. A click on a card shows what it builds on: the cards it needs have a solid frame and an arrow leading to the card, its "see also" cards a dashed frame and an arrow
// leading from the card. A second click clears the selection. A double click opens the page of the card (address #faq-N), which has a bar on top that leads back to the
// overview. A bar with the name of a part works like a card: a click chooses the part (its cards stand out), a double click opens its page (address #faq-part-II), which
// holds the texts of all its cards one below the other. The three buttons "Apply", "Derive" and "Implement" choose a reading path (FAQ_PATHS): the cards of the path stand out, arrows lead from each card to the
// next one, and below the map stand the texts of all its cards one below the other, in the order of the path. A double click on the name of a path goes to these texts.
// The texts of the cards (text/NN.js, a list of blocks, written by llm/faq_map/build_faq_pages.py) are rendered by render() below.
import { h, texNode, sym, state, eventDecay } from '../../app/common.js';
import { FAQ_PARTS, FAQ_CARDS, FAQ_PATHS, FAQ_LAYOUTS } from './layout.js';
import { inline, cardLink } from './inline.js';
import { FIGURES } from './figures.js';
import { buildDecayBlock } from './decay_block.js';
import { buildEulerPage } from '../euler/euler.js';
import { attachCorrespondence } from './correspond.js';

const VERSION = new URL(import.meta.url).search;                  // the files of a deployment carry a version in their addresses; the texts follow it
const fileUrl = name => { const u = new URL(name, import.meta.url); u.search = VERSION; return u.href; };
const nn = n => String(n).padStart(2, '0');
const pageUrl = n => fileUrl(`text/${nn(n)}.js`);
const smooth = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

/** The framed note in the place of a figure that does not exist yet. */
const pendingNote = words => h('p', { class: 'faq-pending', text: words });

/** The blocks of a page as DOM. Texts have the markup of inline.js (mathematics between $ ... $, links to cards, figures and sources).
 *  'h' a heading ({ level: 3 or 4, text }), 'p' a paragraph ({ text }), 'eq' a display equation ({ tex }; a number is set with \tag in the formula, without it the formula has none),
 *  'ul' and 'ol' lists ({ items }; refs: true makes the items of a list of sources the targets of the references), 'table' ({ head, rows }),
 *  'fold' a foldout ({ title, blocks }), 'fig' a figure ({ id, number, caption }, the picture comes from figures.js), 'related' the list of related questions ({ items: [{ n, text }] }),
 *  'decay' the block for the selected decay (card 1, decay_block.js), 'embed' a foldout that is to hold a part of another page of the site ({ title, pending }).
 *  A figure or an embedded block with pending: true is not drawn yet: the page shows a framed note in its place (the caption stays).
 *  ctx: { card, open(n), title(n), decays: the set of the hosts of the block for the selected decay }. */
function render(blocks, ctx) {
  const text = s => inline(s, ctx);
  return blocks.map(b => {
    switch (b.type) {
      case 'h': return h(`h${b.level || 3}`, {}, text(b.text));
      case 'p': return h('p', {}, text(b.text));
      case 'eq': return h('div', { class: 'faq-eq' }, texNode(`\\begin{equation*}${b.tex}\\end{equation*}`, { display: true }));      // a formula has a number when the draft gives it with \\tag
      case 'ul': return h('ul', {}, b.items.map(item => h('li', {}, text(item))));
      case 'ol': return h('ol', { class: b.refs ? 'faq-sources' : null }, b.items.map((item, k) => h('li', b.refs ? { id: `faq-ref-${ctx.card}-${k+1}` } : {}, text(item))));
      case 'table': return h('div', { class: 'faq-table-wrap' }, [h('table', { class: 'faq-table' }, [
        h('thead', {}, [h('tr', {}, b.head.map(c => h('th', {}, text(c))))]), h('tbody', {}, b.rows.map(r => h('tr', {}, r.map(c => h('td', {}, text(c))))))])]);
      case 'fold': return h('details', { class: 'faq-fold' }, [h('summary', {}, text(b.title)), ...render(b.blocks, ctx)]);
      case 'embed': {                                                       // the animation of the Euler rotations of the page "Amplitude construction" (pages/euler/euler.js)
        const euler = ctx.euler();
        const fold = h('details', { class: 'faq-fold' }, [h('summary', {}, text(b.title)), euler.animation]);
        fold.addEventListener('toggle', () => { if (fold.open) requestAnimationFrame(() => euler.render()); else euler.view.stop(); });
        return fold;
      }
      case 'fig': {
        const make = b.pending ? null : FIGURES[b.id];
        if (!make && !b.pending) throw new Error(`unknown figure ${b.id}`);
        return h('figure', { class: 'faq-figure', id: `faq-fig-${b.number}` }, [h('div', { class: 'faq-figure-body' }, [make ? make(ctx) : pendingNote('This figure has not been drawn yet.')]),
                                                                              h('figcaption', {}, [h('strong', { text: `Figure ${b.number}. ` }), ...text(b.caption)])]);
      }
      case 'related': return h('ul', { class: 'faq-related' }, b.items.map(item => h('li', {}, [cardLink(item.n, ctx), ...(item.text ? [ctx.title(item.n).endsWith('?') ? ' ' : '. ', ...text(item.text)] : [])])));   // a title that is not a question gets a full stop
      case 'decay': {
        const host = h('div', { class: 'faq-decay' });
        host.replaceChildren(...buildDecayBlock(state.payload, ctx));
        ctx.decays.add(host);
        return host;
      }
      default: throw new Error(`unknown block type ${b.type}`);
    }
  });
}

/** A formula that is wider than its box scrolls sideways; the others get no scroll bar (KaTeX sets some of them a pixel or two too wide). A formula whose number would
 *  cover its last characters scrolls too, and the number then stands at the end of the line (style.css). */
function markScrolling(root) {
  root.querySelectorAll('.faq-eq, .faq-decay-formula').forEach(node => {
    node.classList.remove('scrolls');                                                // measure the formula with the number where KaTeX puts it
    const tag = node.querySelector('.tag'), bases = node.querySelectorAll('.katex-html > .base');
    const crowded = tag && bases.length && bases[bases.length-1].getBoundingClientRect().right > tag.getBoundingClientRect().left - 8;
    node.classList.toggle('scrolls', node.scrollWidth - node.clientWidth > 4 || !!crowded);
  });
}

// ------------------------------------------------------------------ the map
const SVGNS = 'http://www.w3.org/2000/svg';
const S = (tag, attrs = {}, text) => { const e = document.createElementNS(SVGNS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
const points = d => { const v = d.match(/-?\d+(?:\.\d+)?/g).map(Number), out = []; for (let i = 0; i < v.length; i += 2) out.push([v[i], v[i+1]]); return out; };
/** The arrowhead at the end of a route: its tip is the end point, it points along the last segment. */
function arrowPoints(d) {
  const p = points(d), [x1, y1] = p[p.length-2], [x2, y2] = p[p.length-1], sign = v => (v > 0) - (v < 0), dx = sign(x2 - x1), dy = sign(y2 - y1);
  const bx = x2 - dx*9, by = y2 - dy*9, px = -dy*4.5, py = dx*4.5;
  return `${x2},${y2} ${bx+px},${by+py} ${bx-px},${by-py}`;
}
const numberButtons = (numbers, byNumber, attr) => numbers.length
  ? numbers.map(n => h('button', { type: 'button', [attr]: n, title: byNumber.get(n).title, text: String(n) }))
  : [h('span', { class: 'fm-hint', text: 'none' })];

export function buildFaqPage() {
  const byNumber = new Map(FAQ_CARDS.map(c => [c.n, c]));
  const partName = c => `Part ${FAQ_PARTS[c.part].id}: ${FAQ_PARTS[c.part].name}`;
  let selected = 0, pathKey = null, selPart = -1;                            // a card is selected, or a reading path, or a part, or nothing
  let eulerNow = null;                                                       // the Euler figures and the animation of the page that is shown: one set of them, so that they follow each other

  // ---------------- the texts of the cards: one list on the page of a card (level 1), one below the map for a reading path (level 2)
  const chips = new Set();
  const fillChip = chip => {
    const p = state.payload;
    chip.replaceChildren(h('b', { text: 'Selected decay' }), ...(p ? [sym(eventDecay(p.event)), `topology ${p.decay_topology}`] : ['no decay selected']), h('a', { href: '#dynamic', text: 'Change in the Dynamic View' }));
  };
  function makeList(level) {
    const list = { level, articles: new Map(), decays: new Set(), ticket: 0, ready: Promise.resolve(), root: h('div', { class: level === 1 ? 'faq-card-page' : 'fm-pages-list' }) };
    const context = n => {
      let euler = null;
      return { card: n, open: m => open(m, list), title: m => byNumber.get(m).title, decays: list.decays,
               euler: () => { if (!euler) { eulerNow?.view.stop(); euler = eulerNow = buildEulerPage({ parts: true }); } return euler; } };
    };
    const make = n => {
      const c = byNumber.get(n);
      const head = level === 1 ? h('h1', { class: 'page-title', text: `${n}. ${c.title}` }) : h('h2', {}, [h('span', { class: 'fm-num', text: String(n) }), c.title]);
      const article = h('article', { class: 'faq-article', id: `faq-${level === 1 ? 'page' : 'stack'}-${n}`, 'data-n': n, 'data-part': c.part }, [head]);
      if (level === 2) article.append(h('div', { class: 'part-line' }, [h('i'), partName(c)]));
      list.articles.set(n, article);
      return level === 2 ? h('div', { class: 'fm-article' }, [article]) : article;
    };
    list.show = numbers => {
      const mine = ++list.ticket;
      list.articles.clear(); list.decays.clear(); chips.forEach(chip => { if (!chip.isConnected) chips.delete(chip); });
      list.root.replaceChildren(...numbers.map(make));
      list.ready = Promise.all(numbers.map(async n => {
        let blocks;
        try { blocks = (await import(pageUrl(n))).default; } catch (e) { console.error(`card ${n}: the text could not be loaded`, e); blocks = null; }
        if (mine !== list.ticket) return;
        let nodes;
        try { nodes = blocks ? render(blocks, context(n)) : null; } catch (e) { console.error(e); nodes = null; }
        const article = list.articles.get(n);
        article.append(...(nodes || [h('p', { class: 'small', text: 'This page could not be loaded.' })]));
        if (level === 1 && article.querySelector('.faq-decay')) { const chip = h('div', { class: 'faq-event' }); fillChip(chip); chips.add(chip); article.querySelector('h1').after(chip); }
        attachCorrespondence(article);
        requestAnimationFrame(() => markScrolling(article));
      }));
    };
    list.refresh = () => {
      requestAnimationFrame(() => markScrolling(list.root));
      for (const host of list.decays) host.replaceChildren(...buildDecayBlock(state.payload, context(Number(host.closest('.faq-article')?.dataset.n) || 1)));
    };
    return list;
  }
  const stack = makeList(2), cardList = makeList(1), partList = makeList(2);
  /** A link to card m: in a list of texts that holds it (a reading path, a part), a scroll to its text; otherwise the page of the card. */
  function open(m, list) {
    if (list.level === 2 && list.articles.has(m) && list.root.offsetParent) scrollToArticle(m, list);
    else location.hash = `#faq-${m}`;
  }
  async function scrollToArticle(n, list = stack) {
    await list.ready;
    list.articles.get(n)?.scrollIntoView({ behavior: smooth(), block: 'start' });
  }

  // ---------------- the map
  const svg = S('svg', { class: 'fm', role: 'group', 'aria-label': 'Map of all questions of the FAQ, ordered by part' });
  const cardEls = new Map(), barEls = new Map();
  let gLines = null, layoutKey = null;
  const toggle = n => { selected === n ? selectCard(0) : selectCard(n); };
  /** Draws the cards and the bars of a layout ('columns' or 'tall'); the lines and the selection follow in renderMap(). */
  function drawMap(key) {
    layoutKey = key;
    const layout = FAQ_LAYOUTS[key];
    svg.setAttribute('viewBox', `0 0 ${layout.size.width} ${layout.size.height}`);
    cardEls.clear(); barEls.clear();
    const gCards = S('g'), gBars = S('g');
    gLines = S('g', { class: 'lines' });
    for (const c of FAQ_CARDS) {
      const r = layout.cards[c.n];
      const g = S('g', { class: 'card', 'data-n': c.n, 'data-part': c.part, tabindex: 0, role: 'button', 'aria-pressed': 'false', 'aria-label': `${c.n}. ${c.title}` });
      g.append(S('title', {}, 'Click: show what it builds on. Double click: open the card.'),
               S('rect', { class: 'card-bg', x: r.x, y: r.y, width: r.w, height: r.h, rx: 9 }),
               S('rect', { class: 'frame', x: r.x+1, y: r.y+1, width: r.w-2, height: r.h-2, rx: 8 }));
      const t = S('text', { 'text-anchor': 'middle' }), y0 = r.y + r.h/2 - 14*c.lines.length/2 + 14*.78;
      c.lines.forEach((l, i) => t.append(S('tspan', { x: r.x + r.w/2, y: (y0 + i*14).toFixed(1) }, l)));
      g.append(t);
      g.addEventListener('click', e => { if (e.detail > 1) return; toggle(c.n); });                  // the second click of a double click must not undo the first
      g.addEventListener('dblclick', () => { location.hash = `#faq-${c.n}`; });
      g.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (e.shiftKey) location.hash = `#faq-${c.n}`; else toggle(c.n); }
        else if (e.key === 'Escape') selectCard(0);
      });
      cardEls.set(c.n, g); gCards.append(g);
    }
    for (const b of layout.bars) {
      const g = S('g', { class: 'bar', 'data-part': b.part, tabindex: 0, role: 'button', 'aria-pressed': 'false', 'aria-label': `${FAQ_PARTS[b.part].id === '0' ? 'Part 0' : 'Part ' + FAQ_PARTS[b.part].id}: ${FAQ_PARTS[b.part].name}` });
      g.append(S('title', {}, 'Click: choose the part. Double click: open the part.'));
      g.addEventListener('click', e => { if (e.detail > 1) return; selPart === b.part ? selectCard(0) : selectPartIn(b.part); });
      g.addEventListener('dblclick', () => { location.hash = `#faq-part-${FAQ_PARTS[b.part].id}`; });
      g.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (e.shiftKey) location.hash = `#faq-part-${FAQ_PARTS[b.part].id}`; else selPart === b.part ? selectCard(0) : selectPartIn(b.part); }
        else if (e.key === 'Escape') selectCard(0);
      });
      g.append(S('rect', { class: 'bar-bg', x: b.x, y: b.y, width: b.w, height: b.h, rx: 8 }));
      if (b.lines) {                                                                                  // the bar of a column holds its title in several lines
        const t = S('text', {}), y0 = b.y + b.h/2 - 14.5*b.lines.length/2 + 14.5*.78;
        b.lines.forEach((l, i) => t.append(S('tspan', { x: b.x + 10, y: (y0 + i*14.5).toFixed(1) }, l)));
        g.append(t);
      } else g.append(S('text', { x: b.x + 12, y: b.y + b.h/2 + 4.2 }, b.title));
      gBars.append(S('rect', { class: 'bar-under', x: b.x, y: b.y, width: b.w, height: b.h, rx: 8 }), g);       // the underlay hides a line that passes beneath a dimmed bar
      barEls.set(b.part, g);
    }
    svg.replaceChildren(gCards, gLines, gBars);
    renderMap();
  }
  svg.addEventListener('click', e => { if (e.target === svg) selectCard(0); });
  svg.addEventListener('keydown', e => { if (e.key === 'Escape') selectCard(0); });

  function drawLines() {
    gLines.replaceChildren();
    const routes = FAQ_LAYOUTS[layoutKey];
    let need = [], see = [], trunk = [], root = null;
    if (selected) { const r = routes.routes[selected]; need = r.need; see = r.see; trunk = r.trunk; root = byNumber.get(selected).part; }
    else if (pathKey) need = routes.paths[pathKey];
    const part = r => byNumber.get(r.card).part;
    for (const r of see) gLines.append(S('path', { class: 'ln see', 'data-part': part(r), d: r.d }));
    for (const d of trunk) gLines.append(S('path', { class: 'trunk-under', d }), S('path', { class: 'ln see', 'data-part': root, d }));       // where the "see also" lines run together: once, in the colour of the root
    for (const r of need) gLines.append(S('path', { class: 'ln', 'data-part': part(r), d: r.d }));
    for (const r of [...need, ...see]) gLines.append(S('polygon', { class: 'arrow', 'data-part': part(r), points: arrowPoints(r.d) }));
    for (const r of [...need, ...see]) { const [x, y] = points(r.d)[0]; gLines.append(S('circle', { class: 'start', 'data-part': see.includes(r) ? root : part(r), cx: x, cy: y, r: 3.4 })); }
    gLines.style.animation = 'none'; void gLines.getBoundingClientRect(); gLines.style.animation = '';
  }

  const mapWrap = h('div', { class: 'fm-wrap' }, [svg]);
  /** Chooses the layout and the size of the map. The columns are taken when they can be shown at a readable size (at least MIN_WIDTH of their natural size); they fill
   *  the width of the page, but not more than the window is high (the whole map should be seen), though not smaller than MIN_HEIGHT. Otherwise the tall layout is shown,
   *  at most at TALL_MAX of its natural size and, on a narrow page, not below TALL_MIN (the map then scrolls sideways); it is longer than the window and the page scrolls. */
  function fit() {
    const width = mapWrap.clientWidth;
    if (!width || !mapWrap.offsetParent) return;                                                  // the page is not shown
    const MIN_WIDTH = 0.72, MIN_HEIGHT = 0.8, TALL_MAX = 0.9, TALL_MIN = 0.7;
    const columns = FAQ_LAYOUTS.columns.size, key = width/columns.width >= MIN_WIDTH ? 'columns' : 'tall';
    const size = FAQ_LAYOUTS[key].size, room = innerHeight - (mapWrap.getBoundingClientRect().top + scrollY) - 12;
    const scale = key === 'columns' ? Math.min(width/size.width, Math.max(room/size.height, MIN_HEIGHT), 1) : Math.max(Math.min(width/size.width, TALL_MAX), TALL_MIN);
    if (key !== layoutKey) drawMap(key);
    svg.style.width = `${Math.round(size.width*scale)}px`;
  }

  // ---------------- the controls: reading paths, the info about the selection, the texts of a path
  const pathButtons = FAQ_PATHS.map(p => h('button', {
    type: 'button', 'data-path': p.key, 'aria-pressed': 'false', text: p.label, title: 'Click: show the path and its texts below the map. Double click: go to the texts.',
    onclick: e => { if (e.detail > 1) return; selectPath(pathKey === p.key ? null : p.key); },
    ondblclick: () => { if (pathKey !== p.key) selectPath(p.key); scrollToStack(); }
  }));
  const bar = h('div', { class: 'fm-bar' }, [h('div', { class: 'fm-row' }, [h('span', { class: 'fm-label', text: 'Reading Path' }), h('div', { class: 'seg', role: 'group', 'aria-label': 'Reading path' }, pathButtons),
    h('span', { class: 'fm-hint', text: 'Click a card to show what it builds on, double click a card or a part to open it. Click a reading path to show its texts below the map.' })])]);
  const info = h('div', { class: 'fm-info', role: 'status', 'aria-live': 'polite' });
  const pagesHead = h('div', { class: 'fm-pages-head' });
  const pagesBox = h('div', { class: 'fm-pages', hidden: true }, [pagesHead, stack.root]);
  const scrollToStack = () => pagesBox.scrollIntoView({ behavior: smooth(), block: 'start' });

  function renderInfo() {
    const c = byNumber.get(selected), p = FAQ_PATHS.find(q => q.key === pathKey), part = FAQ_PARTS[selPart];
    const key = (cls, label, numbers, attr) => h('div', { class: 'fm-key' }, [h('span', { class: `line-key ${cls}` }), label, h('span', { class: 'fm-nums' }, numberButtons(numbers, byNumber, attr))]);
    if (c) { info.dataset.part = c.part; info.replaceChildren(h('div', { class: 'fm-title' }, [h('span', { class: 'fm-num', text: String(c.n) }), c.title]), h('div', { class: 'fm-keys' }, [key('', 'Needs', c.needs, 'data-card'), key('dashed', 'See also', c.see, 'data-card')])); }
    else if (part) { info.dataset.part = part.part; info.replaceChildren(h('div', { class: 'fm-title' }, [h('span', { class: 'fm-num', text: part.id }), part.name]), h('div', { class: 'fm-keys' }, [h('div', { class: 'fm-key' }, ['Cards', h('span', { class: 'fm-nums' }, numberButtons(part.cards, byNumber, 'data-card'))])])); }
    else if (p) { info.dataset.part = byNumber.get(p.cards[0]).part; info.replaceChildren(h('div', { class: 'fm-title', text: `Reading Path: ${p.label}` }), h('div', { class: 'fm-keys' }, [key('', 'Order', p.cards, 'data-jump')])); }
    else { delete info.dataset.part; info.replaceChildren(h('div', { class: 'fm-title none', text: 'No card selected' })); }
    info.querySelectorAll('[data-card]').forEach(b => b.addEventListener('click', () => selectCard(Number(b.dataset.card))));
    info.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => scrollToArticle(Number(b.dataset.jump))));
  }
  /** The texts of the chosen reading path below the map, or nothing. */
  function showPath() {
    const p = FAQ_PATHS.find(q => q.key === pathKey);
    pagesBox.hidden = !p;
    pagesHead.replaceChildren(...(p ? [h('h2', { text: `Reading Path: ${p.label}` })] : []));
    stack.show(p ? p.cards : []);
  }
  function renderMap() {
    const c = byNumber.get(selected);
    const involved = c ? new Set([c.n, ...c.needs, ...c.see]) : pathKey ? new Set(FAQ_PATHS.find(p => p.key === pathKey).cards) : selPart >= 0 ? new Set(FAQ_PARTS[selPart].cards) : new Set();
    svg.classList.toggle('faded', involved.size > 0);
    cardEls.forEach((g, n) => {
      const need = !!c && c.needs.includes(n);
      g.classList.toggle('sel', n === selected); g.classList.toggle('inv', involved.has(n)); g.classList.toggle('need', need); g.classList.toggle('see', !!c && !need && c.see.includes(n));
      g.setAttribute('aria-pressed', String(n === selected));
    });
    barEls.forEach((g, part) => { g.classList.toggle('dim', involved.size > 0 && ![...involved].some(n => byNumber.get(n).part === part)); g.classList.toggle('sel', part === selPart); g.setAttribute('aria-pressed', String(part === selPart)); });
    pathButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.path === pathKey)));
    drawLines(); renderInfo();
  }
  function selectCard(n) { const had = pathKey; selected = n; pathKey = null; selPart = -1; if (had) showPath(); renderMap(); }
  function selectPath(k) { selected = 0; pathKey = k || null; selPart = -1; showPath(); renderMap(); }
  function selectPartIn(i) { const had = pathKey; selected = 0; pathKey = null; selPart = i; if (had) showPath(); renderMap(); }
  drawMap('tall');
  new ResizeObserver(fit).observe(mapWrap);                                                   // the width of the page changes: the navigation is closed, the window is resized
  addEventListener('resize', fit);

  const cardRoot = h('div');                                                                   // the page of a card or of a part
  const partRoot = h('div', { class: 'faq-part-page' });
  const overview = h('div', { class: 'faq-overview' }, [bar, info, mapWrap, pagesBox]);
  addEventListener('resize', () => { markScrolling(stack.root); markScrolling(cardList.root); markScrolling(partList.root); });
  return {
    overview, card: cardRoot, fit,
    /** Fills the page of card n (the page "Card"), and chooses the card on the map, so that going back shows it. */
    showCard(n) {
      cardList.show([n]); cardRoot.replaceChildren(cardList.root);
      if (selected !== n || pathKey) selectCard(n);
      return { card: byNumber.get(n), part: FAQ_PARTS[byNumber.get(n).part], ready: cardList.ready };
    },
    /** Fills the page of a part (the texts of all its cards one below the other), and chooses the part on the map. */
    showPart(id) {
      const index = FAQ_PARTS.findIndex(q => q.id === id);
      if (index < 0) return null;
      const part = FAQ_PARTS[index];
      partList.show(part.cards);
      partRoot.replaceChildren(h('h1', { class: 'page-title', text: `Part ${part.id}: ${part.name}` }), partList.root);
      cardRoot.replaceChildren(partRoot);
      if (selPart !== index) selectPartIn(index);
      return { part, ready: partList.ready };
    },
    select: n => { if (byNumber.has(n)) selectCard(n); },
    selectPath: k => { if (FAQ_PATHS.some(p => p.key === k)) selectPath(k); },
    card_title: n => byNumber.get(n)?.title,
    /** The blocks for the selected decay on the pages that are shown, and the notes about the selection, are built again after the selection has changed. */
    refresh() { stack.refresh(); cardList.refresh(); partList.refresh(); chips.forEach(chip => { if (chip.isConnected) fillChip(chip); }); }
  };
}
