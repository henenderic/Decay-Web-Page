import { $, h, sym, state, setStatus, eventDecay } from './common.js';
import { buildAnimations } from '../pages/dynamic/transport.js';
import { buildAmplitudePage } from '../pages/amplitude/page.js';
import { buildGreenwichPanel } from '../pages/greenwich/greenwich.js';
import { buildNextStepPage } from '../pages/next-step/nextstep.js';
import { buildFaqPage } from '../pages/faq/faq.js';
import { initDecayForm, formToEvent, eventToForm, buildExample } from './decay_form.js';
import { initTheme, initDrawer, buildNav, updateNav, setActive, placeDecayPanel, setTitle, buildToc, DYNAMIC_VIEW, PAGE_TITLES } from './shell.js';
import { buildPayload } from '../core/payload.js';
import { initialEventFromAddress } from '../core/address.js';

function showError(message) { const e = $('error'); e.hidden = !message; e.textContent = message || ''; }

let timer = null;
function changed() {
  setStatus('Input changed', 'stale');
  clearTimeout(timer);
  timer = setTimeout(() => compute(), 450);
}

/** Centres the animation in the window (after an explicit request to compute; the form stands on the same page). */
function revealAnimation() {
  if (state.page !== 'dynamic') return;
  (state.animations[0]?.root.querySelector('.card-main') || $('animations')).scrollIntoView({ block: 'center' });
}

async function compute({ reveal = false } = {}) {
  clearTimeout(timer);
  let event;
  try { event = formToEvent(); } catch (e) { showError(e.message); setStatus('The input is incomplete. The display shows the last valid event.', 'stale'); return; }
  const id = ++state.requestId;
  setStatus('Computing frames', 'busy');
  try {
    const data = buildPayload(event);                                               // the computation core runs in the browser
    if (id !== state.requestId) return;
    showError('');
    state.payload = data;
    rebuild();
    setStatus('');
    if (reveal) revealAnimation();
  } catch (e) {
    if (id !== state.requestId) return;
    showError(e.message);
    setStatus('The input cannot be evaluated. The display shows the last valid event.', 'stale');
  }
}

// ------------------------------------------------------------------ pages
// The address names the page: #home, #dynamic (the animation), #amplitude, #next, #greenwich, #notation, #faq (the overview), #faq-3 (the page of card 3), #faq-part-II (the page of part II),
// #impressum, #privacy; #euler opens the foldout of the Euler rotations on the page "Amplitude Construction". Without an address the site starts at the home page,
// with an event in the address (?event=...) at the animation.
function parseAddress() {
  const hash = location.hash.slice(1), card = /^faq-(\d+)$/.exec(hash), part = /^faq-part-(0|I|II|III|IV|V|VI)$/.exec(hash);
  if (card) return { page: 'card', card: Number(card[1]) };
  if (part) return { page: 'card', part: part[1] };
  if (hash === 'euler') return { page: 'amplitude', euler: true };
  if (PAGE_TITLES[hash]) return { page: hash };
  return { page: state.config?.initial_event && !hash ? 'dynamic' : 'home' };
}

let shown = null;                                                                   // the page and card that are shown
/** Shows the page that the address names; pages that were built lazily are drawn when they become visible. */
function route() {
  let { page, card, part, euler } = parseAddress();
  if (page === 'greenwich' && !state.pages.greenwich) page = 'dynamic';
  const faq = state.pages.faq, info = page === 'card' && faq ? (part ? faq.showPart(part) : faq.showCard(card)) : null;
  if (page === 'card' && !info) page = 'faq';
  const key = `${page}:${card ?? part ?? ''}`, changed = key !== shown;
  shown = key;
  document.querySelectorAll('.page').forEach(p => { p.hidden = p.dataset.page !== page; });
  state.page = page;
  setActive(page === 'card' ? (part ? null : `faq-${card}`) : page);
  if (part && info) $('nav').querySelectorAll('details')[info.part.part].open = true;
  placeDecayPanel(page);
  $('card-bar').hidden = page !== 'card';
  if (info) {
    const p = info.part;
    $('card-bar-part').replaceChildren(h('i', { style: `background:var(--p${p.part}-dot)` }), `Part ${p.id}: ${p.name}`);
    $('card-bar-n').textContent = part ? `Cards ${p.cards[0]} to ${p.cards[p.cards.length-1]}` : `Card ${card} of 27`;
  }
  const title = !info ? PAGE_TITLES[page] : part ? `Part ${info.part.id}: ${info.part.name}` : `${card}. ${info.card.title}`;
  setTitle(page === 'home' ? '' : title);
  buildToc(page);
  info?.ready.then(() => buildToc(page));                                         // the text of a card arrives after the page is shown
  if (changed && !euler) window.scrollTo(0, 0);
  drawPage();
  if (euler) { const section = state.pages.amplitude?.openEuler(); if (section) requestAnimationFrame(() => section.scrollIntoView?.({ block: 'start' })); }
}
/** The pages with figures draw them when they are shown. */
function drawPage() {
  requestAnimationFrame(() => {
    const name = state.page;
    if (name === 'dynamic') state.animations.forEach(v => v.render());
    else if (name === 'amplitude') state.pages.amplitude?.draw();
    else if (name === 'greenwich') state.pages.greenwich?.draw();
    else if (name === 'next') state.pages.next?.render();
    else if (name === 'faq') state.pages.faq?.fit();
  });
}
/** Goes to a page of the application (the address changes, the back button returns). */
function go(name) {
  const target = `#${name}`;
  if (location.hash !== target) history.pushState(null, '', target);
  route();
}
state.showPage = go;
/** The Euler rotations are a foldout of the page "Amplitude Construction": show that page and open the section. */
state.showEuler = () => {
  go('amplitude');
  const section = state.pages.amplitude?.openEuler();
  if (section) requestAnimationFrame(() => section.scrollIntoView?.({ block: 'start' }));
};

