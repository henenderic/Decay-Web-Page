// FAQ page 3: Reading a Feynman Sketch
// Written by llm/faq_map/build_faq_pages.py from the draft in FAQ Contents/; do not edit by hand.
export default [
 {
  "type": "p",
  "text": "A Feynman-sketch is a picture illustrating a decay chain borrowing the look of Feynman diagrams. However, they are to be understood as sketches rather then a mathematical expression in the sense of Feynman-diagrams: the lines are hadrons, not quarks and gluons, each dot and each hatched area stands for everything that happens inside it and unlike Feynman diagrams the sketches are not used to build an expression from the QCD Lagrangian. Time runs from left to right. A **single line** is a particle, such as $1_\\mathrm p$. A **double line** is an intermediate state, such as $(12)_\\mathrm i$, which decays further and carries a propagator. A dot is a **vertex**, such as $((12)3)_\\mathrm v$, where one particle decays into two. A **hatched area** is an interaction that is not specified any further."
 },
 {
  "type": "p",
  "text": "Every vertex stands for a **kernel** $K$, every double line for a propagator $G$ and every **bachelor**, a particle that takes no part in a step, for the identity $\\one$. A kernel is the effective description of one decay and not the vertex of a fundamental interaction: it is the irreducible part of a step, the part that cannot be split into two consecutive steps (see the cuts below). The factors are multiplied as operators. The first decay stands on the right. Why consecutive decays can be multiplied in this way follows from scattering theory and is explained in [[13]] and [[14]]."
 },
 {
  "type": "h",
  "level": 3,
  "text": "The Elements of a Sketch"
 },
 {
  "type": "p",
  "text": "A sketch shows one process or chain of a decay $0_\\mathrm p\\to 1_\\mathrm p + \\dots + n_\\mathrm p$, read from left to right. It is built from the elements in the table below. [[Figure 3.1]] shows them in the decay of a particle $0_\\mathrm p$ into three particles $1_\\mathrm p$, $2_\\mathrm p$ and $3_\\mathrm p$."
 },
 {
  "type": "fig",
  "id": "F3.1",
  "number": "3.1",
  "caption": "The elements of a sketch, in the decay of $0_\\mathrm p$ into $1_\\mathrm p$, $2_\\mathrm p$ and $3_\\mathrm p$ through the intermediate state $(12)_\\mathrm i$: single lines are particles, the double line is the intermediate state, and each of the two dots is a vertex, $((12)3)_\\mathrm v$ and $(12)_\\mathrm v$."
 },
 {
  "type": "table",
  "head": [
   "Element",
   "Meaning",
   "Mathematical object"
  ],
  "rows": [
   [
    "Single line",
    "A particle, for example $1_\\mathrm p$. It is treated as stable: its decay products are not part of the sketch.",
    "A one-particle state with a momentum and a helicity, $\\vert\\vec p_1;\\lambda_1\\rangle$"
   ],
   [
    "Double line",
    "An intermediate state, for example $(12)_\\mathrm i$. It is produced in one decay and decays itself.",
    "A propagator, $G_{(12)_\\mathrm i}$, which carries the lineshape of the resonance ([[16]])"
   ],
   [
    "Filled dot",
    "A vertex, for example $(12)_\\mathrm v$: one line enters, the decay products leave.",
    "A kernel, $K_{(12)_\\mathrm i\\to1_\\mathrm p2_\\mathrm p}$"
   ],
   [
    "Hatched area / \"Blob\"",
    "An interaction that is not specified any further.",
    "An operator that is not written out, a part of the $T$-matrix ([[12]])"
   ],
   [
    "Line that passes a vertex",
    "A bachelor: a particle that takes no part in this step.",
    "The identity operator, $\\one$"
   ]
  ]
 },
 {
  "type": "h",
  "level": 3,
  "text": "Names: Particles, Intermediate States, Vertices"
 },
 {
  "type": "p",
  "text": "In the general formulation of a scattering or decay that is used throughout this site, every name is built from the numbers of the final-state particles, plus a small upright letter stating the type of an object."
 },
 {
  "type": "table",
  "head": [
   "Subscript",
   "Object",
   "Examples"
  ],
  "rows": [
   [
    "$\\mathrm p$",
    "A particle",
    "$0_\\mathrm p$, $1_\\mathrm p$, $2_\\mathrm p$"
   ],
   [
    "$\\mathrm i$",
    "An intermediate state / resonance, named after what it decays into",
    "$(12)_\\mathrm i$, $((12)3)_\\mathrm i$"
   ],
   [
    "$\\mathrm v$",
    "A vertex, named after everything that comes out of it",
    "$(12)_\\mathrm v$, $((12)3)_\\mathrm v$, $(123)_\\mathrm v$"
   ]
  ]
 },
 {
  "type": "p",
  "text": "The order inside a bracket matters: the first entry always gives the **reference particle** and is drawn on the upper line, the second one is always the **spectator** and drawn on the lower line ([[21]])."
 },
 {
  "type": "p",
  "text": "In the sketch of [[Figure 3.1]] the mother $0_\\mathrm p$ decays at the vertex $((12)3)_\\mathrm v$ into the intermediate state $(12)_\\mathrm i$ and the particle $3_\\mathrm p$. The intermediate state decays at the vertex $(12)_\\mathrm v$ into $1_\\mathrm p$ and $2_\\mathrm p$. A decay of $0_\\mathrm p$ into three particles without an intermediate state has a single vertex, $(123)_\\mathrm v$."
 },
 {
  "type": "p",
  "text": "The subscripts belong to names only. Momenta and helicities carry the bare number: the four-momentum of $1_\\mathrm p$ is $p_1^\\mu$ and its helicity is $\\lambda_1$."
 },
 {
  "type": "h",
  "level": 3,
  "text": "From Sketch to Expression"
 },
 {
  "type": "p",
  "text": "A sketch is read vertex by vertex, from left to right. Every element gives one factor."
 },
 {
  "type": "h",
  "level": 4,
  "text": "One Decay"
 },
 {
  "type": "p",
  "text": "A decay of $0_\\mathrm p$ into $1_\\mathrm p$ and $2_\\mathrm p$ is a single vertex, $(12)_\\mathrm v$. It gives one **operator**, the kernel $K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}$, that turns the state of one particle into the state of two particles. Its matrix element between these states is the **decay amplitude** of the vertex ([[20]])."
 },
 {
  "type": "h",
  "level": 4,
  "text": "A Chain of Decays"
 },
 {
  "type": "p",
  "text": "In the decay of [[Figure 3.1]] the mother first decays at $((12)3)_\\mathrm v$, then the intermediate state with the resonance of particles $1_\\mathrm p$ and $2_\\mathrm p$ propagates and then it decays at the vertex $(12)_\\mathrm v$. The expression gets one factor for each of these steps:"
 },
 {
  "type": "eq",
  "tex": "T_{(12)_\\mathrm i3_\\mathrm p}=-i\\,\\big(K_{(12)_\\mathrm i\\to1_\\mathrm p2_\\mathrm p}\\otimes\\one_{3_\\mathrm p}\\big)\\big(G_{(12)_\\mathrm i}\\otimes\\one_{3_\\mathrm p}\\big)\\,K_{0_\\mathrm p\\to(12)_\\mathrm i3_\\mathrm p}\\tag{3.1}"
 },
 {
  "type": "p",
  "text": "The constant factor $-i$ is the convention of the Bethe–Salpeter equation ([[13]]). It belongs to the chain as a whole and not to one element of the sketch. Like every product of operators, the product is read from right to left: the operator on the right acts first. The symbol $\\otimes$ is the **dyadic-product** of two operators acting in different vector- or state-spaces. The next section explains the identity $\\one$. [[Figure 3.2]] shows which factor belongs to which element of the sketch."
 },
 {
  "type": "fig",
  "id": "F3.2",
  "number": "3.2",
  "caption": "The sketch of [[Figure 3.1]] with the factor of Eq. (3.1) that belongs to each element. The constant factor $-i$ belongs to the whole chain. Read the expression from right to left."
 },
 {
  "type": "h",
  "level": 4,
  "text": "The Sum of Chains"
 },
 {
  "type": "p",
  "text": "Different intermediate states give different sketches and each sketch has its own expression. A decay into three particles has the direct decay (with the single vertex $(123)_\\mathrm v$) and three kinds of decays through a resonance, one for each pair of particles. Every chain is written as in Eq. (3.1), with its factor $-i$:"
 },
 {
  "type": "eq",
  "tex": "\\begin{aligned}\nT_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\approx{}&K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\\\\n&-i\\sum_\\alpha\\big(K^{\\alpha}_{(12)_\\mathrm i\\to1_\\mathrm p2_\\mathrm p}\\otimes\\one_{3_\\mathrm p}\\big)\\big(G^{\\alpha}_{(12)_\\mathrm i}\\otimes\\one_{3_\\mathrm p}\\big)K^{\\alpha}_{0_\\mathrm p\\to(12)_\\mathrm i3_\\mathrm p}\\\\\n&-i\\sum_\\beta\\big(K^{\\beta}_{(13)_\\mathrm i\\to1_\\mathrm p3_\\mathrm p}\\otimes\\one_{2_\\mathrm p}\\big)\\big(G^{\\beta}_{(13)_\\mathrm i}\\otimes\\one_{2_\\mathrm p}\\big)K^{\\beta}_{0_\\mathrm p\\to(13)_\\mathrm i2_\\mathrm p}\\\\\n&-i\\sum_\\gamma\\big(K^{\\gamma}_{(23)_\\mathrm i\\to2_\\mathrm p3_\\mathrm p}\\otimes\\one_{1_\\mathrm p}\\big)\\big(G^{\\gamma}_{(23)_\\mathrm i}\\otimes\\one_{1_\\mathrm p}\\big)K^{\\gamma}_{0_\\mathrm p\\to(23)_\\mathrm i1_\\mathrm p}\n\\end{aligned}\\tag{3.2}"
 },
 {
  "type": "p",
  "text": "The Greek letters $\\alpha$, $\\beta$ and $\\gamma$ count the possible resonances of the intermediate states $(12)_\\mathrm i$, $(13)_\\mathrm i$ and $(23)_\\mathrm i$. This is the simplest approximation: decays with rescattering of the final-state particles and a non-resonant part would add further terms that are not written here ([[14]]), and the amplitude of the decay is the amplitude $T_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}$ of that card. The amplitude of a single chain is built from these factors in [[21]] and [[23]] shows how all chains together form the full amplitude."
 },
 {
  "type": "h",
  "level": 3,
  "text": "Bachelors and the Unit Operator"
 },
 {
  "type": "p",
  "text": "In Eq. (3.1) the particle $3_\\mathrm p$ appears twice, with the identity $\\one_{3_\\mathrm p}$. While the intermediate state propagates and decays, $3_\\mathrm p$ is a bachelor: it simply flies on, and in the sketch its line passes the vertex $(12)_\\mathrm v$ without touching it."
 },
 {
  "type": "p",
  "text": "A kernel such as $K_{(12)_\\mathrm i\\to1_\\mathrm p2_\\mathrm p}$ is defined for the particles that take part in the decay only. To let it act on the state of all three particles, it is combined with the identity on the others, $K_{(12)_\\mathrm i\\to1_\\mathrm p2_\\mathrm p}\\otimes\\one_{3_\\mathrm p}$. The **identity** means no interaction: the particle keeps its momentum and its helicity."
 },
 {
  "type": "p",
  "text": "Do not confuse a bachelor with the spectator of a vertex. The spectator is the second product of a decay on the lower line and takes part in the decay ([[21]]). Mikhasenko et al. [[Ref 1]] use the word bachelor for the third particle next to an isobar, which other works call a spectator. Here the spectator is always the second product of a decay."
 },
 {
  "type": "h",
  "level": 3,
  "text": "Reading the Topology from a Sketch"
 },
 {
  "type": "p",
  "text": "The sketch of a cascade is an **ordered binary tree**: every vertex has one line entering and two leaving. The upper line is the reference, the lower line the spectator. The brackets in the names write the same tree in one line. In the topology $((12)3)$ the mother splits into $(12)_\\mathrm i$ on the upper line and $3_\\mathrm p$ on the lower line. In turn, $(12)_\\mathrm i$ splits into $1_\\mathrm p$ and $2_\\mathrm p$. The spectator can decay as well: in $(1(23))$ the mother splits into $1_\\mathrm p$ on the upper line and $(23)_\\mathrm i$ on the lower line, which is a double line. [[Figure 3.3]] shows both topologies."
 },
 {
  "type": "fig",
  "id": "F3.3",
  "number": "3.3",
  "caption": "Two topologies of a decay into three particles. In the first one the intermediate state is on the upper line, in the second one on the lower line."
 },
 {
  "type": "p",
  "text": "Such a tree is called the **topology** of the decay. The same final state can be reached through different topologies. Each topology is one sketch with one expression. Changing the order of the two entries in a bracket is not just a different drawing: it changes the conventions of the amplitude, because it changes which particle is the reference and which is the spectator. Which topologies exist and how many there are is explained in [[21]]."
 },
 {
  "type": "h",
  "level": 3,
  "text": "Production and Decay in One Sketch"
 },
 {
  "type": "p",
  "text": "A sketch can also show where the decaying particle comes from. In [[Figure 3.4]] two particles $A_\\mathrm p$ and $B_\\mathrm p$ enter from the left and interact in a hatched area, an interaction that is not specified any further. They produce the mother $0_\\mathrm p$ and a further particle $X_\\mathrm p$. The line of $X_\\mathrm p$ runs on to the right, because $X_\\mathrm p$ takes no part in the decay of $0_\\mathrm p$. The decay then follows as in [[Figure 3.1]]."
 },
 {
  "type": "fig",
  "id": "F3.4",
  "number": "3.4",
  "caption": "A scattering process with a decay attached: the particles $A_\\mathrm p$ and $B_\\mathrm p$ produce $0_\\mathrm p$ and $X_\\mathrm p$. Then $0_\\mathrm p$ decays through $(12)_\\mathrm i$ into $1_\\mathrm p$, $2_\\mathrm p$ and $3_\\mathrm p$."
 },
 {
  "type": "p",
  "text": "The mother is treated as a particle, not as a virtual state, so its decay can be considered separately from the production. The following questions concentrate on the decay. How a collision becomes a decay event is the subject of [[2]] and how the production enters the amplitude is explained in [[24]]."
 },
 {
  "type": "h",
  "level": 3,
  "text": "Cuts Through Lines"
 },
 {
  "type": "p",
  "text": "A sketch can also be cut. A **cut** is a line drawn through the sketch from top to bottom. It separates an earlier part on its left from a later part on its right and crosses every line that connects the two parts. Which lines a cut crosses tells what the earlier part has produced and how the later part goes on ([[Figure 3.5]])."
 },
 {
  "type": "p",
  "text": "A cut through **one line**, for example through the double line $(12)_\\mathrm i$, crosses a single intermediate state. In the expression this is a pole of the amplitude: the resonance, or the mother itself, is separated from the rest. A cut through **two lines** crosses a pair of particles that interact once more. Such cuts are the iteration of the Bethe–Salpeter equation: the same kind of step repeats, once for each cut. A cut through **three lines** crosses all three final-state particles of a decay into three and belongs to a contribution in which all three act together. Why a cut through two lines is an iteration of the Bethe–Salpeter equation is explained in [[13]]. How a decay is sorted by the kinds of cuts is explained in [[14]]."
 },
 {
  "type": "p",
  "text": "A diagram that can be cut through two or three lines in this way is called **reducible**: it falls apart into an earlier and a later step, which follow each other. A diagram without such a cut is **irreducible**. A cut through a single line, such as the line of a resonance, does not count here. The kernel $K$ of a step is the sum of its irreducible diagrams, so it cannot be split into two consecutive steps, while every reducible diagram is built from kernels. Card [[13]] shows how."
 },
 {
  "type": "fig",
  "id": "F3.5",
  "number": "3.5",
  "caption": "Three cuts, drawn as dashed lines. Left: a cut through one line, the double line $(12)_\\mathrm i$ of a decay into three particles; the line of $3_\\mathrm p$ is not cut, because it does not connect the two parts. Middle: a cut through the two lines that lead from an earlier part, a hatched area, to a later part, an empty blob. Right: a cut through three lines of a decay into three particles."
 },
 {
  "type": "h",
  "level": 3,
  "text": "Related Questions"
 },
 {
  "type": "related",
  "items": [
   {
    "n": 2,
    "text": "Where the process in a sketch comes from."
   },
   {
    "n": 13,
    "text": "The equation behind the sketches and its step to the Bethe–Salpeter equation, with the cut through two lines."
   },
   {
    "n": 14,
    "text": "The terms of the equation drawn as sketches for three and four particles, from the kernels to the chains with resonances."
   },
   {
    "n": 19,
    "text": "How a chain is projected out of the Bethe–Salpeter equation."
   },
   {
    "n": 20,
    "text": "The kernel of a single vertex, written out."
   },
   {
    "n": 21,
    "text": "* The product of Eq. (3.1), written out with its frames and angles."
   },
   {
    "n": 23,
    "text": "The sum of Eq. (3.2), written out."
   },
   {
    "n": 24,
    "text": "The production of the mother, the left part of [[Figure 3.4]]."
   }
  ]
 },
 {
  "type": "h",
  "level": 3,
  "text": "Sources"
 },
 {
  "type": "p",
  "text": "The scattering theory behind the sketches is explained, with its sources, in [[12]], [[13]] and [[14]]."
 },
 {
  "type": "ol",
  "items": [
   "M. Mikhasenko, Y. Wunderlich, A. Jackura, V. Mathieu, A. Pilloni, B. Ketzer and A. P. Szczepaniak, \"Three-body scattering: Ladders and resonances\", arXiv:1904.11894 [hep-ph] (2019)."
  ],
  "refs": true
 }
];
