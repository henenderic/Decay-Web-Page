// The figures of the pages of the FAQ. A page refers to a figure by its id (F2.1 ... F3.5, see FIGURES at the end); a figure is built when its page is shown.
// F2.1 and F2.3 are the finished pictures of the page "Amplitude construction" (render/experiments_figure.js, render/dalitz.js), F2.2 is a picture of the author (img/),
// F3.1 to F3.5 are the Feynman sketches of render/sketch.js and render/blobs.js with labels on top. The labels are KaTeX text in boxes that lie over the sketch, placed by the
// coordinates of the sketch; the leaders and arrows are lines in the sketch itself. No figure shows numerical values.
import { h, texNode } from '../../app/common.js';
import { buildSketch } from '../../render/sketch.js';
import { diagram, onCircle } from '../../render/blobs.js';
import { buildPayload } from '../../core/payload.js';
import { buildGreenwichPanel } from '../greenwich/greenwich.js';
import { buildDalitzPlot } from '../../render/dalitz.js';
import { EXPERIMENT_FIGURE } from '../../render/experiments_figure.js';
import { figure41 as figure41Interactive } from './figures_shell.js';
import { figure41 as figure41Static } from './figures_shell_static.js';
const SHELL_INTERACTIVE = true;                 // false gives back the static figure 4.1 of 3 November 2026 (figures_shell_static.js)
const figure41 = SHELL_INTERACTIVE ? figure41Interactive : figure41Static;
import { figure51, figure52 } from './figures_rotation.js';
import { figure61 } from './figures_frames.js';
import { figure42 } from './figures_channels.js';
import { figure71 } from './figures_helicity.js';
import { figure91, figure92 } from './figures_pair.js';

const VERSION = new URL(import.meta.url).search;                  // the files of a deployment carry a version in their addresses; the images follow it
const fileUrl = name => { const u = new URL(name, import.meta.url); u.search = VERSION; return u.href; };
const NS = 'http://www.w3.org/2000/svg';
const INK = '#33434B', GUIDE = '#7C8A92', ACCENT = '#0F7C8F';

const svgEl = (tag, attrs = {}, parent = null) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null) e.setAttribute(k, v);
  parent?.appendChild(e);
  return e;
};
const f = x => (Math.round(x*1e3)/1e3).toString();

// ------------------------------------------------------------------ topologies of the sketches
const leaf = n => ({ name: String(n), display: String(n), leaf: true });
const pair = (a, b) => ({ name: `(${a.name} ${b.name})`, display: `(${a.display}${b.display})`, leaf: false, children: [a, b] });
const T_12_3 = pair(pair(leaf(1), leaf(2)), leaf(3));            // ((12)3): the mother decays into (12) and 3, then (12) into 1 and 2
const T_1_23 = pair(leaf(1), pair(leaf(2), leaf(3)));            // (1(23)): the mother decays into 1 and (23), then (23) into 2 and 3

// ------------------------------------------------------------------ a sketch with labels on top
/** A sketch in a box with labels. The coordinates of the labels and leaders are those of the sketch (x to the right, y up, the line of a decay has the length 1).
 *  o: {labels, width: design width in px (sets the size of the names), labelPx, room: {left, right, top, bottom}: extra room around the sketch in these units} */
