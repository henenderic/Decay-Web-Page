// FAQ page 13: How Does the Bethe–Salpeter Equation Build the Amplitude?
// Written by llm/faq_map/build_faq_pages.py from the draft in FAQ Contents/; do not edit by hand.
export default [
 {
  "type": "p",
  "text": "The **Lippmann–Schwinger** equation for states of card [[12]] turns into a matrix equation for the $T$-matrix, $T=V+V\\,G_0\\,T$. Iteratively inserting it into itself again and again gives the so called **Born series**, a sum of terms in which the particles interact, run freely and interact again. The equation needs a Hamiltonian $H=H_0+V$, intermediate states on the mass shell and a fixed number of particles, none of which a relativistic decay offers. However, an equivalent rearrangement works for diagrams instead of terms of this series as well: Every diagram that can be cut through two, three... lines has a last such cut (two, three, ... particle irreducible), and the part following behind the cut cannot be reduced in this way any further. This gives the **Bethe-Salpeter equation** $T=K-i\\,K\\,G\\,T$ with irreducible **kernels** $K$ and particle propagators $G$."
 },
 {
  "type": "h",
  "level": 3,
  "text": "The Lippmann-Schwinger Equation for the $T$-Matrix"
 },
 {
  "type": "p",
  "text": "Card [[12]] defined the $T$-matrix by the action of the interaction on the interacting state, $V\\vert\\Psi^{(+)}\\rangle=T\\vert\\phi_\\mathrm{in}\\rangle$ (Eq. (12.14)). Multiplying the Lippmann–Schwinger equation for the incoming state, Eq. (12.11), from the left by $V$ gives"
 },
 {
  "type": "eq",
  "tex": "V\\vert\\Psi^{(+)}\\rangle=V\\vert\\phi_\\mathrm{in}\\rangle+V\\,G_0(E_i+i0)\\,V\\vert\\Psi^{(+)}\\rangle"
 },
 {
  "type": "p",
  "text": "and with Eq. (12.14) on the left and on the right"
 },
 {
  "type": "eq",
  "tex": "T\\vert\\phi_\\mathrm{in}\\rangle=V\\vert\\phi_\\mathrm{in}\\rangle+V\\,G_0(E_i+i0)\\,T\\vert\\phi_\\mathrm{in}\\rangle"
 },
 {
  "type": "p",
  "text": "This holds for every free incoming state, so it is an equation for the operators"
 },
 {
  "type": "eq",
  "tex": "T=V+V\\,G_0\\,T\\tag{13.1}"
 },
 {
  "type": "p",
  "text": "in which $G_0$ is taken at the energy $E_i+i0$ of the incoming state [[Ref 1]], [[Ref 2]]. The same steps with Eq. (12.12) give"
 },
 {
  "type": "eq",
  "tex": "T=V+V\\,G\\,V\\tag{13.2}"
 },
 {
  "type": "p",
  "text": "with the resolvent $G$ of the full Hamiltonian [[Ref 3]]. To read Eq. (13.1) as an equation for numbers, we insert the unit of the free states between $V$ and $G_0$ (the free states are complete, card [[8]]). $G_0$ then acts on the bra, an eigenstate of $H_0$ with the energy $E_m$, as the number $1/(E_i-E_m+i0)$"
 },
 {
  "type": "eq",
  "tex": "\\langle\\phi_\\mathrm{out}\\vert\\,T\\,\\vert\\phi_\\mathrm{in}\\rangle=\\langle\\phi_\\mathrm{out}\\vert\\,V\\,\\vert\\phi_\\mathrm{in}\\rangle+\\sum_m\\frac{\\langle\\phi_\\mathrm{out}\\vert\\,V\\,\\vert\\phi_m\\rangle\\,\\langle\\phi_m\\vert\\,T\\,\\vert\\phi_\\mathrm{in}\\rangle}{E_i-E_m+i0}\\tag{13.3}"
 },
 {
  "type": "p",
  "text": "The sum runs over all free states $\\phi_m$, including the integrals over their momenta."
 },
 {
  "type": "h",
  "level": 3,
  "text": "The Born Series as a Sketch"
 },
 {
  "type": "p",
  "text": "The two operators have a picture in the notation of card [[3]]. The potential $V$ is everything that happens in one step of the interaction. It is drawn as an empty circle, because there is nothing in it but the interaction itself, and $G_0$ is the free propagation of the particles between two steps. The product $V\\,G_0\\,V$ is therefore the sketch in which two empty circles are joined by the lines of the free propagation: The particles interact, run freely and interact again. The amplitude $T$, which contains all such steps, is drawn as a hatched area, which is filled with interactions. Operators are read from right to left, so the first interaction stands on the right, and $G_0$ acts like glue that joins the open ends of one step to the open ends of the next."
 },
 {
  "type": "p",
  "text": "Equation (13.1) can be inserted into itself. The first step gives $T=V+V\\,G_0\\,V+V\\,G_0\\,V\\,G_0\\,T$, the second adds the next term, and so on"
 },
 {
  "type": "eq",
  "tex": "T=V+V\\,G_0\\,V+V\\,G_0\\,V\\,G_0\\,V+\\dots\\tag{13.4}"
 },
 {
  "type": "p",
  "text": "The term of order $n$ has $n$ interactions with $n-1$ free propagations in between, and the first term alone is the Born approximation. [[Figure 13.1]] shows the series as sketches: The hatched area $T$ is the sum of the sketches $V$, $V\\,G_0\\,V$, $V\\,G_0\\,V\\,G_0\\,V$ and so on."
 },
 {
  "type": "fig",
  "id": "F13.1",
  "number": "13.1",
  "caption": "The Born series of two-particle scattering as sketches: The amplitude $T$, a hatched area, is the sum of $V$, $V\\,G_0\\,V$, $V\\,G_0\\,V\\,G_0\\,V$ and so on. Time runs from left to right, each empty circle is one interaction $V$ and each pair of lines between two circles is one factor $G_0$."
 },
 {
  "type": "p",
  "text": "Read the other way round, the series is the same equation: From every term except the first $V\\,G_0$ can be factored out on the left, and what remains in the bracket is the series again, $T=V+V\\,G_0\\,(V+V\\,G_0\\,V+\\dots)=V+V\\,G_0\\,T$. With the resolvent of Eq. (12.10), $G=G_0+G_0\\,V\\,G=G_0+G_0\\,V\\,G_0+\\dots$, the same series is the series of Eq. (13.2): The repeated interactions are in $G$, and the propagation between the two interactions of $V\\,G\\,V$ is not free any more but the propagation in the interacting system [[Ref 3]]. The poles of $G$ lie at the energies of the bound states, and heuristically resonances appear as poles of its continuation to complex energies (cards [[14]] and [[16]]). The series is formal. It makes sense for a weak interaction, but in general it does not converge, and a bound state is not described by any finite number of its terms [[Ref 4]], [[Ref 5]]. This is why the equation is used and not its expansion."
 },
 {
  "type": "h",
  "level": 3,
  "text": "Where the Lippmann–Schwinger Equation Stops"
 },
 {
  "type": "p",
  "text": "Three properties of the equation are tied to the nonrelativistic setting: It needs a Hamiltonian that splits into $H_0+V$ with three-dimensional intermediate states to derive it, all intermediate states are on the mass shell and a unit of free states is required to be inserted into the equation to evaluate it. In a relativistic process however, the intermediate states are off the mass shell, time orderings in which particles are created and destroyed come into play and most importantly, the interaction changes the number of particles, which is quintessential to the decay process. The space of free states is then a Fock space rather than a Hilbert space, whose construction will not be covered by this guide. The unit of free states is complete for stable particles only, and resonances inevitably appearing in decay processes cannot be described as such (card [[8]]). This is where classical textbook scattering theory ends and the problem becomes one of field theory [[Ref 6]]."
 },
 {
  "type": "p",
  "text": "The equation of the relativistic case is the Bethe–Salpeter equation of the following blocks. It is four-dimensional, with full propagators and a kernel in the place of the potential, and for two particles it goes over into the Schrödinger equation in the nonrelativistic limit [[Ref 7]]. Its three-dimensional reductions, the quasipotential equations of Blankenbecler and Sugar [[Ref 8]] or of Kadyshevsky [[Ref 9]], look like the Lippmann–Schwinger equation again."
 },
 {
  "type": "h",
  "level": 3,
  "text": "Diagrams and Their Values"
 },
 {
  "type": "p",
  "text": "The sketches of card [[3]] stand for diagrams. We assume that the amplitude is a sum of diagrams built from vertices and free lines, as the perturbation series of a field theory gives it with Wick's theorem [[Ref 7]], [[Ref 10]], and that the vertices are covariant (card [[12]]). Card [[15]] derives this from fields, by now, this will be a justified assumption based on the previous graphical representation of the Lippmann-Schwinger equation. The value of a diagram follows from four rules."
 },
 {
  "type": "ul",
  "items": [
   "A vertex has the value $-i\\,K$ with some coupling $K$ attached to this vertex, and it carries a factor $(2\\pi)^4\\delta^4$ of four-momentum conservation.",
   "A line between two vertices carries the propagator $G_{k_\\mathrm p}(q^\\mu)=\\dfrac{i\\,N(q^\\mu)}{q^2-m_{k_\\mathrm p}^2+i\\epsilon}$, where $N$ is some function of the wave-functions, i.e. is spin-dependent (card [[16]]).",
   "Every loop momentum is integrated with $\\int\\mathrm d^4q/(2\\pi)^4$, and the component indices of the inner lines are summed.",
   "The factor $(2\\pi)^4\\delta^4$ of the total four-momentum and the wave functions of the external lines are taken out. What remains for the sum of all connected diagrams of a process is $-i\\,T$: By Eq. (12.17) the reduced function of $S-\\one$ is $-i\\,\\mathcal M$, and $\\mathcal M$ follows from $T$ when the wave functions of the external lines are attached (card [[15]])."
  ]
 },
 {
  "type": "p",
  "text": "In a diagram $G_{k_\\mathrm p}$ is the propagator of the line $k_\\mathrm p$, the counterpart of the resolvent $G$ of card [[12]]."
 },
 {
  "type": "h",
  "level": 3,
  "text": "Regrouping the Series: The Last Cut"
 },
 {
  "type": "p",
  "text": "To sum the diagrams of a channel without writing them down one by one, we regroup them like the terms of the Born series. A channel is a pair of lines, here particles $1_\\mathrm p$ and $2_\\mathrm p$, that run from an earlier (left) to a later part (right) of the diagram. A cut through two lines removes two inner lines and splits the diagram into two disconnected parts, an earlier and a later one. A diagram is called (two-particle) reducible in the channel if such a cut exists and (two-particle) irreducible otherwise. A cut through a single line, such as the line of a resonance, is not an allowed cut of the two-particle pair channel (card [[14]])."
 },
 {
  "type": "p",
  "text": "Every reducible diagram has a last cut, the latest in time. It divides the diagram into an earlier and a later part ([[Figure 13.2]]). The later part has no further cut through its lines, so it is an irreducible diagram. The earlier part is an arbitrary diagram of the full amplitude that connects the incoming lines with the cut lines, and it can be reducible or irreducible. Conversely, every combination of an irreducible diagram, connecting lines and an arbitrary diagram forms a diagram and it is counted exactly once, because its last cut is unique. We assume that cuts through lines of the same kind do not cross, which is the usual starting point of this ladder decomposition, and that no symmetry factors are needed (identical particles: card [[27]])."
 },
 {
  "type": "fig",
  "id": "F13.2",
  "number": "13.2",
  "caption": "A diagram cut through two lines at its last cut: the earlier part, an arbitrary diagram of the amplitude (hatched area), the two cut lines and the later part, which cannot be cut through two lines further. The later part is a diagram of the kernel and is drawn as an empty circle, like the interaction $V$ in Figure 13.1."
 },
 {
  "type": "p",
  "text": "The sum of all irreducible diagrams is the kernel $K$, as the sources define it [[Ref 5]], [[Ref 11]], and it has the value $-i\\,K$. The values of the diagrams then obey"
 },
 {
  "type": "eq",
  "tex": "-i\\,T=-i\\,K+(-i\\,K)\\,G\\,(-i\\,T)\\tag{13.5}"
 },
 {
  "type": "p",
  "text": "where $G$ stands for the propagators of the two cut lines and the product contains the loop integral over their momentum (Eq. (13.10) below). The kernel stands on the left, because it acts last. Dividing Eq. (13.5) by $-i$ gives"
 },
 {
  "type": "eq",
  "tex": "T=K-i\\,K\\,G\\,T\\tag{13.6}"
 },
 {
  "type": "p",
  "text": "The factor $-i$ remains, because the product on the right has two factors $-i$, one for each reduced function, and the left-hand side has one. Some texts include the factor $-i$ in the reduced functions, that is, they write $-i\\,T$ and $-i\\,K$ in the place of $T$ and $K$, and then the same equation has no factor $-i$ in the product, as in Eq. (13.5). This guide uses Eq. (13.6) with the $T$ of card [[12]]."
 },
 {
  "type": "h",
  "level": 3,
  "text": "The Product in the Four-Momentum Basis"
 },
 {
  "type": "p",
  "text": "Equation (13.6) contains a product of operators. To write out such a product in terms of explicit matrix elements, we introduce a unit between the individual matrices. However, the unit of free states can not serve this purpose here, as it is the unit of a pair of free particles, Eq. (9.3) of card [[9]], which contains only states on the mass shell, while the lines of a diagram are off said mass shell. We use instead the basis of functions of the four-momentum of a line. As an example, we build the product for the scattering of two particles $1_\\mathrm p 2_\\mathrm p \\to 1_\\mathrm p 2_\\mathrm p$, in which the kernel and the amplitude connect two lines to two lines."
 },
 {
  "type": "p",
  "text": "We start with one line. For a line with component indices $\\sigma$, the basis states $\\vert q^\\mu;\\sigma)$ obey similar to the three-dimensional case a normalization and a unit"
 },
 {
  "type": "eq",
  "tex": "(q^{\\prime\\mu};\\sigma'\\vert q^\\mu;\\sigma)=(2\\pi)^4\\delta^4(q^{\\prime\\mu}-q^\\mu)\\,\\delta_{\\sigma'\\sigma}\\qquad\\one=\\sum_\\sigma\\int\\frac{\\mathrm d^4q}{(2\\pi)^4}\\,\\vert q^\\mu;\\sigma)\\,(q^\\mu;\\sigma\\vert\\tag{13.7}"
 },
 {
  "type": "p",
  "text": "The round bracket reminds that these are not states of a particle, because $q^2\\neq m^2$ is arbitrary. Every function of four-momentum is a superposition of them, so the unit is an identity of the momentum representation and not a completeness relation of physical states. The propagator of the line is a function of its four-momentum, so it is diagonal in this basis"
 },
 {
  "type": "eq",
  "tex": "(q^{\\prime\\mu};\\rho\\vert\\,G_{k_\\mathrm p}\\,\\vert q^\\mu;\\tau)=(2\\pi)^4\\delta^4(q^{\\prime\\mu}-q^\\mu)\\,\\big(G_{k_\\mathrm p}\\big)_{\\rho;\\tau}(q^\\mu)\\tag{13.8}"
 },
 {
  "type": "p",
  "text": "For the two lines of particles $1_\\mathrm p$ and $2_\\mathrm p$ the basis is the product of the two bases, $\\vert q_1^\\mu,q_2^\\mu;\\sigma_1\\sigma_2)=\\vert q_1^\\mu;\\sigma_1)\\,\\vert q_2^\\mu;\\sigma_2)$, and its unit is the product of the two units of Eq. (13.7), with one integral over each four-momentum. The two lines propagate independently, so their propagator reads $G=G_{1_\\mathrm p}G_{2_\\mathrm p}$, and in the product basis it is diagonal in both four-momenta, with the product of the two propagators as its value. Kernels and amplitudes conserve the total four-momentum, so their matrix elements in this basis are a factor $(2\\pi)^4\\delta^4$ of the total four-momentum times a reduced function, as in Eq. (12.17). For the amplitude it reads"
 },
 {
  "type": "eq",
  "tex": "(p_1^{\\prime\\mu},p_2^{\\prime\\mu};\\sigma_1'\\sigma_2'\\vert\\,T\\,\\vert p_1^\\mu,p_2^\\mu;\\sigma_1\\sigma_2)=(2\\pi)^4\\delta^4\\big(p_1^{\\prime\\mu}+p_2^{\\prime\\mu}-p_1^\\mu-p_2^\\mu\\big)\\,T_{\\sigma_1'\\sigma_2';\\sigma_1\\sigma_2}(p_1^{\\prime\\mu},p_2^{\\prime\\mu};p_1^\\mu,p_2^\\mu)\\tag{13.9}"
 },
 {
  "type": "p",
  "text": "and in the same way the kernel $K$ can be reduced."
 },
 {
  "type": "p",
  "text": "Now we write Eq. (13.6) as a matrix element between the final pair $(p_1^{\\prime\\mu},p_2^{\\prime\\mu};\\sigma_1'\\sigma_2'\\vert$ and the initial pair $\\vert p_1^\\mu,p_2^\\mu;\\sigma_1\\sigma_2)$ and insert the unit of the pair before and after $G$ in the term $K\\,G\\,T$. This gives four four-momentum integrals, two for each unit. The two $\\delta$-functions that the two-particle propagator $G$ carries, one for each line, remove two of them, so that one integral over $q_1^\\mu$ and one over $q_2^\\mu$ is left, with the $\\delta$-functions of $K$ and $T$ in the integrand. The $\\delta$-function of $K$ sets $q_2^\\mu=P^{\\prime\\mu}-q_1^\\mu$ and removes the second integral, and the $\\delta$-function of $T$ is then the $\\delta$-function of the total momentum $(2\\pi)^4\\delta^4(P^{\\prime\\mu}-P^\\mu)$, which is taken out of the equation as in Eq. (13.9). What is left is one loop integral over the four-momentum $q^\\mu$ of the first line, while the second line carries $P^\\mu-q^\\mu$ with $P^\\mu=p_1^\\mu+p_2^\\mu$"
 },
 {
  "type": "eq",
  "tex": "\\begin{aligned}T_{\\sigma_1'\\sigma_2';\\sigma_1\\sigma_2}(p_1^{\\prime\\mu},p_2^{\\prime\\mu};p_1^\\mu,p_2^\\mu)=\\;&K_{\\sigma_1'\\sigma_2';\\sigma_1\\sigma_2}(p_1^{\\prime\\mu},p_2^{\\prime\\mu};p_1^\\mu,p_2^\\mu)\\\\&-i\\sum_{\\rho_1\\rho_2\\tau_1\\tau_2}\\int\\frac{\\mathrm d^4q}{(2\\pi)^4}\\,K_{\\sigma_1'\\sigma_2';\\rho_1\\rho_2}(p_1^{\\prime\\mu},p_2^{\\prime\\mu};q^\\mu,P^\\mu-q^\\mu)\\\\&\\hphantom{-i\\sum}\\times\\big(G_{1_\\mathrm p}\\big)_{\\rho_1;\\tau_1}(q^\\mu)\\,\\big(G_{2_\\mathrm p}\\big)_{\\rho_2;\\tau_2}(P^\\mu-q^\\mu)\\,T_{\\tau_1\\tau_2;\\sigma_1\\sigma_2}(q^\\mu,P^\\mu-q^\\mu;p_1^\\mu,p_2^\\mu)\\end{aligned}\\tag{13.10}"
 },
 {
  "type": "p",
  "text": "Nothing in these steps depends on there being two lines in and out. For $n$ interacting particles the basis is the product of $n$ one-line bases. The propagator of every line is diagonal in it and the matrix elements of kernel and amplitude carry one $\\delta$-function of the total four-momentum as well. The two units give $2n$ integrals, the $n$ $\\delta$-functions of $G$ remove $n$ of them, and the $\\delta$-function of the kernel removes one more. The product $K\\,G\\,T$ is then a sum over the component indices of the $n$ inner lines and an integral over $n-1$ loop momenta, with the propagator of every inner line in between. A particle that takes no part in the step, a bachelor in the sketches of card [[3]], runs past the operators and keeps its momentum and its component index. More on that in card [[24]]."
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
    "n": 3,
    "text": "The sketches whose elements this card justifies."
   },
   {
    "n": 9,
    "text": "The unit of a pair of particles on the mass shell."
   },
   {
    "n": 12,
    "text": "The Lippmann–Schwinger equation for states and the $T$-matrix."
   },
   {
    "n": 14,
    "text": "The equation of a decay into three particles and its chains."
   },
   {
    "n": 15,
    "text": "* The justification of the assumption that the amplitude is a sum of diagrams."
   },
   {
    "n": 16,
    "text": "* The numerator of the propagator."
   },
   {
    "n": 24,
    "text": "The mother as one line between production and decay."
   },
   {
    "n": 27,
    "text": "* Identical particles and what the kernel leaves out."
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
   "J. J. Sakurai and J. Napolitano, *Modern Quantum Mechanics*, 3rd ed. (Cambridge University Press, 2021), Sect. 6.1 (Eqs. 6.26 to 6.32).",
   "C. J. Joachain, *Quantum Collision Theory* (North-Holland, 1975), Chap. 14 (Eq. 14.172).",
   "W. Glöckle, *The Quantum Mechanical Few-Body Problem* (Springer, 1983), Sect. 1.5 (Eqs. 1.126 to 1.138).",
   "M. Gell-Mann and F. Low, \"Bound states in quantum field theory\", *Phys. Rev.* **84**, 350 (1951).",
   "E. E. Salpeter and H. A. Bethe, \"A relativistic equation for bound-state problems\", *Phys. Rev.* **84**, 1232 (1951), Sects. I and II (Eqs. 5 to 10).",
   "R. G. Newton, *Scattering Theory of Waves and Particles*, 2nd ed. (Springer, 1982), pp. 145 and 146.",
   "S. Weinberg, *The Quantum Theory of Fields*, Vol. 1 (Cambridge University Press, 1995), Sects. 6.1 and 13.6.",
   "R. Blankenbecler and R. Sugar, \"Linear integral equations for relativistic multichannel scattering\", *Phys. Rev.* **142**, 1051 (1966), Sect. II A.",
   "V. G. Kadyshevsky, \"Quasipotential type equation for the relativistic scattering amplitude\", *Nucl. Phys. B* **6**, 125 (1968), Eqs. (1.1), (1.4) and (3.33).",
   "M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview Press, 1995), Sect. 4.3 (Eqs. 4.33 to 4.40).",
   "N. Nakanishi, \"A general survey of the theory of the Bethe–Salpeter equation\", *Prog. Theor. Phys. Suppl.* **43**, 1 (1969), Sect. 2."
  ],
  "refs": true
 }
];
