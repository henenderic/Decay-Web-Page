// The frame of the site: light and dark mode, the navigation on the left, the drawer on narrow screens, the decay description that the pages of the Dynamic View share
// and the table of contents on the right. The pages themselves are built in app.js and pages/.
import { $, h } from './common.js';
import { FAQ_PARTS, FAQ_CARDS } from '../pages/faq/layout.js';

const TITLE = 'DEMOS Cascade Decay Frames';
/** The pages of the Dynamic View: they depend on the decay and share one decay description. */
export const DYNAMIC_VIEW = new Set(['dynamic', 'amplitude', 'next', 'greenwich']);
export const PAGE_TITLES = {
  home: 'Home', dynamic: 'Animation', amplitude: 'Amplitude Construction', next: 'Next Step', greenwich: 'Greenwich Convention',
  notation: 'Notation', faq: 'FAQ Overview', impressum: 'Legal Notice', privacy: 'Privacy'
};

// ------------------------------------------------------------------ light and dark mode
export function initTheme() {
  const current = () => document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const apply = theme => { document.documentElement.dataset.theme = theme; $('ic-moon').hidden = theme === 'dark'; $('ic-sun').hidden = theme !== 'dark'; document.dispatchEvent(new CustomEvent('themechange')); };
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) { /* storage can be blocked */ }
  apply(saved === 'dark' || saved === 'light' ? saved : current());
  $('theme').addEventListener('click', () => {
    const theme = current() === 'dark' ? 'light' : 'dark';
    apply(theme);
    try { localStorage.setItem('theme', theme); } catch (e) { /* the choice then holds for this visit only */ }
  });
}

// ------------------------------------------------------------------ navigation
const link = (route, text, extra = []) => h('a', { href: `#${route}`, 'data-route': route }, [text, ...extra]);

const cardLink = c => h('a', { href: `#faq-${c.n}`, 'data-route': `faq-${c.n}` }, [h('b', { text: String(c.n) }), h('span', { text: c.title })]);
const EXTERNAL = '<svg class="ext-mark" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';

/** The navigation on the left: the pages, the parts of the FAQ with their cards, the links to the legal pages. */
export function buildNav() {
  const parts = FAQ_PARTS.map(p => h('details', {}, [
    h('summary', {}, [h('i', { class: 'dot', style: `background:var(--p${p.part}-dot)` }), h('span', { class: 'part-sum', text: `Part ${p.id}: ${p.name}` })]),
    h('div', { class: 'cards' }, p.cards.map(n => cardLink(FAQ_CARDS.find(c => c.n === n))))
  ]));
  const consortium = h('a', { href: 'https://democratizing-models.github.io/', target: '_blank', rel: 'noopener' });
  consortium.innerHTML = `DEMOS Consortium${EXTERNAL}`;
  $('nav').replaceChildren(
    link('home', 'Home'),
    h('div', { class: 'nav-group', text: 'Dynamic View' }),
    link('dynamic', 'Animation'), link('amplitude', 'Amplitude Construction'),
    link('next', 'Next Step', [h('span', { class: 'badge', title: 'Needs a reference topology that differs from the topology of the decay', text: '2 topologies' })]),
    Object.assign(link('greenwich', 'Greenwich Convention'), { hidden: true }),
    h('div', { class: 'nav-group', text: 'Learn' }),
    link('notation', 'Notation'), link('faq', 'FAQ Overview'), ...parts,
    h('div', { class: 'nav-group', text: 'About' }),
    consortium, link('impressum', 'Legal Notice'), link('privacy', 'Privacy')
  );
}

/** Which pages exist for the decay that is shown: Next Step needs a second topology (the entry is dimmed without), the Greenwich page is there only when the core makes it. */
export function updateNav({ next, greenwich }) {
  $('nav').querySelector('[data-route="next"]').classList.toggle('off', !next);
  $('nav').querySelector('[data-route="greenwich"]').hidden = !greenwich;
}

export function setActive(route) {
  const nav = $('nav');
  nav.querySelectorAll('a[data-route]').forEach(a => a.classList.toggle('on', a.dataset.route === route));
  nav.querySelectorAll('details').forEach(d => { if (d.querySelector('a.on')) d.open = true; });
  nav.querySelector('a.on')?.scrollIntoView({ block: 'nearest' });
}

/** The menu button: on a narrow screen it opens the navigation as a drawer, on a wide one it hides the navigation or shows it again (the choice is kept), which gives the
 *  page more room, for example for the map of the FAQ. */
export function initDrawer() {
  const narrow = () => matchMedia('(max-width: 960px)').matches;
  const body = document.body, button = $('menu');
  const showing = () => narrow() ? body.classList.contains('nav-open') : !body.classList.contains('nav-collapsed');
  const sync = () => button.setAttribute('aria-expanded', String(showing()));
  const closeDrawer = () => { body.classList.remove('nav-open'); sync(); };
  try { body.classList.toggle('nav-collapsed', localStorage.getItem('nav-collapsed') === '1'); } catch (e) { /* storage can be blocked */ }
  button.addEventListener('click', () => {
    if (narrow()) body.classList.toggle('nav-open');
    else {
      body.classList.toggle('nav-collapsed');
      try { localStorage.setItem('nav-collapsed', body.classList.contains('nav-collapsed') ? '1' : '0'); } catch (e) { /* the choice then holds for this visit only */ }
    }
    sync();
  });
  $('backdrop').addEventListener('click', closeDrawer);
  $('nav').addEventListener('click', e => { if (e.target.closest('a') && narrow()) closeDrawer(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
  addEventListener('resize', sync);
  sync();
}

// ------------------------------------------------------------------ the decay description of the Dynamic View
/** The decay description stands on every page of the Dynamic View: open on the animation, closed (one line with the decay) on the others. */
export function placeDecayPanel(page) {
  if (!DYNAMIC_VIEW.has(page)) return;
  const panel = $('decay-description');
  document.querySelector(`#page-${page} .dv-slot`).append(panel);
  panel.open = page === 'dynamic';
}

// ------------------------------------------------------------------ title and table of contents
export function setTitle(title) { document.title = title ? `${title} · ${TITLE}` : TITLE; }

let spyLinks = [];
function spy() {
  if (!spyLinks.length) return;
  let current = spyLinks[0];
  for (const a of spyLinks) if (a.target.getBoundingClientRect().top < 120) current = a;
  spyLinks.forEach(a => a.link.classList.toggle('on', a === current));
}
addEventListener('scroll', spy, { passive: true });

/** The table of contents on the right: the headings of the page that is shown (legal pages and the pages of the cards of the FAQ). Without headings the column is gone. */
export function buildToc(page) {
  const heads = [...document.querySelectorAll(`#page-${page} .prose h2, #page-${page} .faq-card-page .faq-article > h3, #page-${page} .faq-part-page .faq-article > h2`)];
  heads.forEach((e, i) => { if (!e.id) e.id = `toc-${page}-${i}`; });
  const toc = $('toc');
  toc.replaceChildren(...(heads.length > 1 ? [h('h4', { text: 'On This Page' }), ...heads.map(target => {
    const badge = target.querySelector('.fm-num'), label = badge ? `${badge.textContent}. ${target.textContent.slice(badge.textContent.length)}` : target.textContent;      // a card in a list has its number in a badge
    const a = h('a', { href: `#${page}`, text: label, onclick: e => { e.preventDefault(); target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } });
    return a;
  })] : []));
  $('content').classList.toggle('has-toc', toc.childElementCount > 0);
  const links = [...toc.querySelectorAll('a')];
  spyLinks = links.map((link, i) => ({ link, target: heads[i] }));
  spy();
}