function rebuild() {
  const p = state.payload;
  $('result-title').replaceChildren('Decay ', sym(eventDecay(p.event)));
  $('result-subtitle').textContent = `Reference topology ${p.reference_label}: ${p.reference_topology}   ·   decay topology ${p.decay_label}: ${p.decay_topology}`;
  const warnings = [...p.warnings, ...p.figures.flatMap(f => f.warnings)];
  $('warnings').hidden = !warnings.length;
  $('warnings').textContent = [...new Set(warnings)].join('\n');
  state.animations.forEach(sim => sim.stop?.());
  state.pages.greenwich?.stop?.(); state.pages.next?.view.stop(); state.pages.euler?.view.stop();
  state.animations = buildAnimations(p);
  $('animations').replaceChildren(...state.animations.map(sim => sim.root));
  // explanation pages that belong to the event
  state.pages.amplitude = buildAmplitudePage(p);
  $('amplitude-root').replaceChildren(state.pages.amplitude.root);
  state.pages.euler = state.pages.amplitude.euler;                                // the content of the foldout on the page "Amplitude Construction"
  state.pages.greenwich = p.greenwich ? buildGreenwichPanel(p) : null;
  $('greenwich-root').replaceChildren(...(state.pages.greenwich ? [state.pages.greenwich.root] : []));
  state.pages.next = buildNextStepPage(p);
  $('next-root').replaceChildren(...(state.pages.next ? [state.pages.next.root] : [h('p', { class: 'next-missing', text: 'This page needs a reference topology that differs from the topology of the decay. Enter one under Reference Topology in the decay description above.' })]));
  updateNav({ next: !!state.pages.next, greenwich: !!state.pages.greenwich });
  $('dv-sum').replaceChildren(sym(eventDecay(p.event)), ` \u00b7 topology ${p.decay_topology}`);
  if (location.hash === '#euler') state.pages.amplitude.openEuler();              // deep link to the foldout
  state.pages.faq?.refresh();                                                     // the block for the selected decay on the pages of the FAQ
  if (state.page === 'greenwich' && !state.pages.greenwich) route(); else drawPage();
}

// ------------------------------------------------------------------ boot
async function init() {
  initTheme(); initDrawer(); buildNav();
  state.config = { initial_event: initialEventFromAddress() };
  initDecayForm();
  if (state.config.initial_event) eventToForm(state.config.initial_event);       // an event in the address (?event=...)
  else buildExample();                                                           // otherwise the page starts with random momenta of a decay into three particles
  state.pages.faq = buildFaqPage();                                              // the map of the FAQ does not depend on the event
  $('faq-overview').replaceChildren(state.pages.faq.overview);
  $('faq-card').replaceChildren(state.pages.faq.card);
  $('event-form').addEventListener('submit', e => { e.preventDefault(); compute({ reveal: true }); });
  $('event-form').addEventListener('input', () => changed());
  $('build-example').addEventListener('click', () => { buildExample(); changed(); });
  document.querySelectorAll('[data-path]').forEach(card => card.addEventListener('click', e => {      // the reading paths on the home page lead to the overview with the path chosen
    e.preventDefault(); state.pages.faq.selectPath(card.dataset.path); go('faq');
  }));
  addEventListener('hashchange', route);
  document.addEventListener('themechange', () => { if (state.payload) rebuild(); });              // the sketches are drawn in the colours of the mode
  compute();
  route();
}
init();
