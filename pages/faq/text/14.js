// FAQ page 14: Decay Chains, Rescattering and Non-Resonant Background
// Written by llm/faq_map/build_faq_pages.py from the draft in FAQ Contents/; do not edit by hand.
export default [
 {
  "type": "p",
  "text": "The decay of some particle $0_\\mathrm p$ into $n$ different particles obeys the Bethe–Salpeter equation of card [[13]], which builds the amplitude perturbatively: inserted into itself, it gives a perturbative series in which every term contains an increasing number of kernels. The card sorts the terms with graphical arguments and introduces the resonances by redefining the kernels in pair-interaction channels. The amplitude then separates into the non-resonant background, the resonant chains and the **rescattering**, in which different groups of lines interact one after another. Only the resonant chains are followed further on this page. The rescattering stays a part of the amplitude and is not taken up here. All of this is worked out for the example of three decay products and extended to arbitrary systems."
 },
 {
  "type": "h",
  "level": 3,
  "text": "The Irreducible Kernels in a Decay Description"
 },
 {
  "type": "p",
  "text": "The goal of this card is to show, how from simple arguments and without prior knowledge of field theoretic descriptions of particle interactions a decay amplitude can be built. Generally speaking, a particle, the mother $0_\\mathrm p$, decays into $n$ other particles. For such processes we are going to use the Bethe-Salpeter equation as a starting point to derive all constituents to the decay amplitude. As an example, we take the decay $0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p$ of earlier cards, see for example card [[3]]. The graphic representation of this process has one line entering the diagram and three lines leaving it again. The interaction itself is represented by a hatched blob for the $T$-matrix. An empty blob on the other hand denotes irreducible kernels of an interaction and a line between two of such blobs represents the propagation of particles. As with the other cards, in the sketches in this card, time runs from left to right, contrary to the notation of equations, in which it runs from right to left."
 },
 {
  "type": "p",
  "text": "Before working with the Bethe-Salpeter equation, we \"build\" all irreducible kernels that will necessarily appear in this decay from simple arguments as in card [[13]]. Apart from initial and final states as well as their irreducibility, we do not demand to know anything about these. Each of these will be assigned to a sketch ([[Figure 14.1]]) as well for a pedagogical graphical representation. The simple rules we find are the following:"
 },
 {
  "type": "ol",
  "items": [
   "All lines refer to stable particles in the final state. Resonances are not lines yet, they enter later in redefinition of the kernels.",
   "The particles are distinguishable, so that every group of lines counts as one kernel. Identical particles are not yet covered (card [[27]]).",
   "The direct decay $0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p\\dots n_\\mathrm p$ is always one of the kernels, and the only one that starts at the mother.",
   "A kernel does not necessarily act on all particle lines; some run past it, while only a group of particles interacts irreducibly. A line that runs past is a bachelor (card [[3]]). The kernel acts on it as the identity, so the bachelor has no influence on the interaction of the others and is carried through unchanged.",
   "It follows that the theory has, besides the direct decay, one kernel for every group of $m$ lines with $2\\le m\\le n$, and the other $n-m$ lines are bachelors. A group of $m$ lines can be chosen in $\\binom nm$ ways. There is one kernel $n\\to n$ for all lines, there are $\\binom nm$ kernels $m\\to m$ for every $m$ with $2<m<n$, and there are $\\binom n2=n(n-1)/2$ kernels $2\\to2$, one for every pair, each with $n-2$ bachelors. Together with the direct decay these are $1+\\sum_{m=2}^{n}\\binom nm=2^n-n$ kernels: five for three particles, twelve for four, ... .",
   "Interactions of a line with itself are left out. These are corrections by interactions that start and end on the same line also called dressing or self-energy of that particle. The mother and the final-state particles are outer lines, free particles of definite mass, \"measured\" far away from the interaction (only the final states are really measured). Their dressing only fixes the physical mass and a normalisation factor of the line. The LSZ reduction therefore cuts it off the diagram [[Ref 1]]. This excludes, among others, the kernel $K_{1_\\mathrm p2_\\mathrm p\\dots n_\\mathrm p\\to0_\\mathrm p}$, the mirror image of the direct decay, which would turn the lines back into the mother. The dressing of the mother is taken up again for the production process in card [[24]], where the line of the mother connects the production to the decay and is no longer an outer line."
  ]
 },
 {
  "type": "p",
  "text": "Applied to the decay into three particles, the rules leave three kinds of irreducible interactions:"
 },
 {
  "type": "ul",
  "items": [
   "The mother enters and all three outgoing lines leave. The diagram cannot be cut through two or three lines on its way from the mother to the outgoing lines. It is a term of the **direct decay**, a decay of the mother into the three particles in a single step without an intermediate state, whose kernel is $K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}$.",
   "The kernel connects all three lines. It is $K_{1_\\mathrm p2_\\mathrm p3_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}$, the interaction of the three particles and cannot be reduced by a cut through its three lines.",
   "The kernel connects only two particle lines while a third line runs past it. These are the kernels of the three pairs, $K^{(3_\\mathrm p)}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}$ for the pair $1_\\mathrm p2_\\mathrm p$ and in the same way $K^{(2_\\mathrm p)}_{1_\\mathrm p3_\\mathrm p\\to1_\\mathrm p3_\\mathrm p}$ and $K^{(1_\\mathrm p)}_{2_\\mathrm p3_\\mathrm p\\to2_\\mathrm p3_\\mathrm p}$. The bachelor stands in the superscript. These kernels cannot be cut through the two lines of the pair."
  ]
 },
 {
  "type": "fig",
  "id": "F14.1",
  "number": "14.1",
  "caption": "Top: the amplitude of the decay, a hatched blob with the mother entering and three lines leaving, and the kernel of the direct decay, an empty blob. Middle: the kernel of all three lines, and the kernel that would return the three lines to the mother, crossed out because it only corrects the line of the mother, an outer line of the decay. Bottom: the kernels of the three pairs, the third particle running through. Its line fades where it meets the blob of the pair $1_\\mathrm p3_\\mathrm p$, because it passes behind it."
 },
 {
  "type": "p",
  "text": "We now insert these kernels into the Bethe–Salpeter equation, its amplitude is the **full decay amplitude** $T_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}$, the sum of all diagrams that end in three stable particles"
 },
 {
  "type": "eq",
  "tex": "\\begin{aligned}T_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}=\\;&K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\\\&-i\\Big(K^{(3_\\mathrm p)}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}+K^{(2_\\mathrm p)}_{1_\\mathrm p3_\\mathrm p\\to1_\\mathrm p3_\\mathrm p}+K^{(1_\\mathrm p)}_{2_\\mathrm p3_\\mathrm p\\to2_\\mathrm p3_\\mathrm p}+K_{1_\\mathrm p2_\\mathrm p3_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\Big)G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\,T_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\end{aligned}\\tag{14.1}"
 },
 {
  "type": "p",
  "text": "where $G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p}=G_{1_\\mathrm p}G_{2_\\mathrm p}G_{3_\\mathrm p}$ stands for the propagators of all three lines."
 },
 {
  "type": "fig",
  "id": "F14.2",
  "number": "14.2",
  "caption": "Equation (14.1) as sketches: the amplitude, a hatched blob, equals the kernel of the direct decay plus, for each of the four kernels, an earlier part, a hatched blob, followed by this kernel. The two lines between the hatched blob and a kernel are the propagator, and every term with a kernel carries a factor $-i$."
 },
 {
  "type": "h",
  "level": 3,
  "text": "Bachelor Treatment in Interactions of Subgroups"
 },
 {
  "type": "p",
  "text": "The ruleset not only allowed kernels with $n$ incoming and outgoing particle lines, but also kernels that act only on a group of them and leave $n-m$ bachelors that take no part in this interaction. The Bethe–Salpeter equation, however, places the propagators of all lines between a kernel and the part of the diagram in front of it, $G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p}=G_{1_\\mathrm p}G_{2_\\mathrm p}G_{3_\\mathrm p}$ for three lines in Eq. (14.1) or $G_{1_\\mathrm p2_\\mathrm p\\dots n_\\mathrm p}=G_{1_\\mathrm p}G_{2_\\mathrm p}\\dots G_{n_\\mathrm p}$ in general, and so it would propagate the bachelor as well. The sketches show that this is wrong in two cases:"
 },
 {
  "type": "ul",
  "items": [
   "If the kernel of the pair $1_\\mathrm p2_\\mathrm p$ stands last, the bachelor $3_\\mathrm p$ is already an outgoing line behind it, only the pair interacts one last time. An outgoing line carries no propagator, but a cut in front of the kernel would still give $G_{3_\\mathrm p}$.",
   "If further kernels follow, a propagator would stand on both sides of the kernel. In the sketch the bachelor is a single line that passes the kernel, and a single line also must carry only a single propagator."
  ]
 },
 {
  "type": "p",
  "text": "The bachelor therefore has to be taken out of the cut, and this is done with its inverse propagator. The kernel of the pair of lines $1_\\mathrm p$ and $2_\\mathrm p$ gets multiplied for example with $G_{3_\\mathrm p}^{-1}$ on the line $3_\\mathrm p$"
 },
 {
  "type": "eq",
  "tex": "K^{(3_\\mathrm p)}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}=K_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}\\otimes G_{3_\\mathrm p}^{-1}\\tag{14.2}"
 },
 {
  "type": "p",
  "text": "so that in the product with the full three-particle propagator the factor cancels what is too much."
 },
 {
  "type": "eq",
  "tex": "G_{3_\\mathrm p}^{-1}\\,G_{3_\\mathrm p}=\\one\\qquad\\qquad G_{3_\\mathrm p}\\,G_{3_\\mathrm p}^{-1}\\,G_{3_\\mathrm p}=G_{3_\\mathrm p}\\tag{14.3}"
 },
 {
  "type": "p",
  "text": "In the four-momentum basis of card [[13]], the product of kernel, propagators and the amplitude is written as"
 },
 {
  "type": "eq",
  "tex": "\\begin{aligned}&\\big(K^{(3_\\mathrm p)}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}\\,G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\,T_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\big)_{\\sigma_1'\\sigma_2'\\sigma_3';\\sigma_0}(p_1^{\\prime\\mu},p_2^{\\prime\\mu},p_3^{\\prime\\mu};p_0^\\mu)\\\\&\\quad=\\sum_{\\rho_1\\rho_2\\tau_1\\tau_2}\\int\\frac{\\mathrm d^4q}{(2\\pi)^4}\\,\\big(K_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}\\big)_{\\sigma_1'\\sigma_2';\\rho_1\\rho_2}(p_1^{\\prime\\mu},p_2^{\\prime\\mu};q^\\mu,p_1^{\\prime\\mu}+p_2^{\\prime\\mu}-q^\\mu)\\\\&\\qquad\\times\\big(G_{1_\\mathrm p}\\big)_{\\rho_1;\\tau_1}(q^\\mu)\\,\\big(G_{2_\\mathrm p}\\big)_{\\rho_2;\\tau_2}(p_1^{\\prime\\mu}+p_2^{\\prime\\mu}-q^\\mu)\\\\&\\qquad\\times\\big(T_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\big)_{\\tau_1\\tau_2\\sigma_3';\\sigma_0}(q^\\mu,p_1^{\\prime\\mu}+p_2^{\\prime\\mu}-q^\\mu,p_3^{\\prime\\mu};p_0^\\mu)\\end{aligned}\\tag{14.4}"
 },
 {
  "type": "p",
  "text": "with $\\big(K_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}\\big)_{\\sigma_1'\\sigma_2';\\sigma_1\\sigma_2}(p_1^{\\prime\\mu},p_2^{\\prime\\mu};p_1^{\\mu},p_2^{\\mu})$ the two-particle interaction kernel."
 },
 {
  "type": "h",
  "level": 3,
  "text": "(Resonant) Two-Particle Channels and Rescattering Terms"
 },
 {
  "type": "p",
  "text": "Equation (14.1) can be inserted into itself, like the Born series of card [[13]] giving an iterative equation of the form"
 },
 {
  "type": "eq",
  "tex": "T_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}=\\sum_{m\\ge0}(-i)^m\\Big[\\Big(K^{(3_\\mathrm p)}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}+K^{(2_\\mathrm p)}_{1_\\mathrm p3_\\mathrm p\\to1_\\mathrm p3_\\mathrm p}+K^{(1_\\mathrm p)}_{2_\\mathrm p3_\\mathrm p\\to2_\\mathrm p3_\\mathrm p}+K_{1_\\mathrm p2_\\mathrm p3_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\Big)G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\Big]^m\\,K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\tag{14.5}"
 },
 {
  "type": "p",
  "text": "The kernel of the direct decay always stands on the right, because it is the only kernel that has the mother as its initial state and thus is the only possible first interaction out of our irreducible kernels. The terms are then ordered by the number of kernels in it. The first and second order terms we construct are the direct decay and the direct decay followed by one of the four kernels, see ([[Figure 14.3]])."
 },
 {
  "type": "fig",
  "id": "F14.3",
  "number": "14.3",
  "caption": "The first orders of Eq. (14.5) as sketches: the amplitude, a hatched blob, equals the kernel of the direct decay plus the kernel of the direct decay followed by one kernel, each with a factor $-i$. The kernel of the pair $1_\\mathrm p3_\\mathrm p$ is an ellipse, because the line of the particle 2 passes behind it. The dots stand for the terms of higher order."
 },
 {
  "type": "p",
  "text": "We now make a graphical distinction in the infinite series of Eq. (14.5): we separate the terms in which interactions only take place within the same channel, that is, in which only the same group of lines interacts, once or repeatedly. For the pair $1_\\mathrm p2_\\mathrm p$ these are the kernel of the direct decay followed by a row of $m\\ge1$ kernels of this pair, with the particle $3_\\mathrm p$ running through ([[Figure 14.4]], top). These specific part of the decay we identify as a two-particle interation Bethe-Salpeter equation"
 },
 {
  "type": "eq",
  "tex": "T_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}=K_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}-i\\,K_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}\\,G_{1_\\mathrm p2_\\mathrm p}\\,T_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}\\tag{14.6}"
 },
 {
  "type": "p",
  "text": "Similar equations hold for the other two-particle channels in this decay $1_\\mathrm p3_\\mathrm p$ and $2_\\mathrm p3_\\mathrm p$ and the three-particle channel $1_\\mathrm p2_\\mathrm p3_\\mathrm p$. All other diagrams, in which different groups of lines interact one after another, such as the one at the bottom of the figure, are called rescattering diagrams."
 },
 {
  "type": "p",
  "text": "When extended to multi-particle decays, this means that the Bethe-Salpeter equation is sorted into \"type-pure\" summands for each possible interaction channel of that specific theory. More on that in the section on four-particle decays."
 },
 {
  "type": "fig",
  "id": "F14.4",
  "number": "14.4",
  "caption": "Top: the sum of all diagrams in which only the pair $1_\\mathrm p2_\\mathrm p$ interacts, the kernel of the direct decay followed by $m$ kernels of this pair, the particle 3 running through. Bottom: one diagram with rescattering: the pair $1_\\mathrm p2_\\mathrm p$ interacts, then the particles 2 and 3, then the pair $1_\\mathrm p2_\\mathrm p$ again, and so on."
 },
 {
  "type": "p",
  "text": "In our three-particle example this reduces the sum $\\sum_{m\\ge1}(-i)^m\\big((K_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}G_{1_\\mathrm p2_\\mathrm p})^m\\otimes\\one_{3_\\mathrm p}\\big)K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}$ to $-i\\,T^{(3_\\mathrm p)}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p}K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}$ ([[Figure 14.5]], bottom), where $T^{(3_\\mathrm p)}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}=T_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}\\otimes G_{3_\\mathrm p}^{-1}$ is the amplitude of the channel pair and the bachelor taken out. The same holds for the other pairs and the three-particle interaction."
 },
 {
  "type": "fig",
  "id": "F14.5",
  "number": "14.5",
  "caption": "Top: the amplitude of a pair, a hatched blob on two lines, equals one kernel, minus $i$ times two kernels one after another, plus $(-i)^2$ times three kernels, and so on. Middle: the same amplitude equals the kernel minus $i$ times the kernel followed by the amplitude (Eq. 14.6). The two lines between two blobs are the propagator of the pair, a loop. Bottom: the sum of Figure 14.4, top, equals $-i$ times the kernel of the direct decay followed by the amplitude of the pair."
 },
 {
  "type": "p",
  "text": "The amplitude of the decay is then"
 },
 {
  "type": "eq",
  "tex": "\\begin{aligned}T_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}=\\;&K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}-i\\sum_{(ij)k}T^{(k_\\mathrm p)}_{i_\\mathrm pj_\\mathrm p\\to i_\\mathrm pj_\\mathrm p}\\,G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\,K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\\\&-i\\,T_{1_\\mathrm p2_\\mathrm p3_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\,G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\,K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\\\&+\\text{rescattering}\\end{aligned}\\tag{14.7}"
 },
 {
  "type": "p",
  "text": "where $(ij)k$ runs through the three combinations $(12)3$, $(13)2$ and $(23)1$ ([[Figure 14.6]]). The ominous rescattering is what remains of Eq. (14.5): every product in which different groups of lines interact one after another. We label the four groups $1_\\mathrm p2_\\mathrm p$, $1_\\mathrm p3_\\mathrm p$, $2_\\mathrm p3_\\mathrm p$ and $1_\\mathrm p2_\\mathrm p3_\\mathrm p$ by $x$ and write $T_x$ for their amplitudes, $T^{(k_\\mathrm p)}_{i_\\mathrm pj_\\mathrm p\\to i_\\mathrm pj_\\mathrm p}$ for a pair and $T_{1_\\mathrm p2_\\mathrm p3_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}$ for the three lines. Then the rescattering is"
 },
 {
  "type": "eq",
  "tex": "\\text{rescattering}=\\sum_{r\\ge2}\\ \\sum_{x_1\\ne x_2,\\ x_2\\ne x_3,\\dots}(-i)^r\\,T_{x_1}G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\,T_{x_2}G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\cdots T_{x_r}G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\,K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\tag{14.8}"
 },
 {
  "type": "p",
  "text": "with $r$ rescatterings, giving this process an ordering as well. We have to exclude the same pair neighboring itself because all repeated interactions of one group are already included in its amplitude. For $r$ factors there are $4\\cdot3^{r-1}$ such terms in three-particle decays, e.g. twelve for a single rescattering, i.e. $r=2$. An example is $(-i)^2\\,T^{(3_\\mathrm p)}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}\\,G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\,T^{(2_\\mathrm p)}_{1_\\mathrm p3_\\mathrm p\\to1_\\mathrm p3_\\mathrm p}\\,G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\,K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}$, in which the pair $1_\\mathrm p3_\\mathrm p$ interacts first in its own channel which changes to the pair $1_\\mathrm p2_\\mathrm p$ interacting afterwards. Due to the $T$-matrices representing an infinite sum of diagrams themselves it is easy to see that by this process we indeed included all possible diagrams."
 },
 {
  "type": "fig",
  "id": "F14.6",
  "number": "14.6",
  "caption": "The amplitude of the decay, Eq. (14.7), as sketches: the direct kernel; the direct kernel followed by the amplitude of a pair, for each of the three pairs; the direct kernel followed by the amplitude of the three lines; and the rescattering."
 },
 {
  "type": "h",
  "level": 3,
  "text": "Resonances in Two-Particle Kernels"
 },
 {
  "type": "p",
  "text": "When two particles interact, they can form a bound state, form a resonance, or just scatter elastically off each other without forming a common state. A bound state or a resonance means that the two particles are held together as a single intermediate state before they separate again, and for a resonance this state is short-lived. What we do is to \"cut\" out of the interaction of the pair exactly the part that is responsible for this resonant interaction and to treat it as a line of its own with kernels that create and annihilate such states."
 },
 {
  "type": "p",
  "text": "For diagrams this means pictures where two particles merge into one single line, an **isobar** $(12)_\\mathrm i$ for example, which decays again into the same two particles it was produced from. A diagram of this kind has a single line between its two vertices representing the propagating isobar so it cannot be reduced in the sense of card [[13]]: A cut through a single line is not a cut of the pair channel, so this diagram is a term of the irreducible kernel of this pair. We rewrite this kernel therefore as the sum of this resonance term and of all other diagrams, which describe the remaining interaction of the pair without a common resonant state. This remainder is called the **non-resonant background** of the pair, marked by a superscript $\\mathrm{n.r.}$. For a single resonant state the kernel $K_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}$ reads"
 },
 {
  "type": "eq",
  "tex": "K_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}=K^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}-i\\,K^{\\mathrm{bare}}_{(12)_\\mathrm i\\to1_\\mathrm p2_\\mathrm p}\\,G^{\\mathrm{bare}}_{(12)_\\mathrm i}\\,K^{\\mathrm{bare}}_{1_\\mathrm p2_\\mathrm p\\to(12)_\\mathrm i}\\tag{14.9}"
 },
 {
  "type": "p",
  "text": "For multiple possible resonances one takes the sum of all such irreducible kernels $K^{\\mathrm{bare}}_{(12)_\\mathrm i\\alpha\\to1_\\mathrm p2_\\mathrm p}\\,G^{\\mathrm{bare}}_{(12)_\\mathrm i\\alpha}\\,K^{\\mathrm{bare}}_{1_\\mathrm p2_\\mathrm p\\to(12)_\\mathrm i\\alpha}$. The foldout on several resonances below treats this case in full. This will be discussed in a foldout following this section on three-particle decays. For now, let us just deal with a single resonance."
 },
 {
  "type": "p",
  "text": "Here $K^{\\mathrm{bare}}_{1_\\mathrm p2_\\mathrm p\\to(12)_\\mathrm i}$ is the kernel of the vertex at which the pair forms the isobar, $K^{\\mathrm{bare}}_{(12)_\\mathrm i\\to1_\\mathrm p2_\\mathrm p}$ is the kernel of the vertex $(12)_\\mathrm v$ at which it decays (card [[3]]), and $G^{\\mathrm{bare}}_{(12)_\\mathrm i}$ is the propagator of the line of the isobar. They are called **bare** to show that they are still undressed from the particle interactions, the factor $-i$ follows from the rules of card [[13]]. [[Figure 14.7]] shows Eq. (14.9) as sketches. A solid grey outline marks a dressed kernel, a violet dashed outline a bare one and an orange dash-dot outline the non-resonant background. A double line denotes an isobar."
 },
 {
  "type": "fig",
  "id": "F14.7",
  "number": "14.7",
  "caption": "The kernel of a pair, a solid blob on two lines, equals the non-resonant background, a blob with an orange dash-dot outline, minus $i$ times the resonance: two bare vertices, blobs with a violet dashed outline, joined by a bare line, a violet dashed double line. Below, the three outlines: dressed, bare and non-resonant background."
 },
 {
  "type": "p",
  "text": "It is important to stress that Eq. (14.9) is a way of rewriting the kernel and not a new interaction; it just is a way to separate the poles from the rest of the kernel. A resonance is a pole of the amplitude of the pair as a function of its invariant mass squared $s_{ij}$. Near an isolated pole $s_n$ the amplitude has a Laurent expansion, a pole term $R_n/(s_{12}-s_n)$ plus a series without a singularity there, and of course the same holds at every one of $n$ poles, so that the amplitude is the sum of the $n$ pole terms and a remainder without poles. The remainder is the non-resonant background. The separation is not unique, because the residue can be continued away from its pole in different ways and the difference moves between a pole term and the remainder [[Ref 2]]. A pole is described either by a line or by the iteration of the non-resonant kernel, but not by both, or it would be counted twice. How much of the energy dependence sits in the vertices of the line and how much in the background is a choice that the amplitude on the mass shell does not fix (cards [[15]] and [[16]]). A pole that comes from iterating a kernel without a line, for example, can be replaced by a line with suitable vertices."
 },
 {
  "type": "h",
  "level": 3,
  "text": "Dressing the Resonance Kernels and Propagators"
 },
 {
  "type": "p",
  "text": "The pair-channel amplitude follows from inserting the kernel Eq. (14.9) into the two-particle Bethe-Salpeter equation. We separate out the non-resonant part of the amplitude, $T^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}=K^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}-i\\,K^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}\\,G_{1_\\mathrm p2_\\mathrm p}\\,T^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}$, to get the **two-potential formula** of Gell-Mann and Goldberger [[Ref 2]], whose structure, a full problem solved from the solution of one part of the interaction, is that of additive interactions in scattering theory [[Ref 3]]"
 },
 {
  "type": "eq",
  "tex": "\\begin{aligned}T_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}=\\;&T^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}-i\\,\\big(\\one-i\\,T^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}\\,G_{1_\\mathrm p2_\\mathrm p}\\big)\\,K^{\\mathrm{bare}}_{(12)_\\mathrm i\\to1_\\mathrm p2_\\mathrm p}\\\\&\\times G_{(12)_\\mathrm i}\\,K^{\\mathrm{bare}}_{1_\\mathrm p2_\\mathrm p\\to(12)_\\mathrm i}\\,\\big(\\one-i\\,G_{1_\\mathrm p2_\\mathrm p}\\,T^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}\\big)\\end{aligned}\\tag{14.10}"
 },
 {
  "type": "p",
  "text": "The second term describes now the resonance between its two vertices, with the factors $\\one-i\\,T^{\\mathrm{n.r.}}G_{1_\\mathrm p2_\\mathrm p}$ and $\\one-i\\,G_{1_\\mathrm p2_\\mathrm p}T^{\\mathrm{n.r.}}$ before and after the kernels. Together with these bare kernels they form the **dressed kernels**"
 },
 {
  "type": "eq",
  "tex": "\\begin{aligned}K_{(12)_\\mathrm i\\to1_\\mathrm p2_\\mathrm p}&=\\big(\\one-i\\,T^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}\\,G_{1_\\mathrm p2_\\mathrm p}\\big)K^{\\mathrm{bare}}_{(12)_\\mathrm i\\to1_\\mathrm p2_\\mathrm p}\\\\K_{1_\\mathrm p2_\\mathrm p\\to(12)_\\mathrm i}&=K^{\\mathrm{bare}}_{1_\\mathrm p2_\\mathrm p\\to(12)_\\mathrm i}\\big(\\one-i\\,G_{1_\\mathrm p2_\\mathrm p}\\,T^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}\\big)\\end{aligned}\\tag{14.11}"
 },
 {
  "type": "p",
  "text": "so the amplitude of the pair has a simple form"
 },
 {
  "type": "eq",
  "tex": "T_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}=T^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}-i\\,K_{(12)_\\mathrm i\\to1_\\mathrm p2_\\mathrm p}\\,G_{(12)_\\mathrm i}\\,K_{1_\\mathrm p2_\\mathrm p\\to(12)_\\mathrm i}\\tag{14.12}"
 },
 {
  "type": "p",
  "text": "using the dressed propagator $G_{(12)_\\mathrm i}$ and self-energy $\\Sigma_{(12)_\\mathrm i}$ of the resonance line"
 },
 {
  "type": "eq",
  "tex": "\\begin{aligned}G_{(12)_\\mathrm i}&=G^{\\mathrm{bare}}_{(12)_\\mathrm i}-i\\,G^{\\mathrm{bare}}_{(12)_\\mathrm i}\\,\\Sigma_{(12)_\\mathrm i}\\,G_{(12)_\\mathrm i}\\\\\\Sigma_{(12)_\\mathrm i}&=-i\\,K_{1_\\mathrm p2_\\mathrm p\\to(12)_\\mathrm i}\\,G_{1_\\mathrm p2_\\mathrm p}\\,K^{\\mathrm{bare}}_{(12)_\\mathrm i\\to1_\\mathrm p2_\\mathrm p}\\end{aligned}\\tag{14.13}"
 },
 {
  "type": "p",
  "text": "The explicit form of the dressed propagator is derived in card [[16]]; this card needs only the operators. Interference with the non-resonant background and the case of several resonances in the pair, whose lines form a matrix, are the subject of card [[18]]."
 },
 {
  "type": "p",
  "text": "[[Figure 14.8]] shows the dressed kernels of Eq. (14.11) and the amplitude of Eq. (14.12) and [[Figure 14.9]] shows Eq. (14.13) as sketches."
 },
 {
  "type": "fig",
  "id": "F14.8",
  "number": "14.8",
  "caption": "Top and middle: the dressed kernels of Eq. (14.11). The dressed kernel for the decay of the isobar equals the bare kernel minus $i$ times the bare kernel followed by the non-resonant amplitude of the pair, a hatched blob with an orange dash-dot outline. The dressed kernel for the formation is the same in the other direction: the non-resonant amplitude first, then the bare kernel. Bottom: the amplitude of the pair, Eq. (14.12), equals the non-resonant amplitude minus $i$ times two dressed kernels joined by the dressed line, a solid double line."
 },
 {
  "type": "fig",
  "id": "F14.9",
  "number": "14.9",
  "caption": "Equation (14.13) as sketches: the dressed propagator, a solid double line, equals the bare propagator, a violet dashed double line, minus $i$ times the bare propagator followed by the loop of the pair and the dressed propagator. The loop is a bare vertex and a dressed vertex joined by the two lines of the pair, the self-energy $\\Sigma_{(12)_\\mathrm i}$."
 },
 {
  "type": "h",
  "level": 3,
  "text": "Resonant Decay Chains"
 },
 {
  "type": "p",
  "text": "Inserting the amplitude of the pair $(12)$ from Eq. (14.12) into Eq. (14.7), the term with the resonance in this pair is a **cascade chain** with one resonance. With the bachelor $3_\\mathrm p$ running through as the identity, Eq. (14.3), it is"
 },
 {
  "type": "eq",
  "tex": "T_{(12)_\\mathrm i3_\\mathrm p}=-i\\,\\big(K_{(12)_\\mathrm i\\to1_\\mathrm p2_\\mathrm p}\\otimes\\one_{3_\\mathrm p}\\big)\\big(G_{(12)_\\mathrm i}\\otimes\\one_{3_\\mathrm p}\\big)\\,K_{0_\\mathrm p\\to(12)_\\mathrm i3_\\mathrm p}\\tag{14.14}"
 },
 {
  "type": "p",
  "text": "where the kernel of the first vertex is the **effective production kernel**, a loop over the kernel of the direct decay"
 },
 {
  "type": "eq",
  "tex": "K_{0_\\mathrm p\\to(12)_\\mathrm i3_\\mathrm p}=-i\\,\\big(K_{1_\\mathrm p2_\\mathrm p\\to(12)_\\mathrm i}\\,G_{1_\\mathrm p2_\\mathrm p}\\otimes\\one_{3_\\mathrm p}\\big)\\,K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\tag{14.15}"
 },
 {
  "type": "p",
  "text": "[[Figure 14.10]] shows the effective production kernel and the chain with the amplitude of the pair put in."
 },
 {
  "type": "fig",
  "id": "F14.10",
  "number": "14.10",
  "caption": "Top: the effective production kernel of Eq. (14.15), a blob with the mother entering and an isobar and the particle $3_\\mathrm p$ leaving, equals $-i$ times the kernel of the direct decay followed by the dressed vertex that forms the isobar. Middle: the term of the pair $1_\\mathrm p2_\\mathrm p$ in Eq. (14.7), with the amplitude of the pair on the left and its non-resonant background on the right, and bottom: the second term of Eq. (14.12) put in, the chain with one resonance. The direct kernel is followed by the vertex that forms the isobar, the double line and the vertex at which it decays, while the particle $3_\\mathrm p$ runs through. The sum of the sketches in the middle row on the right and in the bottom row is the sketch in the middle row on the left."
 },
 {
  "type": "p",
  "text": "Inserting all possinble chains, the amplitude is"
 },
 {
  "type": "eq",
  "tex": "\\begin{aligned}T_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}=\\;&K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}+\\sum_{(ij)k}T_{(ij)_\\mathrm ik_\\mathrm p}\\\\&-i\\sum_{(ij)k}T^{\\mathrm{n.r.},(k_\\mathrm p)}_{i_\\mathrm pj_\\mathrm p\\to i_\\mathrm pj_\\mathrm p}\\,G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\,K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\\\&-i\\,T_{1_\\mathrm p2_\\mathrm p3_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\,G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\,K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p}\\\\&+\\text{rescattering}\\end{aligned}\\tag{14.16}"
 },
 {
  "type": "p",
  "text": "Here $T^{\\mathrm{n.r.},(k_\\mathrm p)}_{i_\\mathrm pj_\\mathrm p\\to i_\\mathrm pj_\\mathrm p}=T^{\\mathrm{n.r.}}_{i_\\mathrm pj_\\mathrm p\\to i_\\mathrm pj_\\mathrm p}\\otimes G_{k_\\mathrm p}^{-1}$ is the non-resonant amplitude of the pair. The direct decay, the non-resonant backgrounds of the pairs and the interaction of the three lines have no resonance line and so their sum gives the non-resonant background $\\mathcal M^{(\\mathrm{n.r.})}$ of the whole decay, see card [[1]]."
 },
 {
  "type": "fig",
  "id": "F14.11",
  "number": "14.11",
  "caption": "The amplitude of the decay with resonances, Eq. (14.16), as sketches: the direct kernel; the non-resonant amplitude of a pair, a hatched blob with an orange dash-dot outline; the amplitude of the three lines; the chain with one resonance; and the rescattering, written as a word. The lines are named $i_\\mathrm p$, $j_\\mathrm p$ and $k_\\mathrm p$, which are $1_\\mathrm p$, $2_\\mathrm p$ and $3_\\mathrm p$ in some order. The sketches are drawn for the pair $(ij)$, and the sums run over the three pairs $(ij)k$."
 },
 {
  "type": "p",
  "text": "The line of the isobar also carries its spin states, which are summed in a chain. On this card the line is a single operator, and the states are written out in the cards [[19]] and [[21]]."
 },
 {
  "type": "h",
  "level": 3,
  "text": "Several Resonances in One Two-Particle Channel"
 },
 {
  "type": "p",
  "text": "So far every pair had exactly one resonance, which of course is a simplification and a pair of particles can have several poles in the same channel. However, the introduction of other resonances to this channel is done simply by adding corresponding terms to the kernel: every resonance line gets its own bare vertices and its own bare propagator, and as the resonances are independent of one another, the bare propagators do not know of each other. We label this new resonance lines by an index $\\alpha$"
 },
 {
  "type": "eq",
  "tex": "K_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}=K^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}-i\\sum_\\alpha K^{\\mathrm{bare}}_{(12)_{\\mathrm i\\alpha}\\to1_\\mathrm p2_\\mathrm p}\\,G^{\\mathrm{bare}}_{(12)_{\\mathrm i\\alpha}}\\,K^{\\mathrm{bare}}_{1_\\mathrm p2_\\mathrm p\\to(12)_{\\mathrm i\\alpha}}\\tag{14.17}"
 },
 {
  "type": "p",
  "text": "The dressed kernels of Eq. (14.11) are built for each line in the same way"
 },
 {
  "type": "eq",
  "tex": "\\begin{aligned}K_{(12)_{\\mathrm i\\alpha}\\to1_\\mathrm p2_\\mathrm p}&=\\big(\\one-i\\,T^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}\\,G_{1_\\mathrm p2_\\mathrm p}\\big)K^{\\mathrm{bare}}_{(12)_{\\mathrm i\\alpha}\\to1_\\mathrm p2_\\mathrm p}\\\\K_{1_\\mathrm p2_\\mathrm p\\to(12)_{\\mathrm i\\alpha}}&=K^{\\mathrm{bare}}_{1_\\mathrm p2_\\mathrm p\\to(12)_{\\mathrm i\\alpha}}\\big(\\one-i\\,G_{1_\\mathrm p2_\\mathrm p}\\,T^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}\\big)\\end{aligned}\\tag{14.18}"
 },
 {
  "type": "p",
  "text": "with $T^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}=K^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}-i\\,K^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}\\,G_{1_\\mathrm p2_\\mathrm p}\\,T^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}$ constructed as before. [[Figure 14.12]] shows Eq. (14.17) and the dressed kernels of Eq. (14.18) as sketches."
 },
 {
  "type": "fig",
  "id": "F14.12",
  "number": "14.12",
  "caption": "Top: the kernel of a pair with several resonances, Eq. (14.17). A solid blob equals the non-resonant kernel, a blob with an orange dash-dot outline, minus $i$ times the sum over the resonances $\\alpha$. Each term is a bare vertex, a bare line and a bare vertex, drawn dashed and violet. Middle and bottom: the dressed kernels of the resonance $\\alpha$, Eq. (14.18), as in Figure 14.8. For the decay the bare kernel is followed by the non-resonant amplitude of the pair, for the formation the non-resonant amplitude comes first. The non-resonant amplitude is the same for every resonance."
 },
 {
  "type": "p",
  "text": "However, the dressing of the resonance-propagator changes now: all lines couple to the same two-particle channel; a resonance in this channel decays back into that the pair, the pair might scatter again, but it must not form the same resonance as before. This means, a resonance $\\gamma$ gets connected with another resonance $\\alpha$, so the self-energy of Eq. (14.13) becomes a matrix in the resonances, and so does the dressed propagator"
 },
 {
  "type": "eq",
  "tex": "\\begin{aligned}\\big(G_{(12)_\\mathrm i}\\big)_{\\alpha\\beta}&=\\delta_{\\alpha\\beta}\\,G^{\\mathrm{bare}}_{(12)_{\\mathrm i\\alpha}}-i\\,G^{\\mathrm{bare}}_{(12)_{\\mathrm i\\alpha}}\\sum_\\gamma\\big(\\Sigma_{(12)_\\mathrm i}\\big)_{\\alpha\\gamma}\\big(G_{(12)_\\mathrm i}\\big)_{\\gamma\\beta}\\\\\\big(\\Sigma_{(12)_\\mathrm i}\\big)_{\\alpha\\gamma}&=-i\\,K_{1_\\mathrm p2_\\mathrm p\\to(12)_{\\mathrm i\\alpha}}\\,G_{1_\\mathrm p2_\\mathrm p}\\,K^{\\mathrm{bare}}_{(12)_{\\mathrm i\\gamma}\\to1_\\mathrm p2_\\mathrm p}\\end{aligned}\\tag{14.19}"
 },
 {
  "type": "p",
  "text": "The amplitude of the pair is then"
 },
 {
  "type": "eq",
  "tex": "T_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}=T^{\\mathrm{n.r.}}_{1_\\mathrm p2_\\mathrm p\\to1_\\mathrm p2_\\mathrm p}-i\\sum_{\\alpha\\beta}K_{(12)_{\\mathrm i\\alpha}\\to1_\\mathrm p2_\\mathrm p}\\,\\big(G_{(12)_\\mathrm i}\\big)_{\\alpha\\beta}\\,K_{1_\\mathrm p2_\\mathrm p\\to(12)_{\\mathrm i\\beta}}\\tag{14.20}"
 },
 {
  "type": "p",
  "text": "[[Figure 14.13]] shows Eqs. (14.19) and (14.20) in a diagrammatic expression."
 },
 {
  "type": "fig",
  "id": "F14.13",
  "number": "14.13",
  "caption": "Top: the dressed propagator as a matrix in the resonances, Eq. (14.19), a solid double line with the indices $\\alpha$ and $\\beta$. It equals $\\delta_{\\alpha\\beta}$ times the bare propagator of the resonance $\\alpha$, a violet dashed double line, minus $i$ times the sum over $\\gamma$ of the dressed propagator $\\gamma\\beta$, the loop of the pair and the bare propagator $\\alpha$. In the loop the resonance $\\gamma$ decays at a bare vertex, a violet dashed blob, and the pair forms the resonance $\\alpha$ at a dressed vertex, a solid blob. The loop is the self-energy. Time runs from left to right, so the first index of a matrix element belongs to the right end of a double line. Middle: the self-energy of Eq. (14.19) as the loop alone. Bottom: the amplitude of the pair, Eq. (14.20), equals the non-resonant amplitude minus $i$ times the sum over both resonances of the vertex that forms the resonance $\\beta$, the dressed propagator and the vertex at which the resonance $\\alpha$ decays."
 },
 {
  "type": "p",
  "text": "With the resonance indices $\\alpha$ and $\\beta$ as matrix indices in the space of resonances, Eq. (14.19) says $G_{(12)_\\mathrm i}=\\big[(G^{\\mathrm{bare}}_{(12)_\\mathrm i})^{-1}+i\\,\\Sigma_{(12)_\\mathrm i}\\big]^{-1}$, where $G^{\\mathrm{bare}}_{(12)_\\mathrm i}$ is diagonal with the elements $G^{\\mathrm{bare}}_{(12)_{\\mathrm i\\alpha}}$. The poles of the amplitude are the zeros of the determinant of the bracket. All resonances couple to the same pair, so $\\Sigma_{(12)_\\mathrm i}$ has off-diagonal elements $\\big(\\Sigma_{(12)_\\mathrm i}\\big)_{\\alpha\\gamma}$ with $\\alpha\\ne\\gamma$, and the poles of the amplitude are in general mixtures of the resonances and not the bare poles."
 },
 {
  "type": "fold",
  "title": "Example: Mixing of Two Resonances in a Toy Model",
  "blocks": [
   {
    "type": "p",
    "text": "Two resonances labeled with $\\alpha=1,2$ with the same spin and parity (just for the sake of this example) couple to the same pair of particles $1_\\mathrm p$ and $2_\\mathrm p$. As a toy model we take the inverse bare propagators as $s_{12}-m_\\alpha^2$ and the self-energy as a constant real matrix. This matrix (as also a real self-energy matrix) is symmetric, as formation and decay of a resonance are related by time reversal, so that the loop contains the same coupling of the resonance to the states of the pair at both of its vertices. We thus write"
   },
   {
    "type": "eq",
    "tex": "\\big(G^{\\mathrm{bare}}_{(12)_{\\mathrm i\\alpha}}\\big)^{-1}=s_{12}-m_\\alpha^2\\qquad\\Sigma_{(12)_\\mathrm i}=\\begin{pmatrix}w_{11}&w_{12}\\\\w_{12}&w_{22}\\end{pmatrix}"
   },
   {
    "type": "p",
    "text": "This is a $K$-matrix with two poles and a constant phase space (card [[18]], [[Ref 2, 4]]). The constant phase space we assume in this toy model is a good approximation if the distance of the two resonances and the elements of $\\Sigma_{(12)_\\mathrm i}$ are small compared with the distance of the resonances from the threshold of the pair."
   },
   {
    "type": "p",
    "text": "The poles of the dressed propagator can be obtained from the zeros of the determinant of $G^{-1}_{(12)_\\mathrm i}$"
   },
   {
    "type": "eq",
    "tex": "\\det\\Big[\\big(G^{\\mathrm{bare}}_{(12)_\\mathrm i}\\big)^{-1}+i\\,\\Sigma_{(12)_\\mathrm i}\\Big]=(s_{12}-m_1^2+iw_{11})(s_{12}-m_2^2+iw_{22})+w_{12}^2"
   },
   {
    "type": "p",
    "text": "These zeros are"
   },
   {
    "type": "eq",
    "tex": "s_{12}=\\frac12\\Big(m_1^2+m_2^2-i(w_{11}+w_{22})\\pm\\sqrt{\\big(m_1^2-m_2^2-i(w_{11}-w_{22})\\big)^2-4\\,w_{12}^2}\\Big)"
   },
   {
    "type": "p",
    "text": "Without the off-diagonal elements $w_{12}$ of the self-energy matrix the poles are $m_1^2-iw_{11}$ and $m_2^2-iw_{22}$. Assuming the distance of these two poles in the complex plane to be large, i.e. $\\big|m_1^2-m_2^2-i(w_{11}-w_{22})\\big|^2\\gg4\\,w_{12}^2$, the off-diagonal elements shift the dressed masses only in second order"
   },
   {
    "type": "eq",
    "tex": "\\begin{aligned}s_{12}&=m_1^2-iw_{11}-\\frac{w_{12}^2}{m_1^2-m_2^2-i(w_{11}-w_{22})}\\\\s_{12}&=m_2^2-iw_{22}+\\frac{w_{12}^2}{m_1^2-m_2^2-i(w_{11}-w_{22})}\\end{aligned}"
   },
   {
    "type": "p",
    "text": "rendering the choice $\\Sigma_{(12)_\\mathrm i}$ to be diagonal a good approximation."
   },
   {
    "type": "p",
    "text": "How large the off-diagonal element can become is limited by the decay of the resonances. In Eq. (14.19) the matrix $\\Sigma_{(12)_\\mathrm i}$ describes the decay of the resonances $(12)_{\\mathrm i\\alpha}$ into the pair $1_\\mathrm p2_\\mathrm p$ and a superposition of these two resonances with some real amplitudes $c_1$ and $c_2$ decays with a rate proportional to"
   },
   {
    "type": "eq",
    "tex": "\\begin{pmatrix}c_1&c_2\\end{pmatrix}\\Sigma_{(12)_\\mathrm i}\\begin{pmatrix}c_1\\\\c_2\\end{pmatrix}=w_{11}c_1^2+2w_{12}c_1c_2+w_{22}c_2^2"
   },
   {
    "type": "p",
    "text": "This rate cannot be negative for any superposition. Rewriting this expression by multiplying with $w_{11}$ and completing the square gives"
   },
   {
    "type": "eq",
    "tex": "(w_{11}c_1+w_{12}c_2)^2+(w_{11}w_{22}-w_{12}^2)\\,c_2^2"
   },
   {
    "type": "p",
    "text": "The first term is a square and cannot be negative. For a given $c_2$ it is zero for $c_1=-w_{12}c_2/w_{11}$ and only the second term is left, so $w_{12}^2\\le w_{11}w_{22}$. Every other choice of $c_1$ adds the first term and gives a weaker condition. [[Figure 14.14]] shows the poles with a slider for each quantity: the distance of the two resonances, the diagonal elements $w_{11}$ and $w_{22}$ and the off-diagonal element $w_{12}$, whose range ends at the largest value $\\sqrt{w_{11}w_{22}}$."
   },
   {
    "type": "fig",
    "id": "F14.14",
    "number": "14.14",
    "caption": "The poles of the toy model in the complex plane of $s_{12}$, computed from the formula above, without values on the axes. Violet crosses with dashed rings are the bare poles, open circles the poles without the off-diagonal element and the dots the poles of the full matrix. The curve behind each dot is its path while $w_{12}$ grows from zero to its largest value, drawn from light blue to dark blue as the colour bar shows, and it is bright up to the current value. The sliders set the distance $m_2^2-m_1^2$ of the two resonances and the elements $w_{11}$, $w_{22}$ and $w_{12}$, and the range of $w_{12}$ ends at its largest value."
   }
  ]
 },
 {
  "type": "p",
  "text": "The chain of the pair is Eq. (14.14) with the sum over both indices"
 },
 {
  "type": "eq",
  "tex": "T_{(12)_\\mathrm i3_\\mathrm p}=-i\\sum_{\\alpha\\beta}\\big(K_{(12)_{\\mathrm i\\alpha}\\to1_\\mathrm p2_\\mathrm p}\\otimes\\one_{3_\\mathrm p}\\big)\\big((G_{(12)_\\mathrm i})_{\\alpha\\beta}\\otimes\\one_{3_\\mathrm p}\\big)\\,K_{0_\\mathrm p\\to(12)_{\\mathrm i\\beta}3_\\mathrm p}\\tag{14.21}"
 },
 {
  "type": "p",
  "text": "with the effective production kernel of Eq. (14.15) for the line $\\beta$. As described in the foldout, an important simplification can be made if $\\Sigma_{(12)_\\mathrm i}$ is diagonal in the resonance indices as then the dressed resonance propagator $G_{(12)_\\mathrm i}$ will be diagonal as well. The double sum in Eq. (14.21) turns into a single sum over the resonances $\\alpha$ and the separate resonance chains just add up, which is the sum over the combinations of resonances in card [[1]]. This assumption is valid for cases where the resonances have different spin or parity, because the loop commutes with rotations and with parity and the self-energy $\\Sigma_{(12)_\\mathrm i}$ is diagonal in the resonance space. For resonances with the same quantum numbers it can still be taken as diagonal if they are well separated, that is if the off-diagonal elements $\\big(\\Sigma_{(12)_\\mathrm i}\\big)_{\\alpha\\gamma}$ are small compared with the distance of the bare poles [[Ref 2, 4]]. Lines that overlap have to be described by the matrix of resonances, which card [[18]] continues with the $K$-matrix."
 },
 {
  "type": "p",
  "text": "[[Figure 14.15]] shows the chain of Eq. (14.21) as a sketch."
 },
 {
  "type": "fig",
  "id": "F14.15",
  "number": "14.15",
  "caption": "Equation (14.21) as a sketch: the amplitude of the chain, a hatched blob, equals $-i$ times the sum over both resonances of the effective production kernel of the resonance $\\beta$, a blob with the mother entering and an isobar and the particle $3_\\mathrm p$ leaving, followed by the dressed propagator, a solid double line with the indices $\\alpha$ and $\\beta$, and the vertex at which the resonance $\\alpha$ decays into $1_\\mathrm p$ and $2_\\mathrm p$. The particle $3_\\mathrm p$ runs through."
 },
 {
  "type": "h",
  "level": 3,
  "text": "More than Three Particles"
 },
 {
  "type": "p",
  "text": "For more than three particles the same steps can be repeated: We define kernels that act on every group of two or more of the lines, while the other lines run past as bachelors. Again, kernels inheriting a resonance can split into a non-resonant background and a resonance term, and every group of lines that forms an isobar gets its own non-resonant background, its dressed kernels and its dressed propagator. The chains then follow from rewriting the particle interaction channels, introducing the resonances. The foldout below works out the case of four particles as an example."
 },
 {
  "type": "fold",
  "title": "Example: Four Particles",
  "blocks": [
   {
    "type": "h",
    "level": 4,
    "text": "Irreducible Four-Particle Kernels"
   },
   {
    "type": "p",
    "text": "Following the ruleset to define the kernels of a particle decay, the irreducible kernels of four particle decay are"
   },
   {
    "type": "eq",
    "tex": "K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}\\qquad K_{i_\\mathrm pj_\\mathrm p\\to i_\\mathrm pj_\\mathrm p}\\qquad K_{i_\\mathrm pj_\\mathrm pk_\\mathrm p\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\qquad K_{1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}\\tag{14.22}"
   },
   {
    "type": "p",
    "text": "which are the kernel of the direct decay, kernels for the six two-particle pairs, for the four triple combinations and one for an interactions of all four particles. As in Eq. (14.3) a bachelor turns the kernel into a product with the identity, for example $K^{(k_\\mathrm pl_\\mathrm p)}_{i_\\mathrm pj_\\mathrm p\\to i_\\mathrm pj_\\mathrm p}\\,G_{i_\\mathrm pj_\\mathrm pk_\\mathrm pl_\\mathrm p}=\\big(K_{i_\\mathrm pj_\\mathrm p\\to i_\\mathrm pj_\\mathrm p}\\,G_{i_\\mathrm pj_\\mathrm p}\\big)\\otimes\\one_{k_\\mathrm p}\\otimes\\one_{l_\\mathrm p}$. The kernels are shown in [[Figure 14.16]]."
   },
   {
    "type": "fig",
    "id": "F14.16",
    "number": "14.16",
    "caption": "The kernels of a decay into four particles, Eq. (14.22): the kernel of the direct decay, the kernel of a pair with two lines running past, the kernel of three lines with one line running past, and the kernel of all four lines. The lines are named $i_\\mathrm p$, $j_\\mathrm p$, $k_\\mathrm p$ and $l_\\mathrm p$, which are $1_\\mathrm p$, $2_\\mathrm p$, $3_\\mathrm p$ and $4_\\mathrm p$ in some order."
   },
   {
    "type": "p",
    "text": "In case of four-particle decay one peculiarity needs to be discussed that could not happen in simple three-particle decays: now in both the channels of particles $1_\\mathrm p$ and $2_\\mathrm p$ and of particles $3_\\mathrm p$ and $4_\\mathrm p$ scatter can occur simultaneously but independently of one another. The two pairs have no particle in common, so neither scattering needs anything from the other, and nothing in the diagram says which of them comes first (top of [[Figure 14.17]]). In the series, however, the kernels of a term follow each other in a fixed order. The scattering of $1_\\mathrm p2_\\mathrm p$ followed by that of $3_\\mathrm p4_\\mathrm p$ and the other way round are two different terms, although they give the same diagram, because the two kernels act on different particles and their order makes no difference. The equation therefore counts this diagram twice. One of the two copies has to be taken away again. The correction is the last term of the equation for four particles below. It is added once for every such pair of pairs (bottom of [[Figure 14.17]])."
   },
   {
    "type": "fig",
    "id": "F14.17",
    "number": "14.17",
    "caption": "Top: two pairs without a common particle, here $i_\\mathrm pj_\\mathrm p$ and $k_\\mathrm pl_\\mathrm p$, give the same diagram in either order. Bottom: the last term of Eq. (14.23), a hatched earlier part followed by the kernels of both pairs side by side, which is added once for every pair of pairs."
   },
   {
    "type": "eq",
    "tex": "\\begin{aligned}T_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}=\\;&K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}\\\\&-i\\sum_{\\{i,j\\}}K^{(k_\\mathrm pl_\\mathrm p)}_{i_\\mathrm pj_\\mathrm p\\to i_\\mathrm pj_\\mathrm p}G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}T_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}\\\\&-i\\sum_{l}K^{(l_\\mathrm p)}_{i_\\mathrm pj_\\mathrm pk_\\mathrm p\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}T_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}\\\\&-i\\,K_{1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}T_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}\\\\&+\\sum_{\\{\\{i,j\\},\\{k,l\\}\\}}K^{(k_\\mathrm pl_\\mathrm p)}_{i_\\mathrm pj_\\mathrm p\\to i_\\mathrm pj_\\mathrm p}G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}K^{(i_\\mathrm pj_\\mathrm p)}_{k_\\mathrm pl_\\mathrm p\\to k_\\mathrm pl_\\mathrm p}G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}T_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}\\end{aligned}\\tag{14.23}"
   },
   {
    "type": "p",
    "text": "The first sum runs over the six pairs $\\{i,j\\}$, the second over the four choices of $l$, and the last one over the three pairs of independent pairs, $\\{12,34\\}$, $\\{13,24\\}$ and $\\{14,23\\}$. In second order the two sums give the product of two independent pairs twice, each time with the factor $(-i)^2$, and the last term takes one of the two away."
   },
   {
    "type": "h",
    "level": 4,
    "text": "Three-Particle Isobars"
   },
   {
    "type": "p",
    "text": "As for three particles, every kernel that contains a resonance is split into a non-resonant background and a resonance term, and the pieces are rewritten such that the resonance carries the interactions that surround it."
   },
   {
    "type": "p",
    "text": "The amplitude of a pair with its two bachelors taken out is $T^{(k_\\mathrm pl_\\mathrm p)}_{i_\\mathrm pj_\\mathrm p\\to i_\\mathrm pj_\\mathrm p}=T_{i_\\mathrm pj_\\mathrm p\\to i_\\mathrm pj_\\mathrm p}\\otimes G_{k_\\mathrm p}^{-1}\\otimes G_{l_\\mathrm p}^{-1}$, and in the same way for its non-resonant part $T^{\\mathrm{n.r.},(k_\\mathrm pl_\\mathrm p)}$. For every pair the kernel is split as in Eq. (14.9), and the bare kernels, the dressed kernels of Eq. (14.11), the dressed propagator of Eq. (14.13) and the amplitude of the pair of Eq. (14.12) are defined in the same way with $1_\\mathrm p$ and $2_\\mathrm p$ replaced by $i_\\mathrm p$ and $j_\\mathrm p$. All terms of Eq. (14.23) in which only the pair $i_\\mathrm pj_\\mathrm p$ interacts are then"
   },
   {
    "type": "eq",
    "tex": "\\begin{aligned}-i\\,T^{(k_\\mathrm pl_\\mathrm p)}_{i_\\mathrm pj_\\mathrm p\\to i_\\mathrm pj_\\mathrm p}G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}=\\;&-i\\,T^{\\mathrm{n.r.},(k_\\mathrm pl_\\mathrm p)}_{i_\\mathrm pj_\\mathrm p\\to i_\\mathrm pj_\\mathrm p}G_{1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}\\\\&-i\\,K_{(ij)_\\mathrm i\\to i_\\mathrm pj_\\mathrm p}\\,G_{(ij)_\\mathrm i}\\,K_{0_\\mathrm p\\to(ij)_\\mathrm ik_\\mathrm pl_\\mathrm p}\\end{aligned}\\tag{14.24}"
   },
   {
    "type": "p",
    "text": "with the effective production kernel for a pair with two bachelors"
   },
   {
    "type": "eq",
    "tex": "K_{0_\\mathrm p\\to(ij)_\\mathrm ik_\\mathrm pl_\\mathrm p}=-i\\,\\big(K_{i_\\mathrm pj_\\mathrm p\\to(ij)_\\mathrm i}\\,G_{i_\\mathrm pj_\\mathrm p}\\otimes\\one_{k_\\mathrm p}\\otimes\\one_{l_\\mathrm p}\\big)\\,K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}\\tag{14.25}"
   },
   {
    "type": "fig",
    "id": "F14.18",
    "number": "14.18",
    "caption": "The terms of Eq. (14.24), drawn with two lines running past. Top: minus $i$ times the direct kernel followed by the amplitude of the pair $i_\\mathrm pj_\\mathrm p$ equals the same with its non-resonant background, a blob with an orange dash-dot outline. Bottom: plus the chain with one resonance, in which the effective production kernel of Eq. (14.25) is drawn out as the direct kernel followed by the vertex that forms the isobar."
   },
   {
    "type": "p",
    "text": "The first term of Eq. (14.24) is non-resonant, the second is a chain with one resonance ([[Figure 14.18]]). For two independent pairs the amplitude is the product of the two amplitudes of the pairs, each counted once, and its term with both resonances contains the kernel"
   },
   {
    "type": "eq",
    "tex": "K_{0_\\mathrm p\\to(ij)_\\mathrm i(kl)_\\mathrm i}=(-i)^2\\,\\big(K_{i_\\mathrm pj_\\mathrm p\\to(ij)_\\mathrm i}\\,G_{i_\\mathrm pj_\\mathrm p}\\otimes K_{k_\\mathrm pl_\\mathrm p\\to(kl)_\\mathrm i}\\,G_{k_\\mathrm pl_\\mathrm p}\\big)\\,K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}\\tag{14.26}"
   },
   {
    "type": "p",
    "text": "[[Figure 14.19]] shows the effective production kernels of Eqs. (14.25) and (14.26) as sketches."
   },
   {
    "type": "fig",
    "id": "F14.19",
    "number": "14.19",
    "caption": "The effective production kernels of Eqs. (14.25) and (14.26). Top: for a pair, minus $i$ times the direct kernel followed by the vertex that forms the isobar, a single blob with the isobar and two particles leaving. Bottom: for two pairs, $(-i)^2$ times the direct kernel followed by the two vertices that form the isobars, a single blob with two isobars leaving."
   },
   {
    "type": "p",
    "text": "A triple formed of particles $i_\\mathrm pj_\\mathrm pk_\\mathrm p$ can carry a resonance as well, a three-body isobar. It is treated similar to the mother of a three-particle decay was, see Eq. (14.16), meaning it has a direct decay into its three constituents $i_\\mathrm p$, $j_\\mathrm p$ and $k_\\mathrm p$, as well as resonant decays through the isobars of the pairs, first into $(ij)_\\mathrm i$ and $k_\\mathrm p$ and only then into $i_\\mathrm p$ and $j_\\mathrm p$ for example."
   },
   {
    "type": "p",
    "text": "The kernel of the triple has a resonance term in the same way as the kernel of a pair, namely this isobar with a bare formation vertex and a bare decay vertex"
   },
   {
    "type": "eq",
    "tex": "K_{i_\\mathrm pj_\\mathrm pk_\\mathrm p\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}=K^{\\mathrm{n.r.}}_{i_\\mathrm pj_\\mathrm pk_\\mathrm p\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}-i\\,K^{\\mathrm{bare}}_{(ijk)_\\mathrm i\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\,G^{\\mathrm{bare}}_{(ijk)_\\mathrm i}\\,K^{\\mathrm{bare}}_{i_\\mathrm pj_\\mathrm pk_\\mathrm p\\to(ijk)_\\mathrm i}\\tag{14.27}"
   },
   {
    "type": "p",
    "text": "Its only bare decay vertex is the direct decay into $i_\\mathrm p$, $j_\\mathrm p$ and $k_\\mathrm p$. A decay through a pair, first into $(ij)_\\mathrm i$ and $k_\\mathrm p$ and only then into $i_\\mathrm p$ and $j_\\mathrm p$, arises from the interactions of the three particles after this decay, as shown below. The kernel of all four lines has no resonance term, because a resonance of all four lines would be the mother itself. The same holds for the three lines in the decay of the mother into three particles: a resonance of all three lines would carry the four-momentum of the mother, so its propagator is a constant and it is the mother itself. This is why the amplitude of the three lines in Eq. (14.7) has no mark $\\mathrm{n.r.}$ For three lines inside a larger decay, as here, the four-momentum is not fixed and a three-body isobar is a resonance of its own."
   },
   {
    "type": "p",
    "text": "The decay of the isobar is a decay amplitude of three particles with the isobar as mother. It obeys Eq. (14.1) with the isobar in the place of the mother, with the kernels of the three pairs and the non-resonant kernel of the three lines, without the resonance term of the isobar itself"
   },
   {
    "type": "eq",
    "tex": "\\begin{aligned}T_{(ijk)_\\mathrm i\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}=\\;&K^{\\mathrm{bare}}_{(ijk)_\\mathrm i\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\\\&-i\\Big(K^{(k_\\mathrm p)}_{i_\\mathrm pj_\\mathrm p\\to i_\\mathrm pj_\\mathrm p}+K^{(j_\\mathrm p)}_{i_\\mathrm pk_\\mathrm p\\to i_\\mathrm pk_\\mathrm p}+K^{(i_\\mathrm p)}_{j_\\mathrm pk_\\mathrm p\\to j_\\mathrm pk_\\mathrm p}+K^{\\mathrm{n.r.}}_{i_\\mathrm pj_\\mathrm pk_\\mathrm p\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\Big)G_{i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\,T_{(ijk)_\\mathrm i\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\end{aligned}\\tag{14.28}"
   },
   {
    "type": "p",
    "text": "[[Figure 14.20]] shows Eq. (14.28) as sketches. In Eqs. (14.28) to (14.31) the name $(ijk)_\\mathrm i$ stands for the isobar as a whole with all its decays, while at a bare vertex $K^{\\mathrm{bare}}$ it means the direct decay."
   },
   {
    "type": "fig",
    "id": "F14.20",
    "number": "14.20",
    "caption": "Equation (14.28) as sketches, with a double line entering, the isobar $(ijk)_\\mathrm i$ as mother: the decay amplitude of the isobar, a hatched blob, equals the bare direct kernel, a violet dashed blob, plus, for each of the three pair kernels and for the non-resonant kernel of the three lines, a hatched earlier part followed by that kernel, with a factor $-i$. The line of the isobar fades where it enters."
   },
   {
    "type": "p",
    "text": "The non-resonant background of the triple is the amplitude of the non-resonant kernel of the three lines alone, without the kernels of the pairs"
   },
   {
    "type": "eq",
    "tex": "T^{\\mathrm{n.r.}}_{i_\\mathrm pj_\\mathrm pk_\\mathrm p\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}=K^{\\mathrm{n.r.}}_{i_\\mathrm pj_\\mathrm pk_\\mathrm p\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}-i\\,K^{\\mathrm{n.r.}}_{i_\\mathrm pj_\\mathrm pk_\\mathrm p\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\,G_{i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\,T^{\\mathrm{n.r.}}_{i_\\mathrm pj_\\mathrm pk_\\mathrm p\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\tag{14.29}"
   },
   {
    "type": "p",
    "text": "[[Figure 14.21]] shows the split of the kernel of the three lines, Eq. (14.27), and the amplitude of its non-resonant background, Eq. (14.29)."
   },
   {
    "type": "fig",
    "id": "F14.21",
    "number": "14.21",
    "caption": "Top: the kernel of three lines, Eq. (14.27), a solid blob, equals the non-resonant kernel, a blob with an orange dash-dot outline, minus $i$ times the resonance: two bare vertices, violet dashed blobs, joined by a bare line, a violet dashed double line. Bottom: the non-resonant amplitude of the three lines, Eq. (14.29), equals the non-resonant kernel minus $i$ times the non-resonant kernel followed by the non-resonant amplitude."
   },
   {
    "type": "p",
    "text": "The dressed propagator of the isobar follows from the Dyson equation as in Eq. (14.13). Its self-energy contains the complete decay amplitude of Eq. (14.28), because the width of the isobar needs its decays through the pairs"
   },
   {
    "type": "eq",
    "tex": "\\begin{aligned}G_{(ijk)_\\mathrm i}&=G^{\\mathrm{bare}}_{(ijk)_\\mathrm i}-i\\,G^{\\mathrm{bare}}_{(ijk)_\\mathrm i}\\,\\Sigma_{(ijk)_\\mathrm i}\\,G_{(ijk)_\\mathrm i}\\\\\\Sigma_{(ijk)_\\mathrm i}&=-i\\,K^{\\mathrm{bare}}_{i_\\mathrm pj_\\mathrm pk_\\mathrm p\\to(ijk)_\\mathrm i}\\,G_{i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\,T_{(ijk)_\\mathrm i\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\end{aligned}\\tag{14.30}"
   },
   {
    "type": "p",
    "text": "[[Figure 14.22]] shows Eq. (14.30) as sketches."
   },
   {
    "type": "fig",
    "id": "F14.22",
    "number": "14.22",
    "caption": "Equation (14.30) as sketches: the dressed propagator of the three-body isobar, a solid double line, equals the bare propagator, a violet dashed double line, minus $i$ times the bare propagator followed by the loop and the dressed propagator. The loop is the decay amplitude of the isobar, a hatched blob, followed by the bare vertex that forms the isobar, a violet dashed blob. It is the self-energy $\\Sigma_{(ijk)_\\mathrm i}$."
   },
   {
    "type": "p",
    "text": "The formation of the isobar is dressed by the non-resonant background of the triple alone, and the effective production kernel is again a loop over the direct kernel"
   },
   {
    "type": "eq",
    "tex": "\\begin{aligned}K_{i_\\mathrm pj_\\mathrm pk_\\mathrm p\\to(ijk)_\\mathrm i}&=K^{\\mathrm{bare}}_{i_\\mathrm pj_\\mathrm pk_\\mathrm p\\to(ijk)_\\mathrm i}\\big(\\one-i\\,G_{i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\,T^{\\mathrm{n.r.}}_{i_\\mathrm pj_\\mathrm pk_\\mathrm p\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\big)\\\\K_{0_\\mathrm p\\to(ijk)_\\mathrm il_\\mathrm p}&=-i\\,\\big(K_{i_\\mathrm pj_\\mathrm pk_\\mathrm p\\to(ijk)_\\mathrm i}\\,G_{i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\otimes\\one_{l_\\mathrm p}\\big)\\,K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}\\end{aligned}\\tag{14.31}"
   },
   {
    "type": "p",
    "text": "[[Figure 14.23]] shows Eq. (14.31) as sketches."
   },
   {
    "type": "fig",
    "id": "F14.23",
    "number": "14.23",
    "caption": "Equation (14.31) as sketches. Top: the dressed kernel that forms the three-body isobar, a solid blob, equals the bare kernel, a violet dashed blob, minus $i$ times the non-resonant amplitude of the three lines followed by the bare kernel. Bottom: the effective production kernel of the isobar, a blob with the isobar and the particle $l_\\mathrm p$ leaving, equals minus $i$ times the direct kernel followed by the dressed kernel that forms the isobar."
   },
   {
    "type": "p",
    "text": "The decay of the isobar is thus complete, with the interactions of all pairs, while its formation carries only the non-resonant interaction of the three lines. Interactions of a pair before the isobar forms are rescattering. The decay amplitude of Eq. (14.28) can be written like the amplitude of three particles in Eq. (14.16), with the isobar as mother ([[Figure 14.24]])"
   },
   {
    "type": "eq",
    "tex": "\\begin{aligned}T_{(ijk)_\\mathrm i\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}=\\;&K^{\\mathrm{bare}}_{(ijk)_\\mathrm i\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}-i\\sum_{\\{i,j\\}}K_{(ij)_\\mathrm i\\to i_\\mathrm pj_\\mathrm p}\\,G_{(ij)_\\mathrm i}\\,K_{((ij)k)_\\mathrm i\\to(ij)_\\mathrm ik_\\mathrm p}\\\\&-i\\sum_{\\{i,j\\}}T^{\\mathrm{n.r.},(k_\\mathrm p)}_{i_\\mathrm pj_\\mathrm p\\to i_\\mathrm pj_\\mathrm p}G_{i_\\mathrm pj_\\mathrm pk_\\mathrm p}K^{\\mathrm{bare}}_{(ijk)_\\mathrm i\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\\\&-i\\,T^{\\mathrm{n.r.}}_{i_\\mathrm pj_\\mathrm pk_\\mathrm p\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\,G_{i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\,K^{\\mathrm{bare}}_{(ijk)_\\mathrm i\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}+\\text{rescattering}\\end{aligned}\\tag{14.32}"
   },
   {
    "type": "p",
    "text": "where the sums run over the three pairs of $i_\\mathrm p$, $j_\\mathrm p$ and $k_\\mathrm p$. The decay of the isobar is a decay into three particles with the isobar as mother, so the interaction of the three lines alone after the direct decay is a term of its own, the fourth, with the amplitude of Eq. (14.29), as in Eq. (14.16). The kernel of the first decay into a pair is the effective production kernel of Eq. (14.25) with the isobar as mother, $K_{((ij)k)_\\mathrm i\\to(ij)_\\mathrm ik_\\mathrm p}=-i\\,\\big(K_{i_\\mathrm pj_\\mathrm p\\to(ij)_\\mathrm i}\\,G_{i_\\mathrm pj_\\mathrm p}\\otimes\\one_{k_\\mathrm p}\\big)\\,K^{\\mathrm{bare}}_{(ijk)_\\mathrm i\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}$. The isobar is named after how it decays, $(ijk)_\\mathrm i$ for the direct decay and $((ij)k)_\\mathrm i$ for the decay through the pair $(ij)$, as in the names of the chains in the table below. This is only a name, because the propagator and the formation kernel of the isobar do not depend on how it decays, $G_{((ij)k)_\\mathrm i}=G_{(ijk)_\\mathrm i}$ and $K_{0_\\mathrm p\\to((ij)k)_\\mathrm il_\\mathrm p}=K_{0_\\mathrm p\\to(ijk)_\\mathrm il_\\mathrm p}$."
   },
   {
    "type": "fig",
    "id": "F14.24",
    "number": "14.24",
    "caption": "Equation (14.32) as sketches: the decay amplitude of the three-body isobar, a hatched blob with a double line entering, equals the bare direct kernel; plus the chains with a pair isobar, in which the effective production kernel of the isobar is drawn out as the bare kernel followed by the vertex that forms the pair isobar (the factor $(-i)^2$ contains the factor of that kernel); plus the bare kernel followed by the non-resonant amplitude of a pair; plus the bare kernel followed by the non-resonant amplitude of the three lines; plus the rescattering. The sums run over the three pairs, and the sketches are drawn for the pair $(ij)$."
   },
   {
    "type": "h",
    "level": 4,
    "text": "Multiply Resonant Channels"
   },
   {
    "type": "p",
    "text": "Keeping the direct decay and the chains with at most two resonances, and writing the decay amplitude of the isobar as in Eq. (14.32), the amplitude of the decay into four particles is, in first approximation"
   },
   {
    "type": "eq",
    "tex": "\\begin{aligned}T_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}\\approx\\;&K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}\\\\&-i\\sum_{\\{i,j\\}}K_{(ij)_\\mathrm i\\to i_\\mathrm pj_\\mathrm p}\\,G_{(ij)_\\mathrm i}\\,K_{0_\\mathrm p\\to(ij)_\\mathrm ik_\\mathrm pl_\\mathrm p}\\\\&-i\\sum_{l}K^{\\mathrm{bare}}_{(ijk)_\\mathrm i\\to i_\\mathrm pj_\\mathrm pk_\\mathrm p}\\,G_{(ijk)_\\mathrm i}\\,K_{0_\\mathrm p\\to(ijk)_\\mathrm il_\\mathrm p}\\\\&+(-i)^2\\sum_{\\{\\{i,j\\},\\{k,l\\}\\}}K_{(ij)_\\mathrm i\\to i_\\mathrm pj_\\mathrm p}G_{(ij)_\\mathrm i}\\,K_{(kl)_\\mathrm i\\to k_\\mathrm pl_\\mathrm p}G_{(kl)_\\mathrm i}\\,K_{0_\\mathrm p\\to(ij)_\\mathrm i(kl)_\\mathrm i}\\\\&+(-i)^2\\sum_{l}\\sum_{\\{i,j\\}}K_{(ij)_\\mathrm i\\to i_\\mathrm pj_\\mathrm p}G_{(ij)_\\mathrm i}\\,K_{((ij)k)_\\mathrm i\\to(ij)_\\mathrm ik_\\mathrm p}\\,G_{((ij)k)_\\mathrm i}\\,K_{0_\\mathrm p\\to((ij)k)_\\mathrm il_\\mathrm p}\\end{aligned}\\tag{14.33}"
   },
   {
    "type": "p",
    "text": "[[Figure 14.25]] shows the terms of Eq. (14.33) as sketches."
   },
   {
    "type": "fig",
    "id": "F14.25",
    "number": "14.25",
    "caption": "Equation (14.33) as sketches: the direct decay; the single resonant chains with a pair isobar and with a three-body isobar that decays directly; and the double resonant chains with two pair isobars and with a three-body isobar that decays through a pair isobar. The effective production kernels and the decay amplitude of the three-body isobar are drawn out as the vertices that form the isobars, so that every effective production kernel adds its own factor $-i$ to the factors of the equation. The non-resonant background and the rescattering are not drawn."
   },
   {
    "type": "p",
    "text": "The sums run over the six pairs $\\{i,j\\}$ in the second line, over the four choices of $l$ in the third line, over the three pairs of pairs in the fourth line, and over the four choices of $l$ and the three pairs of the remaining three particles in the last line. The terms are sorted by the number of resonance propagators. A **single resonant** chain has one of them, a **double resonant** chain has two. The direct decay has none ([[Figure 14.26]])."
   },
   {
    "type": "fig",
    "id": "F14.26",
    "number": "14.26",
    "caption": "The four kinds of first decay of the mother in a decay into four particles: into the four particles, into a pair isobar and two particles, into a three-body isobar and one particle, and into two pair isobars. The decay of the three-body isobar is a hatched area, a complete amplitude of its own, which Figure 14.20 shows."
   },
   {
    "type": "table",
    "head": [
     "Type",
     "Chains",
     "Number",
     "Resonance propagators"
    ],
    "rows": [
     [
      "Direct decay",
      "$K_{0_\\mathrm p\\to1_\\mathrm p2_\\mathrm p3_\\mathrm p4_\\mathrm p}$",
      "1",
      "0"
     ],
     [
      "Pair isobar and two particles",
      "$((ij)kl)$",
      "6",
      "1"
     ],
     [
      "Three-body isobar, direct decay",
      "$((ijk)l)$",
      "4",
      "1"
     ],
     [
      "Two pair isobars",
      "$((ij)(kl))$",
      "3",
      "2"
     ],
     [
      "Three-body isobar, decay through a pair",
      "$(((ij)k)l)$",
      "12",
      "2"
     ]
    ]
   },
   {
    "type": "p",
    "text": "That each chain stands in Eq. (14.33) exactly once can be seen from Figure 14.26. Every chain has exactly one first decay of the mother, and there are four kinds of it. Every isobar then decays by an amplitude of its own, which is a vertex for a pair and the amplitude of Eq. (14.32) for a three-body isobar, and the daughters of the first decay do not interact with each other. A further interaction between them would be a different first decay or rescattering. For this reason the direct decay of the isobar and the decay through a pair, which belong to the same isobar line, are the third and the fifth line of the table, and not two isobars. The number of chains is the number of trees in which every inner node has at least two daughters, 26 for four particles [[Ref 5]], so that $1+10+15=26$."
   },
   {
    "type": "p",
    "text": "What the equation does not contain is the rest: the non-resonant background and the rescattering. The non-resonant background consists of the terms in which, besides the resonances, only the own non-resonant interaction of a pair, of a triple or of the four lines acts, including the non-resonant interaction of the decay products of an isobar in Eq. (14.32). The rescattering consists of the terms in which interactions of different or overlapping groups of lines follow each other, also before or after a resonance, such as the interactions of a pair before a three-body isobar forms, and the rescattering inside the decay of an isobar."
   }
  ]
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
    "n": 1,
    "text": "The amplitude of a chain, built here from the equation."
   },
   {
    "n": 3,
    "text": "The sketches of the chains, with the bachelor as the identity."
   },
   {
    "n": 9,
    "text": "The states of the pair whose interactions the kernels describe."
   },
   {
    "n": 11,
    "text": "The isobar as a particle with a mass and a spin."
   },
   {
    "n": 13,
    "text": "The equation, the kernel and the cuts."
   },
   {
    "n": 15,
    "text": "* Where the diagrams, the kernels and the resonance as a line come from."
   },
   {
    "n": 16,
    "text": "* The form and the width of the dressed propagator."
   },
   {
    "n": 18,
    "text": "* The non-resonant background next to the resonance and several resonances in one pair."
   },
   {
    "n": 19,
    "text": "How a chain is projected onto states of definite helicity."
   },
   {
    "n": 20,
    "text": "The kernel of a vertex, written out."
   },
   {
    "n": 21,
    "text": "* The angles and frames of a chain."
   },
   {
    "n": 23,
    "text": "The sum of the chains."
   },
   {
    "n": 24,
    "text": "The decay of a mother that is produced in a reaction."
   },
   {
    "n": 27,
    "text": "* Rescattering and the other terms that the chains leave out."
   }
  ]
 },
 {
  "type": "h",
  "level": 3,
  "text": "Sources"
 },
 {
  "type": "ol",
  "items": [
   "M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview Press, 1995), Sect. 7.2 (Eqs. 7.42 to 7.45).",
   "Particle Data Group, \"Resonances\", *Review of Particle Physics*, 2025 update, Chap. 50, Sects. 50.3.1, 50.3.2 and 50.3.5.",
   "R. G. Newton, *Scattering Theory of Waves and Particles*, 2nd ed. (Springer, 1982), Sect. 7.2.5 (Eqs. 7.74 to 7.76).",
   "I. J. R. Aitchison, \"Unitarity, analyticity and crossing symmetry in two- and three-hadron final state interactions\", arXiv:1507.02697 [hep-ph] (2015), Sect. 2.2.",
   "The On-Line Encyclopedia of Integer Sequences, A000311, \"Schroeder's fourth problem; also series-reduced rooted trees with n labeled leaves\", https://oeis.org/A000311."
  ],
  "refs": true
 }
];