function sketchCanvas(topology, { labels = true, width = 520, labelPx = 15, room = {} } = {}) {
  const sk = buildSketch(topology, { labels, width, labelPx });
  const svg = sk.svg, vb = svg.viewBox.baseVal;
  const box = { x: vb.x-(room.left || 0), y: vb.y-(room.top || 0), w: vb.width+(room.left || 0)+(room.right || 0), h: vb.height+(room.top || 0)+(room.bottom || 0) };
  svg.setAttribute('viewBox', `${f(box.x)} ${f(box.y)} ${f(box.w)} ${f(box.h)}`);
  svg.removeAttribute('role'); svg.setAttribute('aria-hidden', 'true');
  const root = h('div', { class: 'faq-canvas', style: `max-width:${width}px` }, [svg]);
  const uid = Math.random().toString(36).slice(2, 8);
  const defs = svgEl('defs', {}, svg);
  const head = svgEl('marker', { id: `h${uid}`, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
  svgEl('path', { d: 'M0 0L10 5L0 10z', fill: GUIDE }, head);
  const pos = (x, y) => `left:${f((x-box.x)/box.w*100)}%;top:${f((-y-box.y)/box.h*100)}%`;
  const api = {
    root, svg, layout: sk.layout, box,
    /** A line in the units of the sketch, optionally with an arrowhead at its end (or at both ends). */
    line(x1, y1, x2, y2, { arrow = false, both = false, dash = false, color = GUIDE } = {}) {
      svgEl('line', { x1: f(x1), y1: f(-y1), x2: f(x2), y2: f(-y2), stroke: color, 'stroke-width': 1.5, 'stroke-dasharray': dash ? '4 3' : null, 'vector-effect': 'non-scaling-stroke',
                      'marker-end': arrow ? `url(#h${uid})` : null, 'marker-start': both ? `url(#h${uid})` : null }, svg);
    },
    /** A label: KaTeX (tex) or plain words (words), centred on (x, y) or with its left or right end there. */
    label(x, y, content, { align = 'center', words = false } = {}) {
      const node = h('span', { class: `faq-label${words ? ' faq-note' : ''} ${align}`, style: pos(x, y) }, words ? content : texNode(content));
      root.append(node);
      return node;
    }
  };
  return api;
}

const names = { v12_3: String.raw`((12)3)_\mathrm v`, v12: String.raw`(12)_\mathrm v`, i12: String.raw`(12)_\mathrm i` };

/** Figure 3.1: the elements of a sketch. */
function figure31() {
  const c = sketchCanvas(T_12_3, { room: { bottom: .55, left: .1, top: .1, right: .15 } });
  c.label(.18, .98, 'double line', { align: 'right', words: true }); c.line(.2, .93, .45, .5);
  c.label(-.12, -.62, 'vertex', { align: 'right', words: true }); c.line(-.1, -.54, -.02, -.07);
  c.label(.42, -1.02, 'single line', { align: 'right', words: true }); c.line(.45, -.97, .62, -.58);
  const y = -1.36;
  c.line(-.55, y, .75, y, { arrow: true }); c.label(.84, y, 'time', { align: 'left', words: true });
  return c.root;
}

/** Figure 3.2: the same sketch with the factor of every element. */
function figure32() {
  const c = sketchCanvas(T_12_3, { labels: 'names', room: { bottom: .85, left: .1, top: .2, right: .15 } });
  c.label(-.08, -.32, String.raw`K_{0_\mathrm p\to(12)_\mathrm i3_\mathrm p}`, { align: 'right' });
  c.label(.38, .88, String.raw`G_{${names.i12}}`, { align: 'right' });
  c.label(.92, 1.12, String.raw`K_{(12)_\mathrm i\to1_\mathrm p2_\mathrm p}`, { align: 'right' });
  c.label(.38, -.8, String.raw`\one_{3_\mathrm p}`, { align: 'right' });
  const y = -1.42;
  c.line(1.7, y, .1, y, { arrow: true });
  c.label(.9, y-.2, 'read the expression from right to left', { words: true });
  return c.root;
}

/** Figure 3.3: two topologies side by side. */
function figure33() {
  const left = sketchCanvas(T_12_3, { width: 380, labelPx: 14, room: { left: .1, right: .1, top: .15, bottom: .15 } });
  const right = sketchCanvas(T_1_23, { width: 380, labelPx: 14, room: { left: .1, right: .1, top: .15, bottom: .15 } });
  left.label(.2, 1.02, 'reference', { align: 'right', words: true }); left.line(.22, .97, .46, .5);
  left.label(.2, -1.02, 'spectator', { align: 'right', words: true }); left.line(.22, -.97, .46, -.5);
  const caption = (tex, c) => h('div', { class: 'faq-pair-item' }, [c.root, h('div', { class: 'faq-pair-name' }, [texNode(tex)])]);
  return h('div', { class: 'faq-pair' }, [caption(String.raw`((12)3)`, left), caption(String.raw`(1(23))`, right)]);
}

/** Figure 3.4: a scattering process with a decay attached: A and B enter a hatched area, from which 0 and C come, and 0 decays as in figure 3.1. */
function figure34() { return productionAndDecay('X', false); }

/** Figure 3.5: three cuts, as dashed lines. Left: a cut through the double line of a decay into three particles (the line of the particle 3 does not connect the two parts and is not cut); middle: a cut through the
 *  two lines that lead from an earlier part (a hatched blob) to a later part (an empty blob); right: a cut through three lines. Drawn in the style of the sketches, with the tools of the figures of card 14. */
function figure35() {
  const W = 820, H = 176, d = diagram(W, H, 'Three sketches with a dashed cut. Left: a decay of the mother into three particles through a double line, with a short dashed cut through the double line only. Middle: a hatched earlier part, two lines and an empty blob, with a dashed cut through the two lines. Right: a hatched earlier part, three lines and an empty blob, with a dashed cut through the three lines', SKETCH);
  const o = overlay(W, H, 12.5), cy = 78;
  { const v1 = { x: 126, y: cy }, v2 = { x: 226, y: cy-34 }, xe = 312;                              // one line: the double line (12), the line of the particle 3 passes below the cut
    wire(d, 22, v1.x, cy); d.name(16, cy+5, '0', 'p', 'end');
    d.double(v1, v2); d.line(v1, { x: xe, y: cy+26 }); d.name(xe+6, cy+31, '3', 'p', 'start');
    d.line(v2, { x: xe, y: cy-52 }); d.name(xe+6, cy-47, '1', 'p', 'start'); d.line(v2, { x: xe, y: cy-16 }); d.name(xe+6, cy-11, '2', 'p', 'start');
    dotAt(d, v1.x, v1.y); dotAt(d, v2.x, v2.y); d.name(136, cy-34, '(12)', 'i');
    cutLine(d, 176, cy-33, cy+0); o.word(190, 150, 'one line'); }
  { const ox = 366;                                                                                  // two lines: from a hatched earlier part to an empty blob
    decay(d, { ox, cy, x1: ox+164, offs: [-10, 10], names: ['1', '2'], mother: '0', blobs: [{ x: 36, r: 17, hatched: true, covers: [0, 1] }, { x: 104, r: 17, covers: [0, 1] }] });
    cutLine(d, ox+70, cy-30, cy+30); o.word(ox+70, 150, 'two lines'); }
  { const ox = 606;                                                                                  // three lines
    decay(d, { ox, cy, x1: ox+184, mother: '0', blobs: [K0({ hatched: true }), { x: 130, r: 24, covers: [0, 1, 2] }] });
    cutLine(d, ox+92, cy-34, cy+34); o.word(ox+92, 150, 'three lines'); }
  return h('div', { class: 'faq-canvas wide', style: 'position:relative' }, [d.svg, ...o.labels]);
}

/** Figure 24.1: the picture of figure 3.4 with a dashed cut through the line of the mother and the words "production" and "decay" over the two parts. */
function figure241() { return productionAndDecay('X', true); }

/** The sketch of figures 3.4 and 24.1, in the style of the sketches (author, 30 November): thin grey lines without arrowheads and a small blob with double hatching. `other` is the name of the further
 *  particle of the production, `cut` adds the dashed cut and the words. */
function productionAndDecay(other, cut) {
  const W = 760, H = 390, d = diagram(W, H, `A scattering process in which two particles produce the mother 0 and a further particle ${other}, and the mother decays through an intermediate state${cut ? '; a dashed cut crosses the line of the mother and separates the production from the decay' : ''}`, SKETCH);
  const b = { x: 150, y: 275 }, r = 40;
  const a = { x: 26, y: 195 }, bb = { x: 26, y: 355 };
  d.line(a, onCircle(a, b, r)); d.line(bb, onCircle(bb, b, r));
  d.name(a.x-8, a.y-12, 'A', 'p', 'start'); d.name(bb.x-8, bb.y+26, 'B', 'p', 'start');
  // the decay sketch, as in figure 3.1; its line of the mother is replaced by a line from the hatched area
  const sk = buildSketch(T_12_3, { labels: 'names', width: 380, labelPx: 15 }), vb = sk.svg.viewBox.baseVal;
  sk.svg.querySelector('text')?.remove();                                                         // the name of the mother
  sk.svg.querySelector('g')?.remove();                                                            // and its line
  const sw = 380, sh = sw*vb.height/vb.width, sx = 300, scale = sw/vb.width;
  const mother = { x: sx+(0-vb.x)*scale, y: 195 };                                                // the vertex of the mother
  const nest = svgEl('svg', { x: sx, y: mother.y-(0-vb.y)*scale, width: sw, height: sh, viewBox: `${vb.x} ${vb.y} ${vb.width} ${vb.height}` }, d.svg);
  while (sk.svg.firstChild) nest.append(sk.svg.firstChild);
  const from = onCircle(mother, b, r), end = { x: mother.x-6, y: mother.y+2 };
  d.line(from, end);
  d.name((from.x+end.x)/2-4, (from.y+end.y)/2-16, '0', 'p');
  const c = { x: 700, y: 372 };
  d.line(onCircle(c, b, r), c); d.name(c.x+8, c.y+5, other, 'p', 'start');
  d.blob(b, r, false);
  if (!cut) return h('div', { class: 'faq-canvas wide' }, [d.svg]);
  const x = from.x+.74*(end.x-from.x);                                                               // to the right of the name of the mother
  cutLine(d, x, mother.y-95, mother.y+95);
  const word = (px, py, text) => h('span', { class: 'faq-label faq-note center', style: `left:${(px/W*100).toFixed(2)}%;top:${(py/H*100).toFixed(2)}%` }, text);
  return h('div', { class: 'faq-canvas wide', style: 'position:relative' }, [d.svg, word(b.x+10, 28, 'production'), word(x+190, 28, 'decay')]);
}


/** Figure 11.1: a decay into four particles with the subsystem (12) marked by a frame; seen from outside it acts as one particle of the mass m_12. */
function figure111() {
  const T = pair(pair(pair(leaf(1), leaf(2)), leaf(3)), leaf(4));
  const c = sketchCanvas(T, { labels: 'names', width: 440, labelPx: 15, room: { left: .1, right: .35, top: .35, bottom: .3 } });
  const sub = c.layout.byName.get('(1 2)'), one = c.layout.byName.get('1'), two = c.layout.byName.get('2');
  const x0 = sub.x-.08, x1 = one.x+.42, y0 = two.y-.28, y1 = one.y+.28;
  for (const [a, b, d, e] of [[x0, y0, x1, y0], [x1, y0, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, y0]]) c.line(a, b, d, e, { color: ACCENT, dash: true });
  c.label(x0+.02, y1+.12, String.raw`\text{acts as one particle: }m_{12}`, { align: 'left' });
  return c.root;
}

/** The look of the Feynman sketches of render/sketch.js for the blob figures 12.1, 13.1, 13.2 and 14.1 to 14.3 (author, 26 November): thin lines in the grey of the sketches, no arrowheads, small blobs
 *  with a thin outline, double hatching in the colour and the width of the outline, names as small as in the sketches. */
const SKETCH = { line: GUIDE, opacity: .55, width: 1.7, blobWidth: 1.2, arrows: false, hatch: GUIDE, hatchWidth: 1.2, hatchGap: 7, cross: true, outer: 4.4, inner: 1.8, text: INK, nameSize: 15, subSize: 11 };
const SERIF = '"STIX Two Text","Latin Modern Roman",Cambria,"Times New Roman","Liberation Serif",Georgia,serif';

/** Figure 12.1: the S matrix as a sum of two sketches. Left: two particles enter a hatched area and several lines leave it, two of them are marked (the particles that left unchanged).
 *  Middle: the marked lines pass through (the unit operator). Right: the two particles enter the hatched area and the remaining lines leave it (the T matrix). The labels under the
 *  sketches are KaTeX text that lies over the drawing. */
function figure121() {
  const W = 624, H = 200, d = diagram(W, H, 'The S matrix as the sum of two sketches: in the first, two particles enter a hatched area and five lines leave it, two of them marked; the first term of the sum is the two marked lines passing through, the second term is the two particles entering the hatched area and the three remaining lines leaving it', SKETCH);
  const marked = (a, b) => svgEl('line', { x1: f(a.x), y1: f(a.y), x2: f(b.x), y2: f(b.y), stroke: ACCENT, 'stroke-width': 2 }, d.svg);
  const into = (b, r, x, y, nm) => { const s0 = { x, y }; d.line(s0, onCircle(s0, b, r)); d.name(x-6, y+5, nm, 'p', 'end'); };
  const out = (b, r, x, y, nm) => { const e = { x, y }; d.line(onCircle(e, b, r), e); d.name(x+6, y+5, nm, 'p', 'start'); };
  const sign = (x, ch) => svgEl('text', { x, y: 94, 'text-anchor': 'middle', 'font-size': 28, 'font-family': SERIF, fill: INK }, d.svg).append(ch);
  // the whole process: two particles enter, five lines leave, the two lowest ones are marked
  const b1 = { x: 88, y: 84 }, r = 22;
  into(b1, r, 24, 66, 'A'); into(b1, r, 24, 102, 'B');
  [[20, '1'], [48, '2'], [76, '3']].forEach(([y, nm]) => out(b1, r, 178, y, nm));
  for (const [y, nm] of [[116, 'A'], [146, 'B']]) { const e = { x: 178, y }; marked(onCircle(e, b1, r), e); d.name(184, y+5, nm, 'p', 'start'); }
  d.blob(b1, r, false);
  sign(228, '=');
  // the unit operator: the marked lines pass through; they start at the heights of the entering lines of the first sketch and end at the heights of the marked lines there
  for (const [y0, y1, nm] of [[66, 116, 'A'], [102, 146, 'B']]) { marked({ x: 276, y: y0 }, { x: 352, y: y1 }); d.name(270, y0+5, nm, 'p', 'end'); d.name(358, y1+5, nm, 'p', 'start'); }
  sign(396, '+');
  // the T matrix: the two particles enter the hatched area and the remaining lines leave it
  const b3 = { x: 508, y: 84 };
  into(b3, r, 446, 66, 'A'); into(b3, r, 446, 102, 'B');
  [[20, '1'], [48, '2'], [76, '3']].forEach(([y, nm]) => out(b3, r, 598, y, nm));
  d.blob(b3, r, false);
  const place = (x, y, tex) => h('span', { class: 'faq-label center', style: `left:${(x/W*100).toFixed(2)}%;top:${(y/H*100).toFixed(2)}%` }, texNode(tex));
  return h('div', { class: 'faq-canvas wide', style: 'position:relative' }, [d.svg, place(104, 176, String.raw`S`), place(314, 176, String.raw`\one`), place(522, 176, String.raw`T`)]);
}

/** An empty circle: a kernel, an interaction that is irreducible (there is nothing in it but the interaction itself). The hatched areas of `diagram().blob` are the opposite, an amplitude
 *  that is filled with interactions. */
const emptyBlob = (d, c, r) => svgEl('circle', { cx: f(c.x), cy: f(c.y), r, fill: '#fff', stroke: d.style?.line ?? GUIDE, 'stroke-width': d.style?.blobWidth ?? 2.4, 'stroke-opacity': d.style?.opacity < 1 ? d.style.opacity : null }, d.svg);

/** Figure 13.1: the Born series of two-particle scattering as sketches, T = V + V G_0 V + V G_0 V G_0 V + ... A hatched area is the amplitude T, an empty circle one interaction V (a kernel,
 *  irreducible), each pair of lines between two circles is one factor G_0. Time runs from left to right. The labels are KaTeX text that lies over the drawing. */
function figure131() {
  const cy = 62, r = 18, gap = 11, dx = Math.sqrt(r*r-gap*gap), stub = 12, S = 48, padL = 24, padR = 24, signW = 24, dotsW = 40;
  const widthOf = n => padL+stub+dx+(n-1)*S+dx+stub+padR;
  const W = Math.ceil(2*widthOf(1)+widthOf(2)+widthOf(3)+3*signW+dotsW), H = 170;
  const d = diagram(W, H, 'The Born series of two-particle scattering as sketches: a hatched area, the amplitude T, equals one empty circle, plus two empty circles joined by two lines, plus three empty circles joined by two pairs of lines, and so on; time runs from left to right', SKETCH);
  const place = (x, y, tex) => h('span', { class: 'faq-label center', style: `left:${(x/W*100).toFixed(2)}%;top:${(y/H*100).toFixed(2)}%` }, texNode(tex));
  const labels = [];
  const text = (x, ch, size = 28) => svgEl('text', { x, y: cy+9, 'text-anchor': 'middle', 'font-size': size, 'font-family': SERIF, fill: INK }, d.svg).append(ch);
  let xs = 4;
  const sketch = (n, hatched, product) => {
    const x0 = xs+padL, c0 = x0+stub+dx, cs = Array.from({ length: n }, (_, k) => c0+k*S), x1 = cs[n-1]+dx+stub;
    for (const [y, nm] of [[cy-gap, '1'], [cy+gap, '2']]) {
      d.line({ x: x0, y }, { x: cs[0]-dx, y }); d.name(x0-6, y+5, nm, 'p', 'end');
      for (let k = 0; k < n-1; k++) d.line({ x: cs[k]+dx, y }, { x: cs[k+1]-dx, y });
      d.line({ x: cs[n-1]+dx, y }, { x: x1, y }); d.name(x1+6, y+5, nm, 'p', 'start');
    }
    cs.forEach(c => { if (hatched) d.blob({ x: c, y: cy }, r, false); else emptyBlob(d, { x: c, y: cy }, r); if (n > 1) labels.push(place(c, cy-r-12, String.raw`V`)); });
    for (let k = 0; k < n-1; k++) labels.push(place((cs[k]+cs[k+1])/2, cy+gap+15, String.raw`G_0`));                  // below the pair of lines, between the circles
    labels.push(place((x0+x1)/2, cy+r+34, product));
    const mid = xs+widthOf(n)+signW/2; xs += widthOf(n)+signW;
    return mid;
  };
  text(sketch(1, true, String.raw`T`), '=');
  text(sketch(1, false, String.raw`V`), '+');
  text(sketch(2, false, String.raw`V\,G_0\,V`), '+');
  const lastMid = sketch(3, false, String.raw`V\,G_0\,V\,G_0\,V`);
  text(lastMid+8, '+ …', 24);
  d.line({ x: 10, y: H-14 }, { x: 80, y: H-14 }, 'always');
  labels.push(h('span', { class: 'faq-label faq-note left', style: `left:${(90/W*100).toFixed(2)}%;top:${((H-14)/H*100).toFixed(2)}%` }, 'time'));
  return h('div', { class: 'faq-canvas wide', style: 'position:relative' }, [d.svg, ...labels]);
}

/** Figure 13.2: a diagram cut through two lines at its last cut. Left the earlier part (an arbitrary diagram, a hatched area, T), in the middle the two cut lines (G) and the dashed cut, right the
 *  later part (an irreducible diagram, an empty circle, K). The words are plain text, the letters are KaTeX; both lie over the drawing. */
function figure132() {
  const W = 440, H = 175, d = diagram(W, H, 'A diagram cut through two lines at its last cut: on the left the earlier part, a hatched area for an arbitrary diagram, two lines that the dashed cut crosses, and on the right the later part, an empty circle for an irreducible diagram; time runs from left to right', SKETCH);
  const cy = 72, r = 26, gap = 13, dx = Math.sqrt(r*r-gap*gap), cL = 100, cR = 340, cut = 220, stub = 34;
  const place = (x, y, tex) => h('span', { class: 'faq-label center', style: `left:${(x/W*100).toFixed(2)}%;top:${(y/H*100).toFixed(2)}%` }, texNode(tex));
  const word = (x, y, text) => h('span', { class: 'faq-label faq-note center', style: `left:${(x/W*100).toFixed(2)}%;top:${(y/H*100).toFixed(2)}%` }, text);
  for (const [y, nm] of [[cy-gap, '1'], [cy+gap, '2']]) {
    d.line({ x: cL-dx-stub, y }, { x: cL-dx, y }); d.name(cL-dx-stub-6, y+5, nm, 'p', 'end');
    d.line({ x: cL+dx, y }, { x: cR-dx, y });
    d.line({ x: cR+dx, y }, { x: cR+dx+stub, y }); d.name(cR+dx+stub+6, y+5, nm, 'p', 'start');
  }
  cutLine(d, cut, cy-44, cy+44);
  d.blob({ x: cL, y: cy }, r, false); emptyBlob(d, { x: cR, y: cy }, r);
  return h('div', { class: 'faq-canvas wide', style: 'position:relative' }, [d.svg,
    word(cL, cy-r-14, 'earlier part'), word(cR, cy-r-14, 'later part'), word(cut, cy+58, 'last cut'),
    place(cL, cy+r+16, String.raw`T`), place(cR, cy+r+16, String.raw`K`), word(cL, cy+r+36, 'arbitrary'), word(cR, cy+r+36, 'irreducible'),
    place((cL+dx+cut)/2-12, cy, String.raw`G`)]);
}

// ------------------------------------------------------------------ figures 14.1 to 14.27 (card 14, decay chains)
/** Words and KaTeX labels that lie over a drawing of width W and height H, placed by the coordinates of the drawing. `size` is the font size of the labels in pixels (the size of the page if left out). */
function overlay(W, H, size = null) {
  const at = (x, y, extra = '') => `left:${(x/W*100).toFixed(2)}%;top:${(y/H*100).toFixed(2)}%${size ? `;font-size:${size}px` : ''}${extra}`;
  const labels = [], put = (cls, x, y, content, extra) => labels.push(h('span', { class: `faq-label ${cls}`, style: at(x, y, extra) }, content));
  return {
    labels,
    place: (x, y, tex) => put('center', x, y, texNode(tex)),
    word: (x, y, text, align = 'center') => put(`faq-note ${align}`, x, y, text),
    tex: (x, y, tex, align = 'left') => put(align, x, y, texNode(tex)),
    op: (x, y, tex) => put('center', x, y, texNode(tex), ';font-size:19px')                 // a sign between two sketches: =, +, -i, a sum
  };
}
/** The half chord of a circle of the radius r at the distance dy from its centre: where a horizontal line meets the circle. */
const half = (r, dy) => Math.sqrt(r*r-dy*dy);
/** The dashed cut through a diagram, in the colour of the highlights of the sketches. */
const cutLine = (d, x, y0, y1) => svgEl('line', { x1: f(x), y1: f(y0), x2: f(x), y2: f(y1), stroke: ACCENT, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' }, d.svg);

// The look of the blobs in the figures 14.1 to 14.14 (author, 30 November): a solid outline is complete (a full kernel, a dressed kernel, a dressed propagator, a full amplitude), a dashed outline
// is bare and a dash-dot outline is the non-resonant background. A hatched blob is an amplitude, an empty one a kernel; a double line is an isobar.
const GAP = 18;                                                                  // the distance of two neighbouring particle lines
const OUTLINE = { full: null, bare: '5.5 3.5', nr: '9 3 1.6 3' };
const hatchId = d => d.svg.querySelector('pattern').id;
/** A blob, a circle or an ellipse, with the outline of its kind (full, bare, nr) and white or hatched inside. `g` is { cx, cy, rx, ry }. */
// Colours of the outlines that are not complete (author, 30 November; chosen to stay apart for normal vision and for red-green and blue-yellow colour blindness, checked with the model of Machado et al., and the two
// outlines differ in their pattern as well): a non-resonant blob is vermillion, a bare blob and a bare line violet. The complete ones are grey, the cut and the cross of the sketches teal.
const NR = '#D55E00', BARE = '#6A3FB5';
const nrPatterns = new WeakMap();
const nrHatchId = d => {
  if (!nrPatterns.has(d.svg)) {
    const id = `nr${++fadeCount}`, gap = d.style.hatchGap, pt = svgEl('pattern', { id, width: gap, height: gap, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, d.svg.querySelector('defs'));
    svgEl('rect', { width: gap, height: gap, fill: '#fff' }, pt);
    svgEl('line', { x1: 0, y1: 0, x2: 0, y2: gap, stroke: NR, 'stroke-width': 1.2, opacity: .8 }, pt); svgEl('line', { x1: 0, y1: 0, x2: gap, y2: 0, stroke: NR, 'stroke-width': 1.2, opacity: .8 }, pt);
    nrPatterns.set(d.svg, id);
  }
  return nrPatterns.get(d.svg);
};
const drawBlob = (d, g, { kind = 'full', hatched = false } = {}) => {
  const nr = kind === 'nr', own = kind === 'full' ? null : (nr ? NR : BARE);
  const a = { fill: hatched ? `url(#${nr ? nrHatchId(d) : hatchId(d)})` : '#fff', stroke: own ?? d.style.line, 'stroke-width': own ? 1.9 : d.style.blobWidth, 'stroke-opacity': !own && d.style.opacity < 1 ? d.style.opacity : null, 'stroke-dasharray': OUTLINE[kind] };
  if (g.rx === g.ry) svgEl('circle', { cx: f(g.cx), cy: f(g.cy), r: g.rx, ...a }, d.svg);
  else svgEl('ellipse', { cx: f(g.cx), cy: f(g.cy), rx: g.rx, ry: g.ry, ...a }, d.svg);
};
/** The abscissa where a horizontal line at the height y meets the blob g, on its left (side -1) or on its right (side 1). */
const edge = (g, y, side) => g.cx+side*g.rx*Math.sqrt(Math.max(0, 1-((y-g.cy)/g.ry)**2));
let fadeCount = 0;
/** A line from xa to xb at the height y; `fade` ('a', 'b' or 'ab') lets it fade out towards the end a and the end b: a line that passes behind a blob. */
const wire = (d, xa, xb, y, fade = '') => {
  if (!fade) return d.line({ x: xa, y }, { x: xb, y });
  const id = `fade${++fadeCount}`, zone = Math.min(.9, 38/Math.abs(xb-xa));
  const g = svgEl('linearGradient', { id, gradientUnits: 'userSpaceOnUse', x1: f(xa), y1: f(y), x2: f(xb), y2: f(y) }, d.svg.querySelector('defs'));
  const stops = [...(fade.includes('a') ? [[0, 0], [zone, 1]] : [[0, 1]]), ...(fade.includes('b') ? [[1-zone, 1], [1, 0]] : [[1, 1]])];
  for (const [offset, opacity] of stops) svgEl('stop', { offset: f(offset), 'stop-color': d.style.line, 'stop-opacity': opacity }, g);
  return svgEl('line', { x1: f(xa), y1: f(y), x2: f(xb), y2: f(y), stroke: `url(#${id})`, 'stroke-width': d.style.width, opacity: d.style.opacity < 1 ? d.style.opacity : null }, d.svg);
};
/** A double line, an isobar: complete (two solid lines) or bare (two dashed lines). */
const isoLine = (d, xa, xb, y, kind = 'full') => {
  if (kind === 'full') return d.double({ x: xa, y }, { x: xb, y });
  [-1.6, 1.6].forEach((dy, k) => svgEl('line', { x1: f(xa), y1: f(y+dy), x2: f(xb), y2: f(y+dy), stroke: BARE, 'stroke-width': 1.5, 'stroke-dasharray': OUTLINE.bare, 'stroke-dashoffset': k*4.5 }, d.svg));
};

/** The particle lines of a diagram of a decay with blobs on them. The blobs stand from left to right, x counts from the left edge `ox` and y from the middle `cy` of the diagram.
 *  blob.covers: the lines (by number) that end in the blob on its left and start again on its right; blob.behind: a line that passes behind the blob and fades towards it; blob.iso: the covered lines do
 *  not go on to the right, a double line runs to the next blob instead (or to x1, with the name blob.isoName); blob.dots: two dots instead of a blob. `mother` is the name of a line that enters from the left
 *  at the height cy, `ins` the names of lines that enter from the left at the heights of the lines, `isoIn` a double line that enters from the left. Returns the geometry of the blobs. */
function decay(d, { ox, cy, x1, blobs, offs = [-GAP, 0, GAP], names = ['1', '2', '3'], mother = null, ins = null, isoIn = null }) {
  const gs = blobs.map(b => ({ cx: ox+b.x, cy: cy+(b.y ?? 0), rx: b.dots ? 10 : (b.rx ?? b.r), ry: b.dots ? 10 : (b.ry ?? b.r), dots: b.dots }));
  const left = (g, y) => g.dots ? g.cx-10 : edge(g, y, -1), right = (g, y) => g.dots ? g.cx+10 : edge(g, y, 1);
  if (mother) { wire(d, ox, left(gs[0], cy), cy); d.name(ox-6, cy+5, mother, 'p', 'end'); }
  if (isoIn) { isoLine(d, ox, left(gs[0], cy), cy, isoIn.kind); if (isoIn.label) d.name(ox+6, cy+17, isoIn.label, isoIn.sub ?? 'i'); }
  offs.forEach((dy, k) => {
    const y = cy+dy; let start = ins ? ox : null, fade = '';
    if (ins) d.name(ox-6, y+5, ins[k], 'p', 'end');
    blobs.forEach((b, i) => {
      const covers = b.covers?.includes(k), behind = b.behind?.includes(k);
      if (!covers && !behind) return;
      if (start !== null) wire(d, start, left(gs[i], y), y, fade+(behind ? 'b' : ''));
      start = (b.iso && covers) ? null : right(gs[i], y); fade = behind ? 'a' : '';
    });
    if (start !== null) { wire(d, start, x1, y, fade); if (names?.[k]) d.name(x1+6, y+5, names[k], 'p', 'start'); }
  });
  blobs.forEach((b, i) => {
    if (!b.iso) return;
    const j = b.to ?? blobs.findIndex((n, m) => m > i && n.covers), g = gs[i];
    isoLine(d, right(g, g.cy), j < 0 ? x1 : left(gs[j], g.cy), g.cy, b.isoKind ?? 'full');
    if (j < 0 && b.isoName) d.name(x1+6, g.cy+5, b.isoName, b.isoSub ?? 'i', 'start');
  });
  blobs.forEach((b, i) => { if (!b.dots) drawBlob(d, gs[i], b); });
  return gs;
}
// the blobs of the diagrams of a decay into three particles (x from the left edge of the diagram, the mother enters at 0 and the blob of the direct decay stands at x = 54)
const K0 = (o = {}) => ({ x: 54, r: 24, covers: [0, 1, 2], ...o });
const STAGES = { '12': x => ({ x, y: -GAP/2, r: 13, covers: [0, 1] }), '13': x => ({ x, rx: 13, ry: 27, covers: [0, 2], behind: [1] }),
                 '23': x => ({ x, y: GAP/2, r: 13, covers: [1, 2] }), '123': x => ({ x, r: 24, covers: [0, 1, 2] }) };
const P12 = (x, o = {}) => ({ ...STAGES['12'](x), ...o });
// the labels of kernels and amplitudes (KaTeX)
const L = {
  T0: String.raw`T_{0_\mathrm p\to1_\mathrm p2_\mathrm p3_\mathrm p}`, K0: String.raw`K_{0_\mathrm p\to1_\mathrm p2_\mathrm p3_\mathrm p}`,
  K12b: String.raw`K^{(3_\mathrm p)}_{1_\mathrm p2_\mathrm p\to1_\mathrm p2_\mathrm p}`, K13b: String.raw`K^{(2_\mathrm p)}_{1_\mathrm p3_\mathrm p\to1_\mathrm p3_\mathrm p}`, K23b: String.raw`K^{(1_\mathrm p)}_{2_\mathrm p3_\mathrm p\to2_\mathrm p3_\mathrm p}`,
  K123: String.raw`K_{1_\mathrm p2_\mathrm p3_\mathrm p\to1_\mathrm p2_\mathrm p3_\mathrm p}`, K123to0: String.raw`K_{1_\mathrm p2_\mathrm p3_\mathrm p\to0_\mathrm p}`,
  K12: String.raw`K_{1_\mathrm p2_\mathrm p\to1_\mathrm p2_\mathrm p}`, K23: String.raw`K_{2_\mathrm p3_\mathrm p\to2_\mathrm p3_\mathrm p}`, T12: String.raw`T_{1_\mathrm p2_\mathrm p\to1_\mathrm p2_\mathrm p}`, T13: String.raw`T_{1_\mathrm p3_\mathrm p\to1_\mathrm p3_\mathrm p}`, T23: String.raw`T_{2_\mathrm p3_\mathrm p\to2_\mathrm p3_\mathrm p}`,
  T123: String.raw`T_{1_\mathrm p2_\mathrm p3_\mathrm p\to1_\mathrm p2_\mathrm p3_\mathrm p}`,
  K12N: String.raw`K^{\mathrm{n.r.}}_{1_\mathrm p2_\mathrm p\to1_\mathrm p2_\mathrm p}`, T12N: String.raw`T^{\mathrm{n.r.}}_{1_\mathrm p2_\mathrm p\to1_\mathrm p2_\mathrm p}`,
  Kform: String.raw`K_{1_\mathrm p2_\mathrm p\to(12)_\mathrm i}`, Kdec: String.raw`K_{(12)_\mathrm i\to1_\mathrm p2_\mathrm p}`,
  KformB: String.raw`K^{\mathrm{bare}}_{1_\mathrm p2_\mathrm p\to(12)_\mathrm i}`, KdecB: String.raw`K^{\mathrm{bare}}_{(12)_\mathrm i\to1_\mathrm p2_\mathrm p}`,
  G: String.raw`G_{(12)_\mathrm i}`, GB: String.raw`G^{\mathrm{bare}}_{(12)_\mathrm i}`
};
const wrap = (d, o) => h('div', { class: 'faq-canvas wide', style: 'position:relative' }, [d.svg, ...o.labels]);
/** A bracket under the x range [xa, xb] at the height y, with a word under it. */
const brace = (d, o, xa, xb, y, text) => { svgEl('path', { d: `M${f(xa)} ${f(y-6)}V${f(y)}H${f(xb)}V${f(y-6)}`, fill: 'none', stroke: GUIDE, 'stroke-width': 1.2 }, d.svg); if (text) o.word((xa+xb)/2, y+14, text); };

/** Figure 14.1: the amplitude T of the decay (a hatched blob) and the kernels of the theory for three particles: the kernel of the direct decay, the kernel of the three lines, the return to the mother (crossed out:
 *  it is not part of the decay) and the kernels of the three pairs, the third particle running through (its line fades where it meets the blob of the pair 13). */
function figure141() {
  const W = 700, H = 326, d = diagram(W, H, 'The amplitude of the decay as a hatched blob with the mother entering and three lines leaving, and the kernels of the theory as empty blobs: the kernel of the direct decay, a kernel on three lines, a kernel that returns three lines to the mother, drawn crossed out, and the kernels of the three pairs, the third line running past', SKETCH);
  const o = overlay(W, H, 12.5), ys = [48, 152, 262];
  decay(d, { ox: 40, cy: ys[0], x1: 160, mother: '0', blobs: [K0({ hatched: true })] }); o.place(94, ys[0]+40, L.T0);
  decay(d, { ox: 400, cy: ys[0], x1: 520, mother: '0', blobs: [K0()] }); o.place(454, ys[0]+40, L.K0);
  decay(d, { ox: 60, cy: ys[1], x1: 220, ins: ['1', '2', '3'], blobs: [{ x: 80, r: 24, covers: [0, 1, 2] }] }); o.place(140, ys[1]+40, L.K123);
  { const cy = ys[1], ox = 420, g = { cx: ox+80, cy, rx: 24, ry: 24 };                                        // three lines enter, the mother leaves: crossed out
    [-GAP, 0, GAP].forEach((dy, k) => { wire(d, ox, edge(g, cy+dy, -1), cy+dy); d.name(ox-6, cy+dy+5, String(k+1), 'p', 'end'); });
    wire(d, g.cx+24, ox+160, cy); d.name(ox+166, cy+5, '0', 'p', 'start'); drawBlob(d, g);
    for (const s of [-1, 1]) svgEl('line', { x1: f(ox-26), y1: f(cy-s*40), x2: f(ox+196), y2: f(cy+s*40), stroke: ACCENT, 'stroke-width': 1.6, opacity: .9 }, d.svg);
    o.place(g.cx, cy+40, L.K123to0); }
  [['12', 28, L.K12b], ['13', 258, L.K13b], ['23', 488, L.K23b]].forEach(([k, ox, tex]) => {
    decay(d, { ox, cy: ys[2], x1: ox+180, ins: ['1', '2', '3'], blobs: [STAGES[k](90)] }); o.place(ox+90, ys[2]+46, tex); });
  return wrap(d, o);
}

/** Lays sketches and signs side by side in a row at the height cy, from the abscissa x0. An item is { op: tex, w } (a sign of the width w), { gap }, { word, w } (a word of the width w), { custom(ox), x1 } or
 *  { spec, x1, after } (a diagram of `decay` whose right end lies x1 to the right of its left edge, and a function `after(ox, geometry)` that places its labels). A diagram takes 22 units on its left
 *  (the names of its lines) and 24 on its right. Returns the end of the row. */
function flow(d, o, cy, x0, items) {
  let c = x0;
  for (const it of items) {
    if (it.gap) c += it.gap;
    else if (it.op !== undefined) { o.op(c+(it.w ?? 40)/2, cy, it.op); c += it.w ?? 40; }
    else if (it.word !== undefined) { o.word(c, cy, it.word, 'left'); c += it.w; }
    else { const ox = c+22; if (it.custom) it.custom(ox); else { const gs = decay(d, { ox, cy, ...it.spec, x1: ox+it.x1 }); it.after?.(ox, gs); } c = ox+it.x1+(it.right ?? 24); }
  }
  return c;
}
/** A diagram on two lines (the pair 1 and 2) with blobs of the radius 17; the lines enter from the left unless `extra` says otherwise. */
const pairItem = (blobs, after, extra = {}, x1 = null) => ({ x1: x1 ?? blobs[blobs.length-1].x+17+18, after, spec: { offs: [-10, 10], names: ['1', '2'], ins: ['1', '2'], ...extra, blobs: blobs.map(b => ({ r: 17, covers: [0, 1], ...b })) } });
/** A diagram of a decay (the mother enters from the left). */
const decayItem = (blobs, x1, after, extra = {}, right = 24) => ({ x1, after, right, spec: { mother: '0', blobs, ...extra } });
/** The label of a pair blob above it (the pair 1 2 and the pair 1 3 and the three lines) or below it (the pair 2 3). */
const kindLabel = (o, g, kind, tex) => o.place(g.cx, kind === '23' ? g.cy+g.ry+12 : g.cy-g.ry-12, tex);

/** Figures 14.2, 14.3 and 14.6: T equals the direct kernel plus a term for every kernel that acts last. `first` is the blob that stands before the last kernel (the earlier part of the diagram in 14.2,
 *  the kernel of the direct decay in 14.3 and 14.6), `last(kind, x)` the blob of the last kernel or amplitude, `labels` their names. `firstLabel` stands under `first` in the first term, `tail` is the
 *  sign or word after the last term; `names`, `inLine` (the mother, or an isobar that enters), `head` and `direct` (label and outline of the direct kernel) change it for the decay of a three-body isobar. */
function termsFigure(aria, { first, firstLabel = null, last, labels, tail = null, names = ['1', '2', '3'], inLine = { mother: '0' }, head = { tex: L.T0 }, direct = { tex: L.K0, kind: 'full' } }) {
  const W = 700, H = 322, d = diagram(W, H, aria, SKETCH), o = overlay(W, H, 12), ys = [50, 146, 242], colA = 86, colB = 450;
  const stage = k => first.x+first.r+(k === '123' ? 20+24 : 16+13), end = k => stage(k)+(k === '123' ? 24 : 13)+36;
  const term = (ox, cy, k, withFirstLabel = false) => {
    const gs = decay(d, { ox, cy, x1: ox+end(k), ...inLine, names, blobs: [{ x: first.x, r: first.r, hatched: first.hatched, covers: [0, 1, 2] }, last(k, stage(k))] });
    kindLabel(o, gs[1], k, labels[k]);
    if (withFirstLabel && firstLabel) o.place(ox+first.x, cy+first.r+14, firstLabel);
  };
  decay(d, { ox: 34, cy: ys[0], x1: 34+114, ...inLine, names, blobs: [K0({ hatched: true })] }); o.place(88, ys[0]+38, head.tex); o.op(196, ys[0], '=');
  decay(d, { ox: 244, cy: ys[0], x1: 244+114, ...inLine, names, blobs: [K0({ kind: direct.kind })] }); o.place(298, ys[0]+38, direct.tex); o.op(colB-46, ys[0], '-i'); term(colB, ys[0], '12', true);
  o.op(colA-46, ys[1], '-i'); term(colA, ys[1], '13'); o.op(colB-46, ys[1], '-i'); term(colB, ys[1], '23');
  o.op(colA-46, ys[2], '-i'); term(colA, ys[2], '123');
  if (tail?.op) o.op(tail.x, ys[2], tail.op); else if (tail) o.word(tail.x, ys[2], tail.word, 'left');
  return wrap(d, o);
}
const figure142 = () => termsFigure('The equation of the decay as sketches: the hatched amplitude equals the direct kernel plus, for each of the four kernels, a hatched earlier part followed by that kernel, with a factor minus i', {
  first: { x: 50, r: 20, hatched: true }, firstLabel: L.T0, last: (k, x) => STAGES[k](x), labels: { 12: L.K12b, 13: L.K13b, 23: L.K23b, 123: L.K123 } });
const figure143 = () => termsFigure('The first orders of the equation as sketches: the hatched amplitude equals the direct kernel, plus the direct kernel followed by one kernel of a pair or of the three lines, each with a factor minus i, plus further terms', {
  first: { x: 54, r: 24 }, last: (k, x) => STAGES[k](x), labels: { 12: L.K12b, 13: L.K13b, 23: L.K23b, 123: L.K123 }, tail: { op: String.raw`+\cdots`, x: 450 } });

/** Figure 14.4: top, all diagrams in which only the pair 12 interacts (the direct kernel followed by m kernels of the pair, the third particle running through); bottom, one diagram with rescattering:
 *  the pair 12, then the particle 2 with the particle 3, then the pair 12 again. */
function figure144() {
  const W = 640, H = 250, d = diagram(W, H, 'Top: the sum over all diagrams in which only the pair of the particles 1 and 2 interacts: the kernel of the direct decay followed by a row of m kernels of this pair, the third line running through. Bottom: one diagram with rescattering, in which the pair 1 and 2 interacts, then the particles 2 and 3, then the pair 1 and 2 again', SKETCH);
  const o = overlay(W, H, 12), dots = (x, covers) => ({ x, y: -GAP/2, dots: true, covers });
  flow(d, o, 62, 14, [{ op: String.raw`\sum_{m\ge1}(-i)^m`, w: 124 },
    decayItem([K0(), P12(107), P12(149), dots(189, [0, 1]), P12(229)], 274, (ox, gs) => {
      o.op(ox+189, 62-9, String.raw`\cdots`); o.place(ox+54, 62+38, L.K0); o.place(gs[1].cx, gs[1].cy-13-12, L.K12); brace(d, o, ox+96, ox+242, 62+34, 'm kernels'); })]);
  flow(d, o, 172, 14, [{ word: 'rescattering', w: 124 },
    decayItem([K0(), P12(107), STAGES['23'](149), P12(191), dots(231, [0, 1]), P12(271)], 330, (ox, gs) => {
      o.op(ox+231, 172-9, String.raw`\cdots`); o.place(gs[2].cx, gs[2].cy+13+12, L.K23); })]);
  return wrap(d, o);
}

/** Figure 14.5: top, the amplitude of a pair (a hatched blob on two lines) is the kernel, minus i times two kernels one after another, minus i squared times three kernels, and so on; middle, the equation of the
 *  pair itself, the kernel followed by the amplitude; bottom, the sum of figure 14.4 with the amplitude of the pair put in. The two lines between two blobs are the propagator of the pair (a loop). */
function figure145() {
  const W = 800, H = 330, d = diagram(W, H, 'Top: the amplitude of a pair, a hatched blob on two lines, equals one kernel, minus i times two kernels one after another, plus minus i squared times three kernels, and so on. Middle: the same amplitude equals the kernel minus i times the kernel followed by the amplitude. Bottom: the sum of figure 14.4 for the pair 1 and 2 equals minus i times the direct kernel followed by the hatched amplitude of the pair', SKETCH);
  const o = overlay(W, H, 12), K = {}, T = { hatched: true }, at = k => 36+38*k;
  const under = (cy, tex, k = 0) => (ox) => o.place(ox+at(k), cy+34, tex);
  { const cy = 46;
    flow(d, o, cy, 14, [pairItem([{ x: at(0), ...T }], under(cy, L.T12)), { op: '=', w: 36 }, pairItem([{ x: at(0) }], under(cy, L.K12)), { op: '-i', w: 44 },
      pairItem([{ x: at(0) }, { x: at(1) }]), { op: String.raw`+(-i)^2`, w: 78 }, pairItem([{ x: at(0) }, { x: at(1) }, { x: at(2) }]), { op: String.raw`+\cdots`, w: 52 }]); }
  { const cy = 136;
    flow(d, o, cy, 14, [pairItem([{ x: at(0), ...T }]), { op: '=', w: 36 }, pairItem([{ x: at(0) }]), { op: '-i', w: 44 }, pairItem([{ x: at(0) }, { x: at(1), ...T }])]); }
  { const cy = 248, dots = { x: 147, y: -GAP/2, dots: true, covers: [0, 1] };
    flow(d, o, cy, 14, [{ op: String.raw`\sum_{m\ge1}(-i)^m`, w: 124 },
      decayItem([K0(), P12(107), dots, P12(187)], 234, (ox) => { o.op(ox+147, cy-9, String.raw`\cdots`); o.place(ox+54, cy+38, L.K0); brace(d, o, ox+96, ox+200, cy+34, 'm kernels'); }),
      { op: '=', w: 40 }, { op: '-i', w: 44 },
      decayItem([K0(), P12(107, { hatched: true })], 154, (ox, gs) => o.place(gs[1].cx, gs[1].cy-13-12, L.T12))]); }
  return wrap(d, o);
}

/** Figure 14.6: the amplitude of the decay after the rearrangement by the pairs: the direct kernel, for each pair the direct kernel followed by the amplitude of the pair, the direct kernel followed by the amplitude
 *  of the three lines, and the rest, called rescattering. */
const figure146 = () => termsFigure('The amplitude of the decay as a sum of sketches: the direct kernel, minus i times the direct kernel followed by the hatched amplitude of one of the three pairs, minus i times the direct kernel followed by the hatched amplitude of the three lines, and rescattering', {
  first: { x: 54, r: 24 }, last: (k, x) => ({ ...STAGES[k](x), hatched: true }), labels: { 12: L.T12, 13: L.T13, 23: L.T23, 123: L.T123 }, tail: { word: '+ rescattering', x: 450 } });

/** Figure 14.7: the kernel of a pair, a solid blob, equals the non-resonant background (dash-dot blob) plus the resonance: a bare vertex (dashed blob), a bare line (dashed double line) and a bare vertex. Below: the outlines. */
function figure147() {
  const W = 620, H = 190, d = diagram(W, H, 'The kernel of a pair as a solid blob on two lines equals a blob with a dash-dot outline for the non-resonant background, minus i times two blobs with a dashed outline joined by a dashed double line for the resonance. Below, a legend of the three outlines', SKETCH);
  const o = overlay(W, H, 12), cy = 56, under = tex => (ox, gs) => o.place(gs[0].cx, cy+34, tex);
  flow(d, o, cy, 14, [pairItem([{ x: 36 }], under(L.K12)), { op: '=', w: 36 }, pairItem([{ x: 36, kind: 'nr' }], under(L.K12N)), { op: '-i', w: 44 },
    pairItem([{ x: 36, kind: 'bare', iso: true, isoKind: 'bare' }, { x: 36+118, kind: 'bare' }], (ox, gs) => {
      o.place(gs[0].cx, cy+34, L.KformB); o.place(gs[1].cx, cy+34, L.KdecB); o.place((gs[0].cx+gs[1].cx)/2, cy-24, L.GB); })]);
  const ly = 146; [['full', 'complete', 100], ['bare', 'bare', 240], ['nr', 'non-resonant background', 360]].forEach(([kind, word, x]) => { drawBlob(d, { cx: x, cy: ly, rx: 9, ry: 9 }, { kind }); o.word(x+18, ly+1, word, 'left'); });
  return wrap(d, o);
}

/** Figure 14.8: the dressed kernels of the two-potential formula (a bare kernel plus the non-resonant amplitude in front of the decay and behind the formation) and the amplitude of the pair as the non-resonant
 *  amplitude plus a resonance between two dressed kernels. */
function figure148() {
  const W = 640, H = 296, d = diagram(W, H, 'Top: the dressed kernel for the decay of the isobar into a pair, a solid blob with a double line entering and two lines leaving, equals the bare kernel, a dashed blob, minus i times the bare kernel followed by the hatched dash-dot amplitude of the non-resonant background. Middle: the dressed kernel for the formation, the same in the other direction. Bottom: the amplitude of the pair, a hatched blob, equals the hatched dash-dot amplitude of the non-resonant background minus i times two solid blobs joined by a double line', SKETCH);
  const o = overlay(W, H, 12), dec = (blobs, after, kind = 'full') => pairItem(blobs, after, { ins: null, isoIn: { kind } }), form = (blobs, after, x1 = null) => ({ ...pairItem(blobs, after, {}, x1), right: x1 ? 50 : 24 });
  { const cy = 46, under = tex => (ox, gs) => o.place(gs[0].cx, cy+34, tex);
    flow(d, o, cy, 14, [dec([{ x: 50 }], under(L.Kdec)), { op: '=', w: 36 }, dec([{ x: 50, kind: 'bare' }], under(L.KdecB), 'bare'), { op: '-i', w: 44 },
      dec([{ x: 50, kind: 'bare' }, { x: 94, hatched: true, kind: 'nr' }], (ox, gs) => { o.place(gs[0].cx, cy-32, L.KdecB); o.place(gs[1].cx, cy+34, L.T12N); }, 'bare')]); }
  { const cy = 140, under = tex => (ox, gs) => o.place(gs[0].cx, cy+34, tex), iso = (o2 = {}) => ({ iso: true, isoName: '(12)', ...o2 });
    flow(d, o, cy, 14, [form([{ x: 36, ...iso() }], under(L.Kform), 89), { op: '=', w: 36 }, form([{ x: 36, ...iso({ kind: 'bare', isoKind: 'bare' }) }], under(L.KformB), 89), { op: '-i', w: 44 },
      form([{ x: 36, hatched: true, kind: 'nr' }, { x: 80, ...iso({ kind: 'bare', isoKind: 'bare' }) }], (ox, gs) => { o.place(gs[0].cx, cy+34, L.T12N); o.place(gs[1].cx, cy-32, L.KformB); }, 133)]); }
  { const cy = 240, under = tex => (ox, gs) => o.place(gs[0].cx, cy+34, tex);
    flow(d, o, cy, 14, [form([{ x: 36, hatched: true }], under(L.T12)), { op: '=', w: 36 }, form([{ x: 36, hatched: true, kind: 'nr' }], under(L.T12N)), { op: '-i', w: 44 },
      form([{ x: 36, iso: true }, { x: 36+104 }], (ox, gs) => { o.place(gs[0].cx, cy+34, L.Kform); o.place(gs[1].cx, cy+34, L.Kdec); o.place((gs[0].cx+gs[1].cx)/2, cy-24, L.G); })]); }
  return wrap(d, o);
}

/** Figure 14.9: the dressed propagator: a solid double line equals the bare line (dashed) minus i times the bare line, the loop of the pair and the dressed line. The loop is the self-energy. */
function figure149() {
  const W = 640, H = 150, d = diagram(W, H, 'A solid double line, the dressed propagator, equals a dashed double line, the bare propagator, minus i times a dashed double line followed by a loop and a solid double line. The loop is a dashed blob and a solid blob joined by two lines, the self-energy', SKETCH);
  const o = overlay(W, H, 12), cy = 56;
  flow(d, o, cy, 14, [{ custom: ox => { isoLine(d, ox, ox+78, cy); o.place(ox+39, cy-20, L.G); }, x1: 78 }, { op: '=', w: 36 },
    { custom: ox => { isoLine(d, ox, ox+78, cy, 'bare'); o.place(ox+39, cy-20, L.GB); }, x1: 78 }, { op: '-i', w: 44 },
    pairItem([{ x: 56, kind: 'bare' }, { x: 56+17+64+17, iso: true }], (ox, gs) => {
      o.place(gs[0].cx, cy-34, L.KdecB); o.place(gs[1].cx, cy-34, L.Kform); brace(d, o, gs[0].cx-17, gs[1].cx+17, cy+30, ''); o.place((gs[0].cx+gs[1].cx)/2, cy+48, String.raw`\Sigma_{(12)_\mathrm i}`);
    }, { ins: null, isoIn: { kind: 'bare' }, names: null }, 241)]);
  return wrap(d, o);
}

/** Figure 14.10: top, the effective production kernel: the direct kernel followed by the kernel that forms the isobar is one blob with an isobar and the particle 3 leaving (the factor -i is on the right);
 *  middle and bottom, the amplitude of the pair put into the term of the pair: the non-resonant amplitude and the chain with one resonance. */
function figure1410() {
  const W = 700, H = 322, d = diagram(W, H, 'Top: a blob with the mother entering and a double line and the particle 3 leaving, the effective production kernel, equals minus i times the direct kernel followed by the kernel that forms the isobar. Middle: minus i times the direct kernel followed by the hatched amplitude of the pair equals minus i times the direct kernel followed by the hatched dash-dot non-resonant amplitude. Bottom: plus minus i squared times the direct kernel, the formation kernel, a double line and the decay kernel, with the third particle running through', SKETCH);
  const o = overlay(W, H, 12);
  { const cy = 60;
    flow(d, o, cy, 14, [{ x1: 120, right: 50, custom: ox => { const g = { cx: ox+54, cy, rx: 24, ry: 24 };
        wire(d, ox, ox+30, cy); d.name(ox-6, cy+5, '0', 'p', 'end'); isoLine(d, edge(g, cy-12, 1), ox+120, cy-12); d.name(ox+126, cy-12+5, '(12)', 'i', 'start');
        wire(d, edge(g, cy+14, 1), ox+120, cy+14); d.name(ox+126, cy+14+5, '3', 'p', 'start'); drawBlob(d, g); o.place(ox+54, cy+40, String.raw`K_{0_\mathrm p\to(12)_\mathrm i3_\mathrm p}`); } },
      { op: '=', w: 36 }, { op: '-i', w: 44 },
      decayItem([K0(), P12(107, { iso: true, isoName: '(12)' })], 168, (ox, gs) => { o.place(gs[0].cx, cy+40, L.K0); o.place(gs[1].cx, gs[1].cy-13-12, L.Kform); }, {}, 50)]); }
  { const cy = 166, hatched = k => decayItem([K0(), P12(107, k)], 160, (ox, gs) => o.place(gs[1].cx, gs[1].cy-13-12, k.kind === 'nr' ? L.T12N : L.T12));
    flow(d, o, cy, 14, [{ op: '-i', w: 44 }, hatched({ hatched: true }), { op: '=', w: 36 }, { op: '-i', w: 44 }, hatched({ hatched: true, kind: 'nr' })]); }
  { const cy = 270;
    flow(d, o, cy, 14+44+206, [{ op: String.raw`+(-i)^2`, w: 84 },
      decayItem([K0(), P12(107, { iso: true }), P12(209)], 256, (ox, gs) => { o.place(gs[1].cx, gs[1].cy-13-12, L.Kform); o.place(gs[2].cx, gs[2].cy-13-12, L.Kdec); o.place((gs[1].cx+gs[2].cx)/2, gs[1].cy-24, L.G); })]); }
  return wrap(d, o);
}

// the lines of the decays into three and four particles are named i, j, k (and l) in the sums: 1, 2, 3 (and 4) in some order
const N3 = ['i', 'j', 'k'], N4 = ['i', 'j', 'k', 'l'], OFF4 = [-27, -9, 9, 27];
const B4 = { K: (x = 62, o = {}) => ({ x, r: 34, covers: [0, 1, 2, 3], ...o }), pair: (a, x, o = {}) => ({ x, y: (OFF4[a]+OFF4[a+1])/2, r: 13, covers: [a, a+1], ...o }),
             triple: (x, o = {}) => ({ x, y: OFF4[1], r: 24, covers: [0, 1, 2], ...o }) };
/** Items of `flow` for the diagrams on four and on three lines; `o.in` lets the lines enter from the left instead of the mother, `o.extra` adds options of `decay`, `o.right` the room on the right. */
const item4 = (blobs, x1, after, o = {}) => decayItem(blobs, x1, after, { offs: OFF4, names: N4, ...(o.in ? { mother: null, ins: N4 } : {}), ...(o.extra ?? {}) }, o.right ?? 24);
const item3 = (blobs, x1, after, o = {}) => decayItem(blobs, x1, after, { names: N3, ...(o.in ? { mother: null, ins: N3 } : {}), ...(o.extra ?? {}) }, o.right ?? 24);
const lab = s => s.replaceAll('@', String.raw`\mathrm p`);
const Q = Object.fromEntries(Object.entries({
  T0: 'T_{0_@\\to i_@j_@k_@}', K0: 'K_{0_@\\to i_@j_@k_@}', T3: 'T_{i_@j_@k_@\\to i_@j_@k_@}', TijN: 'T^{\\mathrm{n.r.}}_{i_@j_@\\to i_@j_@}', Tij: 'T_{i_@j_@\\to i_@j_@}',
  Kform: 'K_{i_@j_@\\to(ij)_\\mathrm i}', Kdec: 'K_{(ij)_\\mathrm i\\to i_@j_@}', Kformkl: 'K_{k_@l_@\\to(kl)_\\mathrm i}', G: 'G_{(ij)_\\mathrm i}',
  T04: 'T_{0_@\\to i_@j_@k_@l_@}', K04: 'K_{0_@\\to i_@j_@k_@l_@}', Kij2: 'K^{(k_@l_@)}_{i_@j_@\\to i_@j_@}', Kijk1: 'K^{(l_@)}_{i_@j_@k_@\\to i_@j_@k_@}', K4: 'K_{i_@j_@k_@l_@\\to i_@j_@k_@l_@}',
  Kij: 'K_{i_@j_@\\to i_@j_@}', Kkl: 'K_{k_@l_@\\to k_@l_@}', K0ij: 'K_{0_@\\to(ij)_\\mathrm ik_@l_@}', K0two: 'K_{0_@\\to(ij)_\\mathrm i(kl)_\\mathrm i}', K0three: 'K_{0_@\\to(ijk)_\\mathrm il_@}',
  K3: 'K_{i_@j_@k_@\\to i_@j_@k_@}', K3N: 'K^{\\mathrm{n.r.}}_{i_@j_@k_@\\to i_@j_@k_@}', T3N: 'T^{\\mathrm{n.r.}}_{i_@j_@k_@\\to i_@j_@k_@}',
  K3formB: 'K^{\\mathrm{bare}}_{i_@j_@k_@\\to(ijk)_\\mathrm i}', K3decB: 'K^{\\mathrm{bare}}_{(ijk)_\\mathrm i\\to i_@j_@k_@}', K3form: 'K_{i_@j_@k_@\\to(ijk)_\\mathrm i}',
  G3: 'G_{(ijk)_\\mathrm i}', G3B: 'G^{\\mathrm{bare}}_{(ijk)_\\mathrm i}', T3dec: 'T_{(ijk)_\\mathrm i\\to i_@j_@k_@}',
  Kij3: 'K^{(k_@)}_{i_@j_@\\to i_@j_@}', Kik3: 'K^{(j_@)}_{i_@k_@\\to i_@k_@}', Kjk3: 'K^{(i_@)}_{j_@k_@\\to j_@k_@}'
}).map(([k, v]) => [k, lab(v)]));

/** Figure 14.11: the amplitude of the decay with resonances: the direct kernel, for each pair the non-resonant amplitude and the chain with the resonance, the amplitude of the three lines and the rest.
 *  The lines are named i, j, k (1, 2, 3 in some order); the sketches are drawn for the pair (i j) and the sums run over the three pairs. */
function figure1411() {
  const W = 720, H = 300, d = diagram(W, H, 'The amplitude of the decay with resonances as a sum of sketches: the direct kernel; minus i times the direct kernel followed by the hatched non-resonant amplitude of a pair, summed over the pairs; minus i times the direct kernel followed by the hatched amplitude of the three lines; plus minus i squared times the chain with a double line, summed over the pairs; and rescattering', SKETCH);
  const o = overlay(W, H, 12), x3 = (blobs, x1, after) => decayItem(blobs, x1, after, { names: N3 });
  { const cy = 50;
    flow(d, o, cy, 14, [x3([K0({ hatched: true })], 114, ox => o.place(ox+54, cy+38, Q.T0)), { op: '=', w: 36 }, x3([K0()], 114, ox => o.place(ox+54, cy+38, Q.K0)),
      { op: String.raw`-i\sum_{(ij)k}`, w: 120 }, x3([K0(), P12(107, { hatched: true, kind: 'nr' })], 154, (ox, gs) => o.place(gs[1].cx, gs[1].cy-13-12, Q.TijN))]); }
  { const cy = 140;
    flow(d, o, cy, 14, [{ op: '-i', w: 44 }, x3([K0(), { x: 118, r: 24, covers: [0, 1, 2], hatched: true }], 178, (ox, gs) => o.place(gs[1].cx, cy-24-12, Q.T3))]); }
  { const cy = 232;
    flow(d, o, cy, 14, [{ op: String.raw`+(-i)^2\sum_{(ij)k}`, w: 150 },
      x3([K0(), P12(107, { iso: true, isoName: '(ij)' }), P12(203)], 250, (ox, gs) => { o.place(gs[1].cx, gs[1].cy-13-12, Q.Kform); o.place(gs[2].cx, gs[2].cy-13-12, Q.Kdec); }),
      { op: '+', w: 36 }, { word: 'rescattering', w: 90 }]); }
  return wrap(d, o);
}

// ------------------------------------------------------------------ figures 14.12 to 14.15 (card 14, the foldout on several resonances in one pair)
// The labels of the lines α, β and γ of the pair (12). The sketches are time ordered from left to right, so the operators of an equation stand in the opposite order: the left end of a line carries the second
// index of a matrix element, the right end the first.
const RES = {
  KformBa: String.raw`K^{\mathrm{bare}}_{1_\mathrm p2_\mathrm p\to(12)_{\mathrm i\alpha}}`, KdecBa: String.raw`K^{\mathrm{bare}}_{(12)_{\mathrm i\alpha}\to1_\mathrm p2_\mathrm p}`, KdecBg: String.raw`K^{\mathrm{bare}}_{(12)_{\mathrm i\gamma}\to1_\mathrm p2_\mathrm p}`,
  GBa: String.raw`G^{\mathrm{bare}}_{(12)_{\mathrm i\alpha}}`, Kforma: String.raw`K_{1_\mathrm p2_\mathrm p\to(12)_{\mathrm i\alpha}}`, Kformb: String.raw`K_{1_\mathrm p2_\mathrm p\to(12)_{\mathrm i\beta}}`,
  Kdeca: String.raw`K_{(12)_{\mathrm i\alpha}\to1_\mathrm p2_\mathrm p}`, Gab: String.raw`(G_{(12)_\mathrm i})_{\alpha\beta}`, Ggb: String.raw`(G_{(12)_\mathrm i})_{\gamma\beta}`,
  Sag: String.raw`(\Sigma_{(12)_\mathrm i})_{\alpha\gamma}`, K0b: String.raw`K_{0_\mathrm p\to(12)_{\mathrm i\beta}3_\mathrm p}`, Tchain: String.raw`T_{(12)_\mathrm i3_\mathrm p}`
};

/** Figure 14.12: the kernel of a pair with several lines (a sum over the lines, each a bare vertex, a bare line and a bare vertex), and the dressed kernels of one line (a bare kernel with the non-resonant
 *  amplitude of the pair behind the decay and in front of the formation), as in figure 14.8 with the index of the line. */
function figure1412() {
  const W = 680, H = 296, d = diagram(W, H, 'Top: the kernel of a pair, a solid blob on two lines, equals the non-resonant kernel, a blob with a dash-dot outline, minus i times the sum over the lines alpha of two blobs with a dashed outline joined by a dashed double line. Middle: the dressed kernel for the decay of the isobar alpha into the pair equals the bare kernel minus i times the bare kernel followed by the hatched dash-dot non-resonant amplitude of the pair. Bottom: the dressed kernel for the formation, the same in the other direction', SKETCH);
  const o = overlay(W, H, 12), lineOf = { label: '(12)', sub: 'iα' };
  const dec = (blobs, after, kind = 'full') => pairItem(blobs, after, { ins: null, isoIn: { kind, ...lineOf } }), form = (blobs, after, x1 = null) => ({ ...pairItem(blobs, after, {}, x1), right: x1 ? 50 : 24 });
  { const cy = 46, under = tex => (ox, gs) => o.place(gs[0].cx, cy+34, tex);
    flow(d, o, cy, 14, [pairItem([{ x: 36 }], under(L.K12)), { op: '=', w: 36 }, pairItem([{ x: 36, kind: 'nr' }], under(L.K12N)), { op: String.raw`-i\sum_\alpha`, w: 84 },
      pairItem([{ x: 36, kind: 'bare', iso: true, isoKind: 'bare' }, { x: 36+118, kind: 'bare' }], (ox, gs) => {
        o.place(gs[0].cx, cy+34, RES.KformBa); o.place(gs[1].cx, cy+34, RES.KdecBa); o.place((gs[0].cx+gs[1].cx)/2, cy-24, RES.GBa); })]); }
  { const cy = 146, under = tex => (ox, gs) => o.place(gs[0].cx, cy+34, tex);
    flow(d, o, cy, 14, [dec([{ x: 70 }], under(RES.Kdeca)), { op: '=', w: 36 }, dec([{ x: 70, kind: 'bare' }], under(RES.KdecBa), 'bare'), { op: '-i', w: 44 },
      dec([{ x: 70, kind: 'bare' }, { x: 114, hatched: true, kind: 'nr' }], (ox, gs) => { o.place(gs[0].cx, cy-32, RES.KdecBa); o.place(gs[1].cx, cy+34, L.T12N); }, 'bare')]); }
  { const cy = 242, under = tex => (ox, gs) => o.place(gs[0].cx, cy+34, tex), iso = (o2 = {}) => ({ iso: true, isoName: '(12)', isoSub: 'iα', ...o2 });
    flow(d, o, cy, 14, [form([{ x: 36, ...iso() }], under(RES.Kforma), 89), { op: '=', w: 36 }, form([{ x: 36, ...iso({ kind: 'bare', isoKind: 'bare' }) }], under(RES.KformBa), 89), { op: '-i', w: 44 },
      form([{ x: 36, hatched: true, kind: 'nr' }, { x: 80, ...iso({ kind: 'bare', isoKind: 'bare' }) }], (ox, gs) => { o.place(gs[0].cx, cy+34, L.T12N); o.place(gs[1].cx, cy-32, RES.KformBa); }, 133)]); }
  return wrap(d, o);
}

/** Figure 14.13: the dressed propagator as a matrix in the lines (the line β becomes the line α through the loop of the pair, the line γ is summed), the loop, and the amplitude of the pair with the sum over two lines. */
function figure1413() {
  const W = 750, H = 330, d = diagram(W, H, 'Top: the dressed propagator with the indices alpha and beta, a solid double line, equals delta alpha beta times the bare propagator of the line alpha, a dashed double line, minus i times the sum over gamma of a solid double line gamma beta, a loop and a dashed double line alpha. The loop is a dashed blob, the bare vertex of the line gamma, and a solid blob, the dressed vertex of the line alpha, joined by two lines, the self-energy. Middle: the self-energy equals minus i times the loop. Bottom: the amplitude of the pair, a hatched blob, equals the non-resonant amplitude minus i times the sum over alpha and beta of the dressed vertex of the line beta, a solid double line, and the dressed vertex of the line alpha', SKETCH);
  const o = overlay(W, H, 12);
  { const cy = 44;
    flow(d, o, cy, 14, [{ x1: 70, custom: ox => { isoLine(d, ox, ox+70, cy); o.place(ox+35, cy-20, RES.Gab); } }, { op: '=', w: 36 }, { op: String.raw`\delta_{\alpha\beta}`, w: 40 },
      { x1: 70, custom: ox => { isoLine(d, ox, ox+70, cy, 'bare'); o.place(ox+35, cy-20, RES.GBa); } }, { op: String.raw`-i\sum_\gamma`, w: 80 },
      pairItem([{ x: 100, kind: 'bare' }, { x: 204, iso: true, isoKind: 'bare' }], (ox, gs) => {
        o.place(ox+42, cy-20, RES.Ggb); o.place(gs[1].cx+17+35, cy-20, RES.GBa); o.place(gs[0].cx, cy+32, RES.KdecBg); o.place(gs[1].cx, cy+32, RES.Kforma);
        brace(d, o, gs[0].cx-17, gs[1].cx+17, cy+56, ''); o.place((gs[0].cx+gs[1].cx)/2, cy+72, RES.Sag);
      }, { ins: null, isoIn: { kind: 'full' }, names: null }, 291)]); }
  { const cy = 178;
    flow(d, o, cy, 14, [{ op: `${RES.Sag}=-i`, w: 200 }, { x1: 171, custom: ox => {                       // the loop alone: two lines between a bare and a dressed vertex
      const g0 = { cx: ox+40, cy, rx: 17, ry: 17 }, g1 = { cx: ox+154, cy, rx: 17, ry: 17 };
      [-10, 10].forEach(dy => wire(d, edge(g0, cy+dy, 1), edge(g1, cy+dy, -1), cy+dy));
      drawBlob(d, g0, { kind: 'bare' }); drawBlob(d, g1);
      o.place(g0.cx, cy-34, RES.KdecBg); o.place(g1.cx, cy-34, RES.Kforma); } }]); }
  { const cy = 272, under = tex => (ox, gs) => o.place(gs[0].cx, cy+34, tex);
    flow(d, o, cy, 14, [{ ...pairItem([{ x: 36, hatched: true }], under(L.T12)), right: 24 }, { op: '=', w: 36 }, pairItem([{ x: 36, hatched: true, kind: 'nr' }], under(L.T12N)), { op: String.raw`-i\sum_{\alpha\beta}`, w: 100 },
      { ...pairItem([{ x: 36, iso: true }, { x: 36+120 }], (ox, gs) => { o.place(gs[0].cx, cy+34, RES.Kformb); o.place(gs[1].cx, cy+34, RES.Kdeca); o.place((gs[0].cx+gs[1].cx)/2, cy-24, RES.Gab); }) }]); }
  return wrap(d, o);
}

/** The static version of figure 14.14 (a fixed choice of the quantities, for a print or an export; the page shows the interactive figure 14.14 below): how the poles of the toy model of two resonances that couple to the same pair move when the off-diagonal element of the self-energy grows (foldout of card 14): the inverse bare propagators are s-m_alpha^2
 *  and the self-energy is the constant matrix (w11 w12; w12 w22) with w22 = 4 w11, and w12 grows from 0 to its largest value sqrt(w11 w22), where the couplings of the two resonances to the pair are in the same proportion. The distance of the two resonances is fixed,
 *  m_2^2-m_1^2 = 3 w11. The poles are computed here from s = (m1^2+m2^2-i(w11+w22))/2 +- sqrt((m1^2-m2^2-i(w11-w22))^2-4 w12^2)/2 in units of w11 and followed from step to step (a pole is the root nearest
 *  to its previous place). Violet crosses with a dashed ring: the bare poles on the real axis; open circles: the poles without the off-diagonal elements, m_alpha^2 - i w_alphaalpha; lines: the paths of the poles of
 *  the full matrix, drawn in short pieces from light blue to dark blue with the size of w12 and explained by a colour bar. The axes carry no values. */
function figure1414Static() {
  const W = 520, H = 282, d = diagram(W, H, 'The complex plane of the invariant mass squared of the pair, with the real axis to the right and the imaginary axis upwards, for two resonances with the same quantum numbers that couple to the same pair, the second resonance with a stronger coupling than the first. Two violet crosses with dashed rings on the real axis are the bare poles, and two open circles below the axis are the poles without the off-diagonal elements of the self-energy, one close to the axis and one far from it. From each circle a short curve leads away, the path of the pole of the full matrix while the off-diagonal element grows from zero to its largest value, drawn from light blue to dark blue with the size of the element. The pole of the weaker resonance moves toward the real axis and the pole of the stronger resonance moves away from it, and both move toward each other in the real direction', SKETCH);
  const o = overlay(W, H, 12), u = 28, y0 = 44, cx = 260, w11 = 1, w22 = 4, dist = 3;                // u pixels for the unit w11; dist = (m_2^2-m_1^2)/w11
  const csqrt = (x, y) => { const r = Math.hypot(x, y), re = Math.sqrt((r+x)/2), im = Math.sqrt(Math.max(0, (r-x)/2)); return [re, y < 0 ? -im : im]; };
  const roots = w12 => {                                                                            // the poles measured from the middle of the two lines
    const xr = -dist, xi = -(w11-w22), [sr, si] = csqrt(xr*xr-xi*xi-4*w12*w12, 2*xr*xi);               // (m_1^2-m_2^2-i(w11-w22))^2-4 w12^2
    return [-1, 1].map(sg => [sg*sr/2, -(w11+w22)/2+sg*si/2]);
  };
  const path = (() => {                                                                             // the poles for w12 from 0 to sqrt(w11 w22), followed by continuity
    const out = [[[-dist/2, -w11]], [[dist/2, -w22]]], n = 60, dd = (p, q) => Math.hypot(p[0]-q[0], p[1]-q[1]);
    for (let k = 1; k <= n; k++) {
      const r = roots(k/n*Math.sqrt(w11*w22)), first = dd(r[0], out[0][k-1])+dd(r[1], out[1][k-1]) <= dd(r[1], out[0][k-1])+dd(r[0], out[1][k-1]);
      out[0].push(first ? r[0] : r[1]); out[1].push(first ? r[1] : r[0]);
    }
    return out;
  })();
  const ring = (x, y) => svgEl('circle', { cx: f(x), cy: f(y), r: 8, fill: 'none', stroke: BARE, 'stroke-width': 1.5, 'stroke-dasharray': OUTLINE.bare }, d.svg);
  const cross = (x, y, color) => { for (const sgn of [1, -1]) svgEl('line', { x1: f(x-5), y1: f(y-5*sgn), x2: f(x+5), y2: f(y+5*sgn), stroke: color, 'stroke-width': 2.2, 'stroke-linecap': 'round' }, d.svg); };
  const open = (x, y) => svgEl('circle', { cx: f(x), cy: f(y), r: 5.5, fill: '#fff', stroke: INK, 'stroke-width': 1.6 }, d.svg);
  d.line({ x: cx-170, y: y0 }, { x: cx+170, y: y0 }, 'always'); d.line({ x: cx, y: y0+158 }, { x: cx, y: y0-34 }, 'always');
  o.tex(cx+168, y0-16, String.raw`\mathrm{Re}\,s_{12}`, 'right'); o.tex(cx+8, y0-30, String.raw`\mathrm{Im}\,s_{12}`, 'left');
  [-1, 1].forEach(sg => { ring(cx+sg*dist/2*u, y0); cross(cx+sg*dist/2*u, y0, BARE); });
  const ramp = [[158, 202, 225], [66, 146, 198], [8, 48, 107]];                                      // light blue to dark blue, a sequential scale whose lightness falls steadily (safe for colour-blind viewers)
  const colourAt = t => { const x = t*(ramp.length-1), k = Math.min(ramp.length-2, Math.floor(x)), a = ramp[k], b = ramp[k+1]; return `rgb(${a.map((v, i) => Math.round(v+(b[i]-v)*(x-k))).join(',')})`; };
  path.forEach(pts => pts.slice(1).forEach((q, k) => svgEl('line', { x1: f(cx+pts[k][0]*u), y1: f(y0-pts[k][1]*u), x2: f(cx+q[0]*u), y2: f(y0-q[1]*u), stroke: colourAt((k+.5)/(pts.length-1)), 'stroke-width': 3, 'stroke-linecap': 'round' }, d.svg)));
  path.forEach(pts => open(cx+pts[0][0]*u, y0-pts[0][1]*u));
  const ly = 232; ring(24, ly); cross(24, ly, BARE); o.word(40, ly, 'bare poles', 'left'); open(150, ly); o.word(164, ly, 'without the off-diagonal elements', 'left');
  const defs = d.svg.querySelector('defs'), gid = `ramp${Math.random().toString(36).slice(2, 7)}`, grad = svgEl('linearGradient', { id: gid, x1: 0, y1: 0, x2: 1, y2: 0 }, defs);       // the colour bar of the legend
  [0, .5, 1].forEach(t => svgEl('stop', { offset: t, 'stop-color': colourAt(t) }, grad));
  svgEl('rect', { x: 112, y: 252, width: 170, height: 9, rx: 2, fill: `url(#${gid})` }, d.svg);
  o.word(24, 257, 'full matrix', 'left'); o.tex(112, 272, String.raw`w_{12}=0`, 'left'); o.tex(282, 272, String.raw`w_{12}=2w_{11}`, 'right');
  return wrap(d, o);
}

/** Figure 14.14 (interactive): the poles of the toy model of two resonances that couple to the same pair, with a slider for each quantity (foldout of card 14). The inverse bare propagators are s-m_alpha^2 and the
 *  self-energy is the constant symmetric matrix (w11 w12; w12 w22); the sliders set the distance m_2^2-m_1^2, w11, w22 and w12, whose range runs from 0 to its largest value sqrt(w11 w22). The poles are computed here from
 *  s = (m1^2+m2^2-i(w11+w22))/2 +- sqrt((m1^2-m2^2-i(w11-w22))^2-4 w12^2)/2 in units of w11 and followed from step to step along w12 (a pole is the root nearest to its previous place).
 *  Violet crosses with a dashed ring: the bare poles on the real axis; open circles: the poles without the off-diagonal element, m_alpha^2 - i w_alphaalpha; dots: the poles of the full matrix; curves: their paths for w12
 *  from 0 to its largest value, from light blue to dark blue with the size of w12 and bright up to the current value. No values are shown. */
function figure1414() {
  const W = 520, H = 336, d = diagram(W, H, 'The complex plane of the invariant mass squared of the pair, with the real axis to the right and the imaginary axis upwards, for two resonances with the same quantum numbers that couple to the same pair. Two violet crosses with dashed rings on the real axis are the bare poles. Two open circles below the axis are the poles without the off-diagonal element of the self-energy. Two dots are the poles of the full matrix, and a curve from each circle to its end shows the path of the dot while the off-diagonal element grows from zero to its largest value, from light blue to dark blue. Four sliders below the drawing set the distance of the two resonances, the two diagonal elements and the off-diagonal element', SKETCH);
  const o = overlay(W, H, 12), u = 22, y0 = 36, cx = 260, N = 60;                                    // u pixels for the unit of the figure
  const state = { dist: 3, w11: 1, w22: 4, t: 1 }, DEFAULT = { ...state };                           // dist = (m_2^2-m_1^2), w11, w22 in the unit of the figure; t = w12 as a fraction of sqrt(w11 w22)
  const csqrt = (x, y) => { const r = Math.hypot(x, y), re = Math.sqrt((r+x)/2), im = Math.sqrt(Math.max(0, (r-x)/2)); return [re, y < 0 ? -im : im]; };
  const roots = (dist, w11, w22, w12) => {                                                             // the two poles measured from the middle of the bare poles
    const xr = -dist, xi = -(w11-w22), [sr, si] = csqrt(xr*xr-xi*xi-4*w12*w12, 2*xr*xi);               // (m_1^2-m_2^2-i(w11-w22))^2-4 w12^2
    return [-1, 1].map(sg => [sg*sr/2, -(w11+w22)/2+sg*si/2]);
  };
  const nearest = (r, p) => (Math.hypot(r[0][0]-p[0][0], r[0][1]-p[0][1])+Math.hypot(r[1][0]-p[1][0], r[1][1]-p[1][1]) <= Math.hypot(r[1][0]-p[0][0], r[1][1]-p[0][1])+Math.hypot(r[0][0]-p[1][0], r[0][1]-p[1][1])) ? r : [r[1], r[0]];
  const pathOf = (dist, w11, w22) => {                                                                // the poles for w12 = k/N sqrt(w11 w22), followed by continuity: [pole][k] = [re, im]
    const top = Math.sqrt(w11*w22), out = [[[-dist/2, -w11]], [[dist/2, -w22]]];
    for (let k = 1; k <= N; k++) { const r = nearest(roots(dist, w11, w22, k/N*top), [out[0][k-1], out[1][k-1]]); out[0].push(r[0]); out[1].push(r[1]); }
    return out;
  };
  const ramp = [[158, 202, 225], [66, 146, 198], [8, 48, 107]];                                      // light blue to dark blue, a sequential scale whose lightness falls steadily (safe for colour-blind viewers)
  const colourAt = t => { const x = t*(ramp.length-1), k = Math.min(ramp.length-2, Math.floor(x)), a = ramp[k], b = ramp[k+1]; return `rgb(${a.map((v, i) => Math.round(v+(b[i]-v)*(x-k))).join(',')})`; };
  const set = (el, attrs) => { for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, typeof v === 'number' ? f(v) : v); };
  d.line({ x: cx-170, y: y0 }, { x: cx+170, y: y0 }, 'always'); d.line({ x: cx, y: y0+172 }, { x: cx, y: y0-34 }, 'always');
  o.tex(cx+168, y0-16, String.raw`\mathrm{Re}\,s_{12}`, 'right'); o.tex(cx+8, y0-30, String.raw`\mathrm{Im}\,s_{12}`, 'left');
  const mark = (stroke, width) => svgEl('line', { stroke, 'stroke-width': width, 'stroke-linecap': 'round' }, d.svg);
  const crossAt = (els, x, y, r = 5) => { set(els[0], { x1: x-r, y1: y-r, x2: x+r, y2: y+r }); set(els[1], { x1: x-r, y1: y+r, x2: x+r, y2: y-r }); };
  const rings = [0, 1].map(() => svgEl('circle', { r: 8, fill: 'none', stroke: BARE, 'stroke-width': 1.5, 'stroke-dasharray': OUTLINE.bare }, d.svg));
  const bareX = [0, 1].map(() => [mark(BARE, 2.2), mark(BARE, 2.2)]);
  const seg = [0, 1].map(() => Array.from({ length: N }, (_, k) => svgEl('line', { stroke: colourAt((k+.5)/N), 'stroke-width': 3, 'stroke-linecap': 'round' }, d.svg)));
  const circles = [0, 1].map(() => svgEl('circle', { r: 5.5, fill: '#fff', stroke: INK, 'stroke-width': 1.6 }, d.svg));
  const dots = [0, 1].map(() => svgEl('circle', { r: 4.6, fill: INK, stroke: '#fff', 'stroke-width': 1.4 }, d.svg));
  const draw = () => {
    const { dist, w11, w22, t } = state, top = Math.sqrt(w11*w22), path = pathOf(dist, w11, w22), kNow = Math.round(t*N);
    const px = re => cx+re*u, py = im => y0-im*u, now = nearest(roots(dist, w11, w22, t*top), [path[0][kNow], path[1][kNow]]);
    [-1, 1].forEach((sg, i) => { set(rings[i], { cx: cx+sg*dist/2*u, cy: y0 }); crossAt(bareX[i], cx+sg*dist/2*u, y0); });
    set(circles[0], { cx: px(-dist/2), cy: py(-w11) }); set(circles[1], { cx: px(dist/2), cy: py(-w22) });
    path.forEach((p, i) => seg[i].forEach((ln, k) => set(ln, { x1: px(p[k][0]), y1: py(p[k][1]), x2: px(p[k+1][0]), y2: py(p[k+1][1]), opacity: k < kNow ? 1 : .22 })));
    now.forEach(([re, im], i) => set(dots[i], { cx: px(re), cy: py(im) }));
  };
  const ly = [232, 252, 272], by = 314;                                                              // the legend: one item to a row, so that nothing overlaps when the figure is narrow
  svgEl('circle', { cx: 24, cy: ly[0], r: 8, fill: 'none', stroke: BARE, 'stroke-width': 1.5, 'stroke-dasharray': OUTLINE.bare }, d.svg); crossAt([mark(BARE, 2.2), mark(BARE, 2.2)], 24, ly[0]);
  o.word(40, ly[0], 'bare poles', 'left');
  svgEl('circle', { cx: 24, cy: ly[1], r: 5.5, fill: '#fff', stroke: INK, 'stroke-width': 1.6 }, d.svg); o.word(40, ly[1], 'without the off-diagonal element', 'left');
  svgEl('circle', { cx: 24, cy: ly[2], r: 4.6, fill: INK, stroke: '#fff', 'stroke-width': 1.4 }, d.svg); o.word(40, ly[2], 'full matrix', 'left');
  const defs = d.svg.querySelector('defs'), gid = `ramp${Math.random().toString(36).slice(2, 7)}`, grad = svgEl('linearGradient', { id: gid, x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
  [0, .5, 1].forEach(t => svgEl('stop', { offset: t, 'stop-color': colourAt(t) }, grad));
  o.word(24, by-22, 'path of the dot', 'left');
  svgEl('rect', { x: 130, y: by-4.5, width: 170, height: 9, rx: 2, fill: `url(#${gid})` }, d.svg);
  o.tex(122, by, String.raw`w_{12}=0`, 'right'); o.tex(308, by, String.raw`w_{12}=\sqrt{w_{11}w_{22}}`, 'left');
  if (!document.getElementById('faq-poles-style')) document.head.append(h('style', { id: 'faq-poles-style', text:
    '.faq-poles-controls{display:grid;grid-template-columns:6.5em 1fr;gap:9px 14px;align-items:center;margin:6px auto 0}' +
    '.faq-poles-controls input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:8px;border-radius:4px;background:#d5dde1;outline-offset:4px}' +
    '.faq-poles-controls input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:18px;height:18px;border-radius:50%;background:#33434B;border:2px solid #fff;box-shadow:0 0 0 1px #33434B}' +
    '.faq-poles-controls input[type=range]::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#33434B;border:2px solid #fff;box-shadow:0 0 0 1px #33434B}' +
    '.faq-poles-controls button{grid-column:1/-1;justify-self:end;font-size:.9em;padding:2px 12px}' }));
  const controls = h('div', { class: 'faq-poles-controls' }), inputs = {};
  const slider = (key, tex, label, min, max, step, background = null) => {
    const input = h('input', { type: 'range', min, max, step, 'aria-label': label, ...(background ? { style: `background:${background}` } : {}) });
    input.value = state[key]; input.addEventListener('input', () => { state[key] = +input.value; draw(); }); inputs[key] = input;
    controls.append(h('span', {}, texNode(tex)), input);
  };
  slider('dist', String.raw`m_2^2-m_1^2`, 'distance of the two resonances', 0, 8, .05);
  slider('w11', 'w_{11}', 'diagonal element of the first resonance', .2, 2, .05);
  slider('w22', 'w_{22}', 'diagonal element of the second resonance', .2, 5, .05);
  slider('t', 'w_{12}', 'off-diagonal element, from zero to its largest value', 0, 1, .005, `linear-gradient(to right, ${colourAt(0)}, ${colourAt(.5)}, ${colourAt(1)})`);
  controls.append(h('button', { type: 'button', text: 'reset', onclick: () => { Object.assign(state, DEFAULT); for (const k in inputs) inputs[k].value = state[k]; draw(); } }));
  draw();
  return h('div', { style: 'width:100%;max-width:560px' }, [wrap(d, o), controls]);                   // the body of a figure is a flex row: without the width the figure shrinks to its content
}

/** Figure 14.15: the chain of a pair with several lines: the effective production kernel of the line β, the dressed propagator (α, β) and the vertex at which the line α decays, summed over both lines;
 *  the particle 3 runs through. */
function figure1415() {
  const W = 640, H = 104, d = diagram(W, H, 'The amplitude of the chain with a hatched blob, the mother entering and three lines leaving, equals minus i times the sum over alpha and beta of a blob with the mother entering and an isobar and the particle 3 leaving, the effective production kernel of the line beta, followed by a solid double line, the dressed propagator, and a blob at which the isobar alpha decays into the particles 1 and 2, while the particle 3 runs through', SKETCH);
  const o = overlay(W, H, 12), cy = 44;
  flow(d, o, cy, 14, [decayItem([K0({ hatched: true })], 114, ox => o.place(ox+54, cy+42, RES.Tchain)), { op: '=', w: 36 }, { op: String.raw`-i\sum_{\alpha\beta}`, w: 100 },
    { x1: 235, right: 50, custom: ox => {
      const g0 = { cx: ox+54, cy, rx: 24, ry: 24 }, yi = cy-12, y3 = cy+14, g1 = { cx: ox+170, cy: yi, rx: 13, ry: 13 }, x1 = ox+235;
      wire(d, ox, edge(g0, cy, -1), cy); d.name(ox-6, cy+5, '0', 'p', 'end');
      isoLine(d, edge(g0, yi, 1), g1.cx-13, yi);
      [[yi-9, '1'], [yi+9, '2']].forEach(([y, nm]) => { wire(d, edge(g1, y, 1), x1, y); d.name(x1+6, y+5, nm, 'p', 'start'); });
      wire(d, edge(g0, y3, 1), x1, y3); d.name(x1+6, y3+5, '3', 'p', 'start');
      drawBlob(d, g0); drawBlob(d, g1);
      o.place(g0.cx, cy+42, RES.K0b); o.place((edge(g0, yi, 1)+g1.cx-13)/2, yi-16, RES.Gab); o.place(g1.cx, cy+34, RES.Kdeca); } }]);
  return wrap(d, o);
}

/** Figure 14.16: the kernels of a decay into four particles: the direct decay, a pair with two bachelors, a triple with one bachelor and all four lines. */
function figure1416() {
  const W = 800, H = 130, d = diagram(W, H, 'The kernels of a decay into four particles as empty blobs: the kernel of the direct decay with the mother entering and four lines leaving, the kernel of a pair with two lines running past, the kernel of three lines with one line running past and the kernel of all four lines', SKETCH);
  const o = overlay(W, H, 12), cy = 56, lab = tex => (ox, gs) => o.place(gs[0].cx, cy+52, tex);
  flow(d, o, cy, 14, [item4([B4.K(65)], 130, lab(Q.K04), { right: 40 }), item4([B4.pair(0, 65)], 130, lab(Q.Kij2), { in: true, right: 40 }), item4([B4.triple(65)], 130, lab(Q.Kijk1), { in: true, right: 40 }), item4([B4.K(65)], 130, lab(Q.K4), { in: true })]);
  return wrap(d, o);
}

/** Figure 14.17: two pairs without a common line give the same diagram in either order (top); the equation adds the product of the two kernels once for every pair of pairs (bottom). */
function figure1417() {
  const W = 740, H = 262, d = diagram(W, H, 'Top: the kernel of the direct decay followed by the kernel of the pair i j and then the kernel of the pair k l equals the kernel of the direct decay followed by the kernel of the pair k l and then the kernel of the pair i j, each with a factor minus i squared. Bottom: plus a hatched earlier part followed by both kernels side by side, added once for every pair of pairs', SKETCH);
  const o = overlay(W, H, 12);
  { const cy = 62;
    flow(d, o, cy, 14, [{ op: '(-i)^2', w: 66 }, item4([B4.K(), B4.pair(0, 125), B4.pair(2, 167)], 214, (ox, gs) => { o.place(gs[1].cx, gs[1].cy-13-12, Q.Kij); o.place(gs[2].cx, gs[2].cy+13+12, Q.Kkl); }),
      { op: '=', w: 36 }, { op: '(-i)^2', w: 66 }, item4([B4.K(), B4.pair(2, 125), B4.pair(0, 167)], 214)]); }
  { const cy = 188;
    flow(d, o, cy, 14, [{ op: '+', w: 36 }, item4([B4.K(62, { hatched: true }), B4.pair(0, 125), B4.pair(2, 125)], 172, (ox, gs) => { o.place(gs[1].cx, gs[1].cy-13-12, Q.Kij); o.place(gs[2].cx, gs[2].cy+13+12, Q.Kkl); }),
      { gap: 16 }, { word: 'added once for every pair of pairs', w: 240 }]); }
  return wrap(d, o);
}

/** Figure 14.18: the terms of a pair with two bachelors: the amplitude of the pair equals its non-resonant background plus the chain with one resonance. */
function figure1418() {
  const W = 740, H = 262, d = diagram(W, H, 'Top: minus i times the direct kernel followed by the hatched amplitude of the pair i j, two lines running past, equals minus i times the direct kernel followed by the hatched non-resonant amplitude. Bottom: plus minus i squared times the direct kernel, the vertex that forms the isobar, a double line and the vertex at which it decays', SKETCH);
  const o = overlay(W, H, 12), p0 = (o2 = {}) => B4.pair(0, 125, o2), up = tex => (ox, gs) => o.place(gs[1].cx, gs[1].cy-13-12, tex);
  { const cy = 60;
    flow(d, o, cy, 14, [{ op: '-i', w: 44 }, item4([B4.K(), p0({ hatched: true })], 172, up(Q.Tij)), { op: '=', w: 36 }, { op: '-i', w: 44 }, item4([B4.K(), p0({ hatched: true, kind: 'nr' })], 172, up(Q.TijN))]); }
  { const cy = 176;
    flow(d, o, cy, 14+44+218, [{ op: String.raw`+(-i)^2`, w: 84 }, item4([B4.K(), p0({ iso: true }), B4.pair(0, 227)], 274, (ox, gs) => {
      o.place(gs[1].cx, gs[1].cy-13-12, Q.Kform); o.place(gs[2].cx, gs[2].cy-13-12, Q.Kdec); o.place((gs[1].cx+gs[2].cx)/2, gs[1].cy-14, Q.G); })]); }
  return wrap(d, o);
}

/** A single blob with the mother entering and the given lines leaving: { y, name } is a particle line, { y, iso } an isobar (a double line); r, bx (the centre from the left edge) and x1 (the right end) are
 *  the radius, the centre and the end of the lines. */
function outBlob(d, ox, cy, { r, bx, x1, outs, kind = 'full', hatched = false, mother = '0' }) {
  const g = { cx: ox+bx, cy, rx: r, ry: r };
  wire(d, ox, ox+bx-r, cy); d.name(ox-6, cy+5, mother, 'p', 'end');
  for (const out of outs) {
    const y = cy+out.y, xa = edge(g, y, 1);
    if (out.iso) { isoLine(d, xa, ox+x1, y); d.name(ox+x1+6, y+5, out.iso, 'i', 'start'); } else { wire(d, xa, ox+x1, y); d.name(ox+x1+6, y+5, out.name, 'p', 'start'); }
  }
  drawBlob(d, g, { kind, hatched });
  return g;
}

/** Figure 14.19: the effective production kernels of one pair and of two pairs: the direct kernel followed by the vertices that form the isobars, drawn as a single blob with the isobars leaving it. */
function figure1419() {
  const W = 700, H = 232, d = diagram(W, H, 'Top: a blob with the mother entering and an isobar and two particles leaving, the effective production kernel, equals minus i times the direct kernel followed by the vertex that forms the isobar. Bottom: a blob with two isobars leaving equals minus i squared times the direct kernel followed by two vertices that form the isobars', SKETCH);
  const o = overlay(W, H, 12), out = (cy, outs, tex) => ({ x1: 130, right: 50, custom: ox => { outBlob(d, ox, cy, { r: 34, bx: 62, x1: 130, outs }); o.place(ox+62, cy+52, tex); } });
  { const cy = 56;
    flow(d, o, cy, 14, [out(cy, [{ y: -18, iso: '(ij)' }, { y: 9, name: 'k' }, { y: 27, name: 'l' }], Q.K0ij), { op: '=', w: 36 }, { op: '-i', w: 44 },
      item4([B4.K(), B4.pair(0, 125, { iso: true, isoName: '(ij)' })], 198, (ox, gs) => o.place(gs[1].cx, gs[1].cy-13-12, Q.Kform), { right: 50 })]); }
  { const cy = 164;
    flow(d, o, cy, 14, [out(cy, [{ y: -18, iso: '(ij)' }, { y: 18, iso: '(kl)' }], Q.K0two), { op: '=', w: 36 }, { op: String.raw`(-i)^2`, w: 66 },
      item4([B4.K(), B4.pair(0, 125, { iso: true, isoName: '(ij)' }), B4.pair(2, 125, { iso: true, isoName: '(kl)' })], 198, (ox, gs) => { o.place(gs[1].cx, gs[1].cy-13-12, Q.Kform); o.place(gs[2].cx, gs[2].cy+13+12, Q.Kformkl); }, { right: 50 })]); }
  return wrap(d, o);
}

/** Figure 14.21: the kernel of three lines as the non-resonant background plus a resonance (a bare vertex, a bare line, a bare vertex), and the amplitude of the non-resonant kernel alone. */
function figure1421() {
  const W = 700, H = 214, d = diagram(W, H, 'Top: the kernel of three lines, a solid blob, equals a blob with a coloured dash-dot outline for the non-resonant background, minus i times two blobs with a dashed outline joined by a dashed double line for the resonance of the three-body isobar. Bottom: the hatched non-resonant amplitude of the three lines equals the non-resonant kernel minus i times the non-resonant kernel followed by the non-resonant amplitude', SKETCH);
  const o = overlay(W, H, 12), c3 = (x, o2 = {}) => ({ x, r: 24, covers: [0, 1, 2], ...o2 }), u = (cy, tex) => (ox, gs) => o.place(gs[0].cx, cy+44, tex);
  { const cy = 56;
    flow(d, o, cy, 14, [item3([c3(40)], 82, u(cy, Q.K3), { in: true }), { op: '=', w: 36 }, item3([c3(40, { kind: 'nr' })], 82, u(cy, Q.K3N), { in: true }), { op: '-i', w: 44 },
      item3([c3(40, { kind: 'bare', iso: true, isoKind: 'bare' }), c3(158, { kind: 'bare' })], 200, (ox, gs) => { o.place(gs[0].cx, cy+44, Q.K3formB); o.place(gs[1].cx, cy+44, Q.K3decB); o.place((gs[0].cx+gs[1].cx)/2, cy-16, Q.G3B); }, { in: true })]); }
  { const cy = 160;
    flow(d, o, cy, 14, [item3([c3(40, { kind: 'nr', hatched: true })], 82, u(cy, Q.T3N), { in: true }), { op: '=', w: 36 }, item3([c3(40, { kind: 'nr' })], 82, u(cy, Q.K3N), { in: true }), { op: '-i', w: 44 },
      item3([c3(40, { kind: 'nr' }), c3(100, { kind: 'nr', hatched: true })], 142, (ox, gs) => { o.place(gs[0].cx, cy+44, Q.K3N); o.place(gs[1].cx, cy-24-14, Q.T3N); }, { in: true })]); }
  return wrap(d, o);
}

/** Figure 14.20: the equation of the decay of a three-body isobar, with the isobar as mother: the same sketches as figure 14.2, with a double line entering. */
const figure1420 = () => termsFigure('The equation for the decay amplitude of the three-body isobar as sketches: the hatched amplitude with a double line entering equals the bare direct kernel plus, for each of the three pair kernels and for the non-resonant kernel of the three lines, a hatched earlier part followed by that kernel, with a factor minus i', {
  first: { x: 54, r: 24, hatched: true }, last: (k, x) => ({ ...STAGES[k](x), ...(k === '123' ? { kind: 'nr' } : {}) }), labels: { 12: Q.Kij3, 13: Q.Kik3, 23: Q.Kjk3, 123: Q.K3N },
  names: N3, inLine: { isoIn: { kind: 'full', label: '(ijk)' }, mother: null }, head: { tex: Q.T3dec }, direct: { tex: Q.K3decB, kind: 'bare' } });

/** Figure 14.22: the dressed propagator of the three-body isobar: the loop is the decay amplitude of the isobar followed by the bare vertex that forms it. */
function figure1422() {
  const W = 700, H = 150, d = diagram(W, H, 'A solid double line, the dressed propagator of the three-body isobar, equals a dashed double line, the bare propagator, minus i times a dashed double line followed by a loop and a solid double line. The loop is the hatched decay amplitude of the isobar, three lines, and a dashed blob that forms the isobar again, the self-energy', SKETCH);
  const o = overlay(W, H, 12), cy = 58, c3 = (x, o2 = {}) => ({ x, r: 24, covers: [0, 1, 2], ...o2 });
  flow(d, o, cy, 14, [{ custom: ox => { isoLine(d, ox, ox+78, cy); o.place(ox+39, cy-20, Q.G3); }, x1: 78 }, { op: '=', w: 36 }, { custom: ox => { isoLine(d, ox, ox+78, cy, 'bare'); o.place(ox+39, cy-20, Q.G3B); }, x1: 78 }, { op: '-i', w: 44 },
    decayItem([c3(60, { hatched: true }), c3(60+24+64+24, { kind: 'bare', iso: true })], 60+24+64+24+24+70, (ox, gs) => {
      o.place(gs[0].cx, cy-40, Q.T3dec); o.place(gs[1].cx, cy-40, Q.K3formB); brace(d, o, gs[0].cx-24, gs[1].cx+24, cy+34, ''); o.place((gs[0].cx+gs[1].cx)/2, cy+52, String.raw`\Sigma_{(ijk)_\mathrm i}`);
    }, { mother: null, isoIn: { kind: 'bare' }, names: null })]);
  return wrap(d, o);
}

/** Figure 14.23: the dressed formation kernel of the three-body isobar (a bare kernel with the non-resonant amplitude of the three lines in front of it) and the effective production kernel of the isobar. */
function figure1423() {
  const W = 780, H = 238, d = diagram(W, H, 'Top: the dressed kernel that forms the three-body isobar, a solid blob with three lines entering and a double line leaving, equals the bare kernel, a dashed blob, minus i times the hatched non-resonant amplitude of the three lines followed by the bare kernel. Bottom: a blob with the mother entering and an isobar and one particle leaving, the effective production kernel, equals minus i times the direct kernel followed by the dressed kernel that forms the isobar', SKETCH);
  const o = overlay(W, H, 12), c3 = (x, o2 = {}) => ({ x, r: 24, covers: [0, 1, 2], ...o2 }), iso = (o2 = {}) => ({ iso: true, isoName: '(ijk)', ...o2 });
  { const cy = 56, u = tex => (ox, gs) => o.place(gs[0].cx, cy+44, tex);
    flow(d, o, cy, 14, [item3([c3(40, iso())], 104, u(Q.K3form), { in: true, right: 60 }), { op: '=', w: 36 }, item3([c3(40, iso({ kind: 'bare', isoKind: 'bare' }))], 104, u(Q.K3formB), { in: true, right: 60 }), { op: '-i', w: 44 },
      item3([c3(40, { kind: 'nr', hatched: true }), c3(138, iso({ kind: 'bare', isoKind: 'bare' }))], 202, (ox, gs) => { o.place(gs[0].cx, cy+44, Q.T3N); o.place(gs[1].cx, cy+44, Q.K3formB); }, { in: true, right: 60 })]); }
  { const cy = 162;
    flow(d, o, cy, 14, [{ x1: 130, right: 60, custom: ox => { outBlob(d, ox, cy, { r: 34, bx: 62, x1: 130, outs: [{ y: -9, iso: '(ijk)' }, { y: 27, name: 'l' }] }); o.place(ox+62, cy+52, Q.K0three); } },
      { op: '=', w: 36 }, { op: '-i', w: 44 }, item4([B4.K(), B4.triple(136, { iso: true, isoName: '(ijk)' })], 210, (ox, gs) => o.place(gs[1].cx, gs[1].cy-24-12, Q.K3form), { right: 60 })]); }
  return wrap(d, o);
}

/** Figure 14.24: the decay amplitude of the three-body isobar (a hatched blob with a double line entering): the direct decay, the decays through a pair, the non-resonant background and the rest. */
function figure1424() {
  const W = 720, H = 424, d = diagram(W, H, 'The decay amplitude of the three-body isobar, a hatched blob with a double line entering and three lines leaving, equals the bare direct kernel; plus minus i squared times the direct kernel, the vertex that forms a pair isobar, a double line and the vertex at which it decays; plus minus i times the direct kernel followed by the non-resonant amplitude of a pair; plus minus i times the direct kernel followed by the non-resonant amplitude of the three lines; and rescattering', SKETCH);
  const o = overlay(W, H, 12), x3 = (blobs, x1, after, label = '(ijk)') => decayItem(blobs, x1, after, { mother: null, isoIn: { kind: 'full', label }, names: N3 }), bare = { x: 60, r: 24, kind: 'bare', covers: [0, 1, 2] };
  { const cy = 52;
    flow(d, o, cy, 14, [x3([{ x: 60, r: 24, hatched: true, covers: [0, 1, 2] }], 120, ox => o.place(ox+60, cy+40, Q.T3dec)), { op: '=', w: 36 }, x3([bare], 120, ox => o.place(ox+60, cy+40, Q.K3decB))]); }
  { const cy = 150;
    flow(d, o, cy, 14, [{ op: String.raw`(-i)^2\sum_{(ij)k}`, w: 150 }, x3([bare, P12(113, { iso: true }), P12(199)], 246, (ox, gs) => {
      o.place(gs[1].cx, gs[1].cy-13-12, Q.Kform); o.place(gs[2].cx, gs[2].cy-13-12, Q.Kdec); o.place((gs[1].cx+gs[2].cx)/2, gs[1].cy-14, Q.G); }, '((ij)k)')]); }
  { const cy = 250;
    flow(d, o, cy, 14, [{ op: String.raw`-i\sum_{(ij)k}`, w: 130 }, x3([bare, P12(113, { hatched: true, kind: 'nr' })], 160, (ox, gs) => o.place(gs[1].cx, gs[1].cy-13-12, Q.TijN))]); }
  { const cy = 352;
    flow(d, o, cy, 14, [{ op: '-i', w: 44 }, x3([bare, { x: 118, r: 24, hatched: true, kind: 'nr', covers: [0, 1, 2] }], 178, (ox, gs) => o.place(gs[1].cx, cy-24-12, Q.T3N)), { op: '+', w: 36 }, { word: 'rescattering', w: 90 }]); }
  return wrap(d, o);
}

/** Figure 14.25: the amplitude of the decay into four particles in first approximation: the direct decay, the single resonant chains (a pair, a three-body isobar that decays directly) and the double resonant chains
 *  (two pairs, a three-body isobar that decays through a pair). The effective production kernels are drawn out as the vertices that form the isobars. */
function figure1425() {
  const W = 780, H = 626, d = diagram(W, H, 'The amplitude of the decay into four particles in first approximation as a sum of sketches: the direct kernel; the single resonant chains with a pair isobar and with a three-body isobar that decays directly; and the double resonant chains with two pair isobars and with a three-body isobar that decays through a pair isobar. The remaining terms are the non-resonant background and rescattering', SKETCH);
  const o = overlay(W, H, 12), cys = [56, 180, 306, 430, 556], up = (g, tex) => o.place(g.cx, g.cy-g.ry-12, tex);
  flow(d, o, cys[0], 14, [item4([B4.K(62, { hatched: true })], 132, ox => o.place(ox+62, cys[0]+52, Q.T04)), { op: '=', w: 36 }, item4([B4.K()], 132, ox => o.place(ox+62, cys[0]+52, Q.K04))]);
  flow(d, o, cys[1], 14, [{ op: String.raw`(-i)^2\sum_{\{i,j\}}`, w: 150 }, item4([B4.K(), B4.pair(0, 125, { iso: true }), B4.pair(0, 211)], 258, (ox, gs) => { up(gs[1], Q.Kform); up(gs[2], Q.Kdec); })]);
  flow(d, o, cys[2], 14, [{ op: String.raw`(-i)^2\sum_{l}`, w: 120 }, item4([B4.K(), B4.triple(136, { iso: true }), B4.triple(244, { kind: 'bare' })], 302, (ox, gs) => { up(gs[1], Q.K3form); up(gs[2], Q.K3decB); })]);
  flow(d, o, cys[3], 14, [{ op: String.raw`(-i)^4\sum_{\{\{i,j\},\{k,l\}\}}`, w: 230 }, item4([B4.K(), B4.pair(0, 125, { iso: true, to: 3 }), B4.pair(2, 125, { iso: true, to: 4 }), B4.pair(0, 211), B4.pair(2, 211)], 258)]);
  flow(d, o, cys[4], 14, [{ op: String.raw`(-i)^4\sum_l\sum_{\{i,j\}}`, w: 190 }, item4([B4.K(), B4.triple(136, { iso: true }), B4.triple(234, { kind: 'bare' }), B4.pair(0, 287, { iso: true }), B4.pair(0, 363)], 410)]);
  o.word(14, H-22, 'plus the non-resonant background and the rescattering', 'left');
  return wrap(d, o);
}

/** A vertex: a small dot where a line splits (figures 14.3 to 14.5). */
const dotAt = (d, x, y) => svgEl('circle', { cx: f(x), cy: f(y), r: 3.6, fill: GUIDE }, d.svg);

/** Figure 14.26: the four kinds of first decay of the mother in a decay into four particles (rows): into the four particles, into a pair isobar and two particles, into a three-body isobar and one
 *  particle (the decay of the isobar is a hatched area, a complete amplitude of its own) and into two pair isobars. An empty circle is the kernel of the first decay. */
function figure1426() {
  const W = 620, H = 470, d = diagram(W, H, 'The four kinds of first decay of the mother in a decay into four particles: into the four particles directly, into a pair isobar and two particles, into a three-body isobar and one particle, where the decay of the isobar is a hatched area, and into two pair isobars; time runs from left to right', SKETCH);
  const o = overlay(W, H), rows = [60, 175, 292, 408], cx = 120, rc = 34, end = 330, tx = 392;
  const mother = cy => { d.line({ x: 14, y: cy }, { x: cx-rc, y: cy }); d.name(50, cy-9, '0', 'p'); emptyBlob(d, { x: cx, y: cy }, rc); };
  const out = (cy, dy, nm, from) => { d.line({ x: from, y: cy+dy }, { x: end, y: cy+dy }); d.name(end+6, cy+dy+5, nm, 'p', 'start'); };
  // (a) the direct decay
  { const cy = rows[0]; mother(cy);
    [['1', -27], ['2', -9], ['3', 9], ['4', 27]].forEach(([nm, dy]) => out(cy, dy, nm, cx+half(rc, dy)));
    o.word(tx, cy-13, 'direct decay', 'left'); o.tex(tx, cy+13, String.raw`K_{0_\mathrm p\to1_\mathrm p2_\mathrm p3_\mathrm p4_\mathrm p}`); }
  // (b) a pair isobar and two particles
  { const cy = rows[1]; mother(cy);
    d.double({ x: cx+half(rc, 30), y: cy-30 }, { x: 200, y: cy-30 }); dotAt(d, 200, cy-30); d.name(168, cy-42, '(12)', 'i');
    d.line({ x: 200, y: cy-30 }, { x: end, y: cy-44 }); d.name(end+6, cy-44+5, '1', 'p', 'start');
    d.line({ x: 200, y: cy-30 }, { x: end, y: cy-16 }); d.name(end+6, cy-16+5, '2', 'p', 'start');
    out(cy, 0, '3', cx+rc); out(cy, 30, '4', cx+half(rc, 30));
    o.word(tx, cy-13, 'pair isobar and two particles', 'left'); o.tex(tx, cy+13, String.raw`K_{0_\mathrm p\to(ij)_\mathrm ik_\mathrm pl_\mathrm p}`); }
  // (c) a three-body isobar and one particle: its decay is a hatched area
  { const cy = rows[2]; mother(cy); const b = { x: 222, y: cy-18 }, rb = 20;
    d.double({ x: cx+half(rc, 18), y: cy-18 }, { x: b.x-rb, y: cy-18 }); d.name(166, cy-30, '(123)', 'i');
    d.blob(b, rb, false);
    [['1', -18], ['2', 0], ['3', 18]].forEach(([nm, dy]) => { const y = cy-18+dy; d.line({ x: b.x+half(rb, dy), y }, { x: end, y }); d.name(end+6, y+5, nm, 'p', 'start'); });
    out(cy, 30, '4', cx+half(rc, 30));
    o.word(tx, cy-13, 'three-body isobar and one particle', 'left'); o.tex(tx, cy+13, String.raw`K_{0_\mathrm p\to(ijk)_\mathrm il_\mathrm p}`); }
  // (d) two pair isobars
  { const cy = rows[3]; mother(cy);
    [[-24, '1', '2', '(12)'], [24, '3', '4', '(34)']].forEach(([dy, a, b, isobar]) => {
      d.double({ x: cx+half(rc, dy), y: cy+dy }, { x: 200, y: cy+dy }); dotAt(d, 200, cy+dy); d.name(168, cy+dy+(dy < 0 ? -12 : 20), isobar, 'i');
      d.line({ x: 200, y: cy+dy }, { x: end, y: cy+dy-12 }); d.name(end+6, cy+dy-12+5, a, 'p', 'start');
      d.line({ x: 200, y: cy+dy }, { x: end, y: cy+dy+12 }); d.name(end+6, cy+dy+12+5, b, 'p', 'start'); });
    o.word(tx, cy-13, 'two pair isobars', 'left'); o.tex(tx, cy+13, String.raw`K_{0_\mathrm p\to(ij)_\mathrm i(kl)_\mathrm i}`); }
  return h('div', { class: 'faq-canvas wide', style: 'position:relative' }, [d.svg, ...o.labels]);
}

/** Not used by card 14 since 3 December 2026 (topologies moved to the cards 21 and 22, planning in FAQ Contents/Part V/Material_Topologien_Karten_21_22.md), kept as a template for the sketches of topologies. Figure 14.27: the three topologies of a decay into three particles, one for each pair that forms the isobar, and the two shapes of the binary topologies of a decay into four particles. */
function figure1427() {
  const T_13_2 = pair(pair(leaf(1), leaf(3)), leaf(2)), T_23_1 = pair(pair(leaf(2), leaf(3)), leaf(1));
  const T_nested = pair(pair(pair(leaf(1), leaf(2)), leaf(3)), leaf(4)), T_pairs = pair(pair(leaf(1), leaf(2)), pair(leaf(3), leaf(4)));
  const item = (topology, tex, width = 300) => h('div', { class: 'faq-pair-item' }, [sketchCanvas(topology, { labels: 'names', width, labelPx: 14, room: { left: .1, right: .1, top: .15, bottom: .15 } }).root, h('div', { class: 'faq-pair-name' }, [texNode(tex)])]);
  return h('div', { class: 'faq-canvas wide' }, [
    h('div', { class: 'faq-grid faq-grid3' }, [item(T_12_3, String.raw`((12)3)`), item(T_13_2, String.raw`((13)2)`), item(T_23_1, String.raw`((23)1)`)]),
    h('div', { class: 'faq-grid' }, [item(T_nested, String.raw`(((12)3)4)`, 330), item(T_pairs, String.raw`((12)(34))`, 330)])]);
}

/** Figure 24.2: the rest-frame of a mother as a sphere of directions with a globe that is attached to its axes (the figure of the page "Greenwich convention", without its text). The decay is fixed here,
 *  a decay into three particles with the topology ((1 2) 3) and given momenta, and does not follow the selection of the Dynamic View. The button turns the axes and the globe. */
const GREENWICH_EVENT = {"mother": [5.1162559022267695, 2.3717976293061316, -0.5775426411629021, -2.8458260309913856], "final_states": {"1": [2.461023896245103, 1.343482461178048, -1.330345896819574, -1.245384014523235], "2": [1.3586146530983265, 0.7079099672055698, 0.5091912043206626, -0.5755906272325674], "3": [1.2966173528833398, 0.3204052009225138, 0.24361205133600938, -1.0248513892355833]}, "reference_topology": "((1 2) 3)", "decay_topology": "((1 2) 3)"};
function figure242() {
  const panel = buildGreenwichPanel(buildPayload(GREENWICH_EVENT));
  return h('div', { class: 'faq-greenwich' }, [panel.figure, panel.controls]);
}

/** Figure 2.1: a collision at a collider and at a fixed target. */
const figure21 = () => { const box = h('div', { class: 'faq-svg' }); box.innerHTML = EXPERIMENT_FIGURE; return box; };

/** Figure 2.2: the production vertex, the decay vertices and the tracks in a detector (a picture of the author). */
const figure22 = () => h('img', { class: 'faq-picture', src: fileUrl('img/production-decay-vertices.png'), alt: 'Sketch of an event in a detector: the primary vertex, secondary vertices and tracks that pass the detector layers',
                                  width: 1210, height: 1000, loading: 'lazy' });

/** Figure 2.3: a schematic Dalitz plot. */
const figure23 = () => h('div', { class: 'faq-svg' }, [buildDalitzPlot()]);

export const FIGURES = { 'F2.1': figure21, 'F2.2': figure22, 'F2.3': figure23, 'F3.1': figure31, 'F3.2': figure32, 'F3.3': figure33, 'F3.4': figure34, 'F3.5': figure35, 'F4.1': figure41, 'F4.2': figure42, 'F5.1': figure51, 'F5.2': figure52, 'F6.1': figure61, 'F7.1': figure71, 'F9.1': figure91, 'F9.2': figure92, 'F11.1': figure111, 'F12.1': figure121, 'F13.1': figure131, 'F13.2': figure132, 'F14.1': figure141, 'F14.2': figure142, 'F14.3': figure143, 'F14.4': figure144, 'F14.5': figure145, 'F14.6': figure146, 'F14.7': figure147, 'F14.8': figure148, 'F14.9': figure149, 'F14.10': figure1410, 'F14.11': figure1411, 'F14.12': figure1412, 'F14.13': figure1413, 'F14.14': figure1414, 'F14.15': figure1415, 'F14.16': figure1416, 'F14.17': figure1417, 'F14.18': figure1418, 'F14.19': figure1419, 'F14.20': figure1420, 'F14.21': figure1421, 'F14.22': figure1422, 'F14.23': figure1423, 'F14.24': figure1424, 'F14.25': figure1425, 'F14.26': figure1426, 'F14.27': figure1427, 'F24.1': figure241, 'F24.2': figure242 };
