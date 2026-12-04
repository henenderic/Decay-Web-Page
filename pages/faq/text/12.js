// FAQ page 12: How Is the Matrix Element Defined from the S-Matrix?
// Written by llm/faq_map/build_faq_pages.py from the draft in FAQ Contents/; do not edit by hand.
export default [
 {
  "type": "p",
  "text": "An experiment prepares particles that are far apart and do not interact, lets them collide and measures particles that are again far apart. Free states describe both situations, and the Møller operators $\\Omega^{(\\pm)}$ connect them with the states of the interacting system. The overlap of the incoming and the outgoing interacting state can then be written as the projection of a free state onto a free state, with the **$S$-matrix** $S=\\Omega^{(-)\\dagger}\\Omega^{(+)}$ in between. The Lippmann–Schwinger equation, which follows from the definition of the Møller operators, splits it into the unit operator, in which the particles pass each other unchanged, and a part that changes the state, the **$T$-matrix**, which comes with a $\\delta$-function of the energy: $S=\\one-i\\,2\\pi\\,\\delta(E_f-E_i)\\,T$. Translation invariance gives a $\\delta$-function of the momentum for $T$ as well, and what remains is the matrix element $\\mathcal M$ of Eq. (12.17). Its squared modulus gives decay rates and cross sections. The symmetries of the $S$-matrix and its unitarity, which gives the optical theorem, are what the following cards use."
 },
 {
  "type": "h",
  "level": 3,
  "text": "Free and Interacting States"
 },
 {
  "type": "p",
  "text": "An experiment prepares particles and measures what comes out of their interaction. In a collider for example, two beams are brought to a collision in an interaction region, but long before, the particles of one beam are far away from those of the other meaning, an interaction between these particles is practically excluded as long as they are far apart. So they are described well as free particles, provided that the interactions among the beam-particles are neglected. The same holds long after the collision for the particles that fly towards the detectors. Scattering theory takes over this picture: The Hamiltonian is split into a free part $H_0$ and the interaction $V$. A free state, for example $\\vert\\phi_\\mathrm{in}\\rangle$, is an eigenstate of $H_0$, and the corresponding state of the interacting system, $\\vert\\Psi^{(+)}\\rangle$, is an eigenstate of $H$. Due to energy conservation these states have the same energy"
 },
 {
  "type": "eq",
  "tex": "H=H_0+V\\qquad H_0\\vert\\phi_\\mathrm{in}\\rangle=E_i\\vert\\phi_\\mathrm{in}\\rangle\\qquad H\\vert\\Psi^{(+)}\\rangle=E_i\\vert\\Psi^{(+)}\\rangle\\tag{12.1}"
 },
 {
  "type": "p",
  "text": "Free states of particles that enter a collision carry the index $\\mathrm{in}$, those of particles that leave it the index $\\mathrm{out}$ with the energies $E_i$ and $E_f$ of the initial and the final state. They are the states of the cards [[8]] and [[9]] with their spin and their normalisation. The interacting states that belong to them carry the superscripts $(+)$ and $(-)$ for incoming and outgoing. $H_0$ has the same spectrum as $H$: It contains the physical masses of the particles, and everything that differs from the masses of a bare theory belongs to $V$ [[Ref 1]]. Bound states appear in $H_0$ as if they were elementary particles. The interaction $V$ is in the first place the interaction between particles, but it can also contain terms that change the number of particles and the space of free states is then a Fock space, which contains states with different numbers of particles."
 },
 {
  "type": "h",
  "level": 3,
  "text": "The Møller Operators"
 },
 {
  "type": "p",
  "text": "Only at very early or very late times the states should look equivalent, i.e. the interacting particles should behave as if they were free in case of finite ranged interactions, so we need the time dependence of the states to formulate the corresponding condition properly. A state obeys the Schrödinger equation $i\\,\\partial_t\\vert\\Psi(t)\\rangle=H\\vert\\Psi(t)\\rangle$. For a Hamiltonian that does not depend on time it is solved by"
 },
 {
  "type": "eq",
  "tex": "\\vert\\Psi(t)\\rangle=e^{-iHt}\\vert\\Psi\\rangle\\qquad\\vert\\phi(t)\\rangle=e^{-iH_0t}\\vert\\phi\\rangle"
 },
 {
  "type": "p",
  "text": "where $\\vert\\Psi\\rangle$ is the state at the time $t=0$ (the time of the interaction) and the exponential of an operator is its power series, $e^{-iHt}=\\one-iHt-\\tfrac12H^2t^2+\\dots$. The free states evolve in the same way with $H_0$, and for an eigenstate with the energy $E$ the exponential is only the phase $e^{-iEt}$. All states written so far, $\\vert\\phi_\\mathrm{in}\\rangle$, $\\vert\\Psi^{(+)}\\rangle$ and so on, are the states at that time $t=0$. Long before the collision the particles are far apart, so the interacting state must look like the free state, and long after the collision the state of the particles that fly apart must look like a free state again. For the states at the time $t$ this is put into the condition"
 },
 {
  "type": "eq",
  "tex": "\\begin{aligned}\\lim_{t\\to-\\infty}\\big\\Vert\\,e^{-iHt}\\vert\\Psi^{(+)}\\rangle-e^{-iH_0t}\\vert\\phi_\\mathrm{in}\\rangle\\big\\Vert&=0\\\\\\lim_{t\\to+\\infty}\\big\\Vert\\,e^{-iHt}\\vert\\Psi^{(-)}\\rangle-e^{-iH_0t}\\vert\\phi_\\mathrm{out}\\rangle\\big\\Vert&=0\\end{aligned}\\tag{12.2}"
 },
 {
  "type": "p",
  "text": "It holds for smooth superpositions of energy eigenstates, wave packets, and not for single energy eigenstates, and it assumes an interaction that falls off at large distances [[Ref 1]]. To read off the interacting state we use that the time evolution is unitary: Multiplying both vectors in the first line by $e^{iHt}$ does not change the norm, and the condition becomes"
 },
 {
  "type": "eq",
  "tex": "\\lim_{t\\to-\\infty}\\big\\Vert\\,\\vert\\Psi^{(+)}\\rangle-e^{iHt}e^{-iH_0t}\\vert\\phi_\\mathrm{in}\\rangle\\big\\Vert=0\\tag{12.3}"
 },
 {
  "type": "p",
  "text": "The distance between both states goes to zero, so the interacting state was a free state in the infinite past. The second line gives an equivalent expression for the outgoing state in the same way with $t\\to+\\infty$. The operators that produce the interacting states from the free states are called **Møller operators**"
 },
 {
  "type": "eq",
  "tex": "\\Omega^{(\\pm)}=\\lim_{t\\to\\mp\\infty}e^{iHt}e^{-iH_0t}\\qquad\\vert\\Psi^{(+)}\\rangle=\\Omega^{(+)}\\vert\\phi_\\mathrm{in}\\rangle\\qquad\\vert\\Psi^{(-)}\\rangle=\\Omega^{(-)}\\vert\\phi_\\mathrm{out}\\rangle\\tag{12.4}"
 },
 {
  "type": "p",
  "text": "Note that the superscript marks incoming and outgoing states, not the sign in the limit [[Ref 2]], [[Ref 3]]."
 },
 {
  "type": "p",
  "text": "Two properties are used below. Shifting the time $t$ by $s$ in the limit shows $\\Omega^{(\\pm)}=e^{iHs}\\,\\Omega^{(\\pm)}\\,e^{-iH_0s}$, and the derivative with respect to $s$ gives"
 },
 {
  "type": "eq",
  "tex": "H\\,\\Omega^{(\\pm)}=\\Omega^{(\\pm)}H_0\\tag{12.5}"
 },
 {
  "type": "p",
  "text": "so $\\Omega^{(\\pm)}$ maps an eigenstate of $H_0$ onto an eigenstate of $H$ with the same energy, as in Eq. (12.1). And $\\Omega^{(\\pm)}$ keeps the norm of a state, $\\Omega^{(\\pm)\\dagger}\\Omega^{(\\pm)}=\\one$, so the free state is found again as $\\vert\\phi_\\mathrm{in}\\rangle=\\Omega^{(+)\\dagger}\\vert\\Psi^{(+)}\\rangle$."
 },
 {
  "type": "h",
  "level": 3,
  "text": "The $S$-Matrix"
 },
 {
  "type": "p",
  "text": "The experiment prepares the particles in a state that was free in the far past and measures them in a state that will be free in the far future. The amplitude to find the outgoing free state $\\phi_\\mathrm{out}$ when the incoming free state $\\phi_\\mathrm{in}$ was prepared is the overlap of the two interacting states that belong to them. We replace both by free states with the Møller operator definitions of Eq. (12.4)"
 },
 {
  "type": "eq",
  "tex": "\\langle\\Psi^{(-)}\\vert\\Psi^{(+)}\\rangle=\\langle\\phi_\\mathrm{out}\\vert\\,\\Omega^{(-)\\dagger}\\,\\Omega^{(+)}\\,\\vert\\phi_\\mathrm{in}\\rangle=\\langle\\phi_\\mathrm{out}\\vert\\,S\\,\\vert\\phi_\\mathrm{in}\\rangle\\qquad S=\\Omega^{(-)\\dagger}\\,\\Omega^{(+)}\\tag{12.6}"
 },
 {
  "type": "p",
  "text": "This is the $S$-matrix: the operator that, between the incoming and the outgoing free state, gives the amplitude of the whole process. It connects the free particles that do not feel any interaction before the collision with the free particles that the detectors register after it [[Ref 1]]. Without an interaction, $\\Omega^{(\\pm)}=\\one$, and the amplitude is the projection $\\langle\\phi_\\mathrm{out}\\vert\\phi_\\mathrm{in}\\rangle$ of one free state onto the other. Incoming and outgoing free states are states of the same free space, the Fock space, but they can lie in sectors with different numbers of particles, and $S$ connects these sectors."
 },
 {
  "type": "h",
  "level": 3,
  "text": "The Lippmann–Schwinger Equation"
 },
 {
  "type": "p",
  "text": "Equation (12.6) still contains the Møller operators. The next step is to write the interacting states in terms of free states and the interaction $V$. The starting point will be the limit in Eq. (12.4). The limit of a bounded function $\\zeta(t)$ for $t\\to-\\infty$ can be written as an average with a weight $e^{\\varepsilon t}$ [[Ref 2]], [[Ref 3]]"
 },
 {
  "type": "eq",
  "tex": "\\lim_{t\\to-\\infty}\\zeta(t)=\\lim_{\\varepsilon\\to0}\\,\\varepsilon\\int_{-\\infty}^0e^{\\varepsilon t}\\zeta(t)\\,\\mathrm dt\\tag{12.7}"
 },
 {
  "type": "p",
  "text": "The proof is short and given in the foldout."
 },
 {
  "type": "fold",
  "title": "Proof of the Limit Formula",
  "blocks": [
   {
    "type": "p",
    "text": "Let $\\zeta$ be bounded, $\\vert\\zeta(t)\\vert\\le K$ for all $t$, and let the limit $L=\\lim_{t\\to-\\infty}\\zeta(t)$ exist. We substitute $u=-\\varepsilon t$ in the integral of Eq. (12.7). Then $\\mathrm dt=-\\mathrm du/\\varepsilon$, the weight becomes $e^{\\varepsilon t}=e^{-u}$, and the range $-\\infty<t<0$ becomes $0<u<\\infty$"
   },
   {
    "type": "eq",
    "tex": "\\lim_{\\varepsilon\\to0}\\,\\varepsilon\\int_{-\\infty}^0e^{\\varepsilon t}\\,\\zeta(t)\\,\\mathrm dt=\\lim_{\\varepsilon\\to0}\\int_0^\\infty e^{-u}\\,\\zeta\\Big(-\\frac u\\varepsilon\\Big)\\mathrm du=\\int_0^\\infty e^{-u}\\,\\mathrm du\\;\\lim_{\\varepsilon\\to0}\\zeta\\Big(-\\frac u\\varepsilon\\Big)=L"
   },
   {
    "type": "p",
    "text": "The factor $\\varepsilon$ in front of the integral cancels the factor $1/\\varepsilon$ of the substitution. For every fixed $u>0$ the argument $-u/\\varepsilon$ goes to $-\\infty$ for $\\varepsilon\\to0$, so $\\zeta(-u/\\varepsilon)\\to L$, and $\\int_0^\\infty e^{-u}\\,\\mathrm du=1$. The limit can be taken under the integral because the integrand is bounded by $K\\,e^{-u}$, which has a finite integral. The left-hand side is therefore $L$, which is $\\lim_{t\\to-\\infty}\\zeta(t)$, and this is Eq. (12.7). For a function whose values are states, as the function used below, the same steps hold with the modulus replaced by the norm."
   }
  ]
 },
 {
  "type": "p",
  "text": "We use the formula for $\\zeta(t)=e^{iHt}e^{-iH_0t}\\vert\\phi_\\mathrm{in}\\rangle$. The free state is an eigenstate of $H_0$, $e^{-iH_0t}\\vert\\phi_\\mathrm{in}\\rangle=e^{-iE_it}\\vert\\phi_\\mathrm{in}\\rangle$, so the time integral can be done"
 },
 {
  "type": "eq",
  "tex": "\\vert\\Psi^{(+)}\\rangle=\\lim_{\\varepsilon\\to0}\\,\\varepsilon\\int_{-\\infty}^0e^{-i(E_i-H+i\\varepsilon)t}\\,\\mathrm dt\\;\\vert\\phi_\\mathrm{in}\\rangle=\\lim_{\\varepsilon\\to0}\\frac{i\\varepsilon}{E_i-H+i\\varepsilon}\\,\\vert\\phi_\\mathrm{in}\\rangle\\tag{12.8}"
 },
 {
  "type": "p",
  "text": "The integral converges at $t\\to-\\infty$ because of the weight $e^{\\varepsilon t}$. For the outgoing state the same steps with the limit $t\\to+\\infty$ and the weight $e^{-\\varepsilon t}$ give $-i\\varepsilon/(E_f-H-i\\varepsilon)$ acting on $\\vert\\phi_\\mathrm{out}\\rangle$."
 },
 {
  "type": "p",
  "text": "The fraction in Eq. (12.8) contains the resolvent of the full Hamiltonian. The resolvents of the free and of the full Hamiltonian are"
 },
 {
  "type": "eq",
  "tex": "G_0(z)=\\frac1{z-H_0}\\qquad G(z)=\\frac1{z-H}\\tag{12.9}"
 },
 {
  "type": "p",
  "text": "for a complex energy $z$, where the fraction with an operator in the denominator is a short way to write the inverse. At a real energy $z=E$ the inverse does not exist on states of the energy $E$, and a small imaginary part $z=E\\pm i\\varepsilon$ gives it a meaning. Its sign chooses the direction of the wave, incoming or outgoing [[Ref 4]]. From $G^{-1}=z-H=G_0^{-1}-V$ follows, by multiplying with $G_0$ from the left or from the right,"
 },
 {
  "type": "eq",
  "tex": "G=G_0+G_0\\,V\\,G=G_0+G\\,V\\,G_0\\tag{12.10}"
 },
 {
  "type": "p",
  "text": "With the resolvent, Eq. (12.8) reads $\\vert\\Psi^{(+)}\\rangle=\\lim_{\\varepsilon\\to0}i\\varepsilon\\,G(E_i+i\\varepsilon)\\,\\vert\\phi_\\mathrm{in}\\rangle$. To bring in the interaction, we apply both forms of Eq. (12.10) at $z=E_i+i\\varepsilon$ to the free state $\\vert\\phi_\\mathrm{in}\\rangle$"
 },
 {
  "type": "eq",
  "tex": "\\begin{aligned}G\\,\\vert\\phi_\\mathrm{in}\\rangle&=G_0\\,\\vert\\phi_\\mathrm{in}\\rangle+G_0\\,V\\,G\\,\\vert\\phi_\\mathrm{in}\\rangle\\\\G\\,\\vert\\phi_\\mathrm{in}\\rangle&=G_0\\,\\vert\\phi_\\mathrm{in}\\rangle+G\\,V\\,G_0\\,\\vert\\phi_\\mathrm{in}\\rangle\\end{aligned}"
 },
 {
  "type": "p",
  "text": "The free state is an eigenstate of $H_0$ with the energy $E_i$, so $G_0$ acts on it as the number $1/(E_i+i\\varepsilon-E_i)=1/(i\\varepsilon)$, that is $G_0\\,\\vert\\phi_\\mathrm{in}\\rangle=\\vert\\phi_\\mathrm{in}\\rangle/(i\\varepsilon)$. Multiplying both lines by $i\\varepsilon$ gives"
 },
 {
  "type": "eq",
  "tex": "\\begin{aligned}i\\varepsilon\\,G\\,\\vert\\phi_\\mathrm{in}\\rangle&=\\vert\\phi_\\mathrm{in}\\rangle+G_0\\,V\\,\\big(i\\varepsilon\\,G\\,\\vert\\phi_\\mathrm{in}\\rangle\\big)\\\\i\\varepsilon\\,G\\,\\vert\\phi_\\mathrm{in}\\rangle&=\\vert\\phi_\\mathrm{in}\\rangle+G\\,V\\,\\vert\\phi_\\mathrm{in}\\rangle\\end{aligned}"
 },
 {
  "type": "p",
  "text": "In the limit $\\varepsilon\\to0$ the combination $i\\varepsilon\\,G\\,\\vert\\phi_\\mathrm{in}\\rangle$ is the interacting state $\\vert\\Psi^{(+)}\\rangle$ by Eq. (12.8), and the two lines become the Lippmann–Schwinger equation for the incoming state in its two forms. The outgoing state follows in the same way from the limit $t\\to+\\infty$. Together"
 },
 {
  "type": "eq",
  "tex": "\\begin{aligned}\\vert\\Psi^{(+)}\\rangle&=\\vert\\phi_\\mathrm{in}\\rangle+G_0(E_i+i0)\\,V\\,\\vert\\Psi^{(+)}\\rangle\\\\\\vert\\Psi^{(-)}\\rangle&=\\vert\\phi_\\mathrm{out}\\rangle+G_0(E_f-i0)\\,V\\,\\vert\\Psi^{(-)}\\rangle\\end{aligned}\\tag{12.11}"
 },
 {
  "type": "eq",
  "tex": "\\begin{aligned}\\vert\\Psi^{(+)}\\rangle&=\\big(\\one+G(E_i+i0)\\,V\\big)\\vert\\phi_\\mathrm{in}\\rangle\\\\\\vert\\Psi^{(-)}\\rangle&=\\big(\\one+G(E_f-i0)\\,V\\big)\\vert\\phi_\\mathrm{out}\\rangle\\end{aligned}\\tag{12.12}"
 },
 {
  "type": "p",
  "text": "The first form, Eq. (12.11), has the form of a free state plus a scattered wave."
 },
 {
  "type": "h",
  "level": 3,
  "text": "The $T$-Matrix"
 },
 {
  "type": "p",
  "text": "The Lippmann–Schwinger equations let us rewrite the $S$-matrix definition of Eq. (12.6) by inserting the relations of the interacting states Eq. (12.12)"
 },
 {
  "type": "eq",
  "tex": "\\begin{aligned}\\langle\\phi_\\mathrm{out}\\vert\\,S\\,\\vert\\phi_\\mathrm{in}\\rangle&=\\langle\\Psi^{(-)}\\vert\\Psi^{(+)}\\\\&=\\langle\\phi_\\mathrm{out}\\vert\\Psi^{(+)}\\rangle+\\langle\\phi_\\mathrm{out}\\vert\\,V\\,G(E_f+i0)\\,\\vert\\Psi^{(+)}\\rangle\\\\&=\\langle\\phi_\\mathrm{out}\\vert\\phi_\\mathrm{in}\\rangle+\\Big(\\frac1{E_i-E_f+i0}+\\frac1{E_f-E_i+i0}\\Big)\\,\\langle\\phi_\\mathrm{out}\\vert\\,V\\,\\vert\\Psi^{(+)}\\rangle\\end{aligned}\\tag{12.13}"
 },
 {
  "type": "p",
  "text": "Applying the Sukhotski-Plemelj theorem $\\frac1{x+i0}=\\mathcal P\\frac1x-i\\pi\\,\\delta(x)$ to the terms in brackets, the principal values $\\mathcal P$ cancel and what remains is $-2\\pi i\\,\\delta(E_f-E_i)$. This is the interaction as seen by the free states. We define the operator transition $T$ by its action on the free incoming state"
 },
 {
  "type": "eq",
  "tex": "V\\,\\vert\\Psi^{(+)}\\rangle=T\\,\\vert\\phi_\\mathrm{in}\\rangle\\tag{12.14}"
 },
 {
  "type": "p",
  "text": "so that $\\langle\\phi_\\mathrm{out}\\vert\\,V\\,\\vert\\Psi^{(+)}\\rangle=\\langle\\phi_\\mathrm{out}\\vert\\,T\\,\\vert\\phi_\\mathrm{in}\\rangle$. Eq. (12.13) then holds for every pair of free states and says for the operators"
 },
 {
  "type": "eq",
  "tex": "S=\\one-i\\,2\\pi\\,\\delta(E_f-E_i)\\,T\\tag{12.15}"
 },
 {
  "type": "p",
  "text": "From here on we write $\\vert i\\rangle$ for $\\vert\\phi_\\mathrm{in}\\rangle$ and $\\langle f\\vert$ for $\\langle\\phi_\\mathrm{out}\\vert$, as in card [[2]], so that $E_i$ and $E_f$ are the energies of these states. The $T$-matrix is the matrix of the operator $T$ between free states [[Ref 4]], [[Ref 2]], [[Ref 3]], [[Ref 5]]. For a weak interaction $\\vert\\Psi^{(+)}\\rangle\\approx\\vert\\phi_\\mathrm{in}\\rangle$ and $T\\approx V$, the Born approximation that card [[13]] continues."
 },
 {
  "type": "h",
  "level": 3,
  "text": "What the Two Terms Describe"
 },
 {
  "type": "p",
  "text": "The two terms of Eq. (12.15) describe two things that can happen to particles that enter a collision. The unit operator $\\one$ is the part in which the particles pass through unchanged. Its matrix element $\\langle f\\vert i\\rangle$ is the projection of one free state onto the other, a $\\delta$-function in all momenta and spins, which is not zero only if nothing happened to the particles, so it describes the particles that miss each other. The $T$-matrix on the other hand is the part that changes the states; it contains the elastic scattering causing changes in the particles direction as well as inelastic scattering, meaning the production of further particles. The decay chains of this guide thus are part of it. [[Figure 12.1]] shows the two terms as sketches in the notation of card [[3]]."
 },
 {
  "type": "fig",
  "id": "F12.1",
  "number": "12.1",
  "caption": "The $S$-matrix as a sum of two sketches. In the first sketch two particles enter, and the outgoing lines are the particles that leave after the process. Two of them are marked: They are the particles that left unchanged. The same process is described by two terms. In the first, the unit operator $\\one$, the marked lines pass through. In the second, the $T$-matrix, the two particles enter the interaction, shown as a hatched area, and the remaining lines leave it."
 },
 {
  "type": "p",
  "text": "For the decay of a particle into $n$ particles the projection $\\langle f\\vert i\\rangle$ is zero, because the initial and the final state have different numbers of particles. The matrix element of $S$ is then the matrix element of $S-\\one$, and all of it is in $T$. The same holds in the scattering of two particles whenever the final state differs from the initial one."
 },
 {
  "type": "h",
  "level": 3,
  "text": "Translation Invariance and Energy-Momentum Conservation"
 },
 {
  "type": "p",
  "text": "Equation (12.15) already separates the energy: The $\\delta$-function of the energy stands in front of $T$. The conservation of momentum follows from translation invariance. The interaction does not depend on where in space the collision takes place, so $V$ commutes with the momentum operator $\\hat{\\vec P}$, and so does $T$. For free states with the total momenta $\\vec P_i$ and $\\vec P_f$ this gives"
 },
 {
  "type": "eq",
  "tex": "(\\vec P_f-\\vec P_i)\\,\\langle f\\vert\\,T\\,\\vert i\\rangle=\\langle f\\vert\\,[\\hat{\\vec P},T]\\,\\vert i\\rangle=0"
 },
 {
  "type": "p",
  "text": "so $\\langle f\\vert T\\vert i\\rangle$ is zero unless the total momenta agree: It is proportional to $\\delta^3(\\vec P_f-\\vec P_i)$,"
 },
 {
  "type": "eq",
  "tex": "\\langle f\\vert\\,T\\,\\vert i\\rangle=(2\\pi)^3\\,\\delta^3(\\vec P_f-\\vec P_i)\\times\\big(\\text{a function of the remaining momenta and spins}\\big)\\tag{12.16}"
 },
 {
  "type": "p",
  "text": "The factor $(2\\pi)^3$ is a convention that fits the normalisation of the states of card [[8]]. Only translations are used in this argument. Lorentz invariance, which also holds [[Ref 1]], enters below with the symmetries."
 },
 {
  "type": "h",
  "level": 3,
  "text": "The Definition of the Matrix Element"
 },
 {
  "type": "p",
  "text": "The remaining function in Eq. (12.16) is called the **Matrix Element $\\mathcal M$**. The $\\delta$-function of the energy in Eq. (12.15) and the $\\delta$-function of the momentum combine to the four-dimensional one, $\\delta(E_f-E_i)\\,\\delta^3(\\vec P_f-\\vec P_i)=\\delta^4(P_f^\\mu-P_i^\\mu)$, so one defines the matrix element conventionally as"
 },
 {
  "type": "eq",
  "tex": "\\langle f\\vert\\,S-\\one\\,\\vert i\\rangle=-i\\,(2\\pi)^4\\,\\delta^4\\big(P_f^\\mu-P_i^\\mu\\big)\\,\\mathcal M_{fi}\\tag{12.17}"
 },
 {
  "type": "p",
  "text": "The matrix element $\\mathcal M_{fi}$ depends on the momenta and the spins of the particles in the states $i$ and $f$. Equation (12.17) is Eq. (2.5) of card [[2]]. Comparing with Eqs. (12.15) and (12.16) gives"
 },
 {
  "type": "eq",
  "tex": "\\langle f\\vert\\,T\\,\\vert i\\rangle=(2\\pi)^3\\,\\delta^3(\\vec P_f-\\vec P_i)\\,\\mathcal M_{fi}\\tag{12.18}"
 },
 {
  "type": "p",
  "text": "Different sign conventions are used in different text books. In [[Ref 6]] and [[Ref 7]] the matrix element is defined with $+i$ in place of $-i$ in Eq. (12.17), so that for the same states their matrix element is the negative of the one used here. The sign cancels in decay rates and cross sections, Eqs. (12.19) and (12.20), but it has to be kept in mind when formulas of different sources are combined, for example in the sign of the imaginary part in the optical theorem below."
 },
 {
  "type": "h",
  "level": 3,
  "text": "Symmetries of the $S$-Matrix"
 },
 {
  "type": "p",
  "text": "The symmetries of the interaction are symmetries of $S$ and of $\\mathcal M$ [[Ref 1]]. The table lists those that the following cards use."
 },
 {
  "type": "table",
  "head": [
   "Symmetry",
   "Statement",
   "Used in"
  ],
  "rows": [
   [
    "Translation",
    "$[S,\\hat P^\\mu]=0$: energy and momentum are conserved, the $\\delta^4$ of Eq. (12.17)",
    "this card"
   ],
   [
    "Lorentz invariance",
    "For given helicities $\\mathcal M$ is a function of the invariants of the momenta and transforms with the spin states of card [[7]]",
    "[[7]], [[20]], [[21]]"
   ],
   [
    "Rotation",
    "$[T,\\vec J]=0$: in the rest-frame of a pair the total angular momentum and its projection are conserved",
    "[[20]]"
   ],
   [
    "Parity",
    "If the interaction conserves parity, it relates amplitudes with reversed helicities",
    "[[20]]"
   ],
   [
    "Connectedness",
    "Only connected diagrams contribute to $\\mathcal M$. Disconnected ones contain a bachelor that does not interact and give terms with $\\one$",
    "[[13]], [[14]]"
   ],
   [
    "Covariant kernels (assumption)",
    "The kernels are built from invariant vertices and the lines carry covariant propagators",
    "from [[13]] on, justified in [[15]]"
   ]
  ]
 },
 {
  "type": "p",
  "text": "Time reversal, charge conjugation and internal symmetries are not needed here."
 },
 {
  "type": "h",
  "level": 3,
  "text": "From the Matrix Element to Rates and Cross Sections"
 },
 {
  "type": "p",
  "text": "Experiments count decays per time and reactions per flux of the beam. The probability of a transition is the squared modulus of the matrix element of $S$ divided by the norms of the states. These norms diverge, $\\langle\\vec p\\,\\vert\\vec p\\,\\rangle=(2\\pi)^3\\,2E\\,\\delta^3(0)$, and so does the square of the $\\delta$-function of Eq. (12.17). A finite volume $\\mathcal V$ and a finite observation time $\\tau$ make them finite, $(2\\pi)^3\\delta^3(0)=\\mathcal V$ and $(2\\pi)^4\\delta^4(0)=\\mathcal V\\tau$, and both drop out of the result [[Ref 6]]. The norm of a state of one particle is then $2E\\mathcal V$, and the number of final states of the particle $k$ in the momentum range $\\mathrm d^3p_k$ is $\\mathcal V\\,\\mathrm d^3p_k/(2\\pi)^3$."
 },
 {
  "type": "p",
  "text": "Take the decay of a particle of the energy $E_0$ into $n$ particles. The matrix element of $S$ is that of $S-\\one$, and by Eq. (12.17) its square is $\\vert\\langle f\\vert S\\vert i\\rangle\\vert^2=(2\\pi)^4\\delta^4(P_f^\\mu-P_i^\\mu)\\,\\mathcal V\\tau\\,\\vert\\mathcal M_{fi}\\vert^2$, with one of the two $\\delta$-functions replaced by $\\delta^4(0)$. The probability to find the final state is"
 },
 {
  "type": "eq",
  "tex": "\\mathrm dP=\\frac{(2\\pi)^4\\delta^4(P_f^\\mu-P_i^\\mu)\\,\\mathcal V\\tau\\,\\vert\\mathcal M_{fi}\\vert^2}{2E_0\\mathcal V\\,\\prod_k2E_k\\mathcal V}\\prod_{k=1}^n\\frac{\\mathcal V\\,\\mathrm d^3p_k}{(2\\pi)^3}=\\tau\\,\\frac1{2E_0}\\,\\vert\\mathcal M_{fi}\\vert^2\\,\\mathrm d\\Phi_n"
 },
 {
  "type": "p",
  "text": "where all factors $\\mathcal V$ cancel, and $\\mathrm d\\Phi_n=(2\\pi)^4\\delta^4\\big(P_i^\\mu-\\sum_kp_k^\\mu\\big)\\prod_k\\frac{\\mathrm d^3p_k}{(2\\pi)^32E_k}$ is the measure of Eq. (11.1). The probability grows with the observation time $\\tau$, and its ratio to $\\tau$ is the decay rate"
 },
 {
  "type": "eq",
  "tex": "\\mathrm d\\Gamma=\\frac1{2E_0}\\,\\vert\\mathcal M\\vert^2\\,\\mathrm d\\Phi_n\\tag{12.19}"
 },
 {
  "type": "p",
  "text": "in the rest-frame of the decaying particle $E_0=m_0$. For the reaction of two particles with the energies $E_A$ and $E_B$ the norm of the initial state is $2E_A\\mathcal V\\cdot2E_B\\mathcal V$, and the probability per time is"
 },
 {
  "type": "eq",
  "tex": "\\frac{\\mathrm dP}{\\tau}=\\frac1{\\mathcal V}\\,\\frac1{4E_AE_B}\\,\\vert\\mathcal M_{fi}\\vert^2\\,\\mathrm d\\Phi_n"
 },
 {
  "type": "p",
  "text": "The cross section is this rate divided by the flux of the beam, which is $\\vert\\vec v_A-\\vec v_B\\vert/\\mathcal V$ for one particle in the volume $\\mathcal V$. For collinear momenta $E_AE_B\\vert\\vec v_A-\\vec v_B\\vert=\\vert E_Bp_A-E_Ap_B\\vert=\\sqrt{(p_A^\\mu p_{B,\\mu})^2-m_A^2m_B^2}$, and so"
 },
 {
  "type": "eq",
  "tex": "\\mathrm d\\sigma=\\frac1{4\\sqrt{\\big(p_A^\\mu p_{B,\\mu}\\big)^2-m_A^2m_B^2}}\\,\\vert\\mathcal M\\vert^2\\,\\mathrm d\\Phi_n\\tag{12.20}"
 },
 {
  "type": "p",
  "text": "The helicities of the final state are summed over, and those of the initial state are averaged over ([[24]]). Identical particles need a reduced measure, which is not covered here. In [[Ref 7]] the factor $(2\\pi)^4$ stands in front of $\\vert\\mathcal M\\vert^2$ in these formulas, because the phase-space measure there does not contain it. The sign of $\\mathcal M$ does not matter here. How the amplitude becomes an intensity and how the normalisation enters a fit is explained in card [[25]]."
 },
 {
  "type": "h",
  "level": 3,
  "text": "Unitarity and the Optical Theorem"
 },
 {
  "type": "p",
  "text": "A last property of the $S$-matrix connects the cross sections with the imaginary part of the matrix element. The $S$-matrix conserves probability: A prepared state is certainly found as some state afterwards. Incoming and outgoing states are both complete, which gives $S^\\dagger S=\\one$ and $SS^\\dagger=\\one$ [[Ref 1]]. In an infinite-dimensional space these are two statements, and together they express the completeness of both sets of states, which is assumed here without proof. Inserting Eq. (12.15) gives"
 },
 {
  "type": "eq",
  "tex": "i\\,\\big(T-T^\\dagger\\big)=T^\\dagger\\,2\\pi\\,\\delta(E-H_0)\\,T\\tag{12.21}"
 },
 {
  "type": "p",
  "text": "that is $\\operatorname{Im}T=-\\pi\\,T^\\dagger\\delta(E-H_0)\\,T$ with $\\operatorname{Im}T=(T-T^\\dagger)/2i$. The same relation follows from the Lippmann–Schwinger equation and the identity $\\frac1{E-H_0-i\\varepsilon}=\\mathcal P\\frac1{E-H_0}+i\\pi\\,\\delta(E-H_0)$ [[Ref 4]], [[Ref 5]]. In terms of the matrix element of Eq. (12.18), with the sum over all final states $f$ of the same total four-momentum as the states $a$ and $b$ and the phase-space measure $\\mathrm d\\Phi_f$ of card [[11]],"
 },
 {
  "type": "eq",
  "tex": "i\\,\\big(\\mathcal M_{ba}-\\mathcal M_{ab}^*\\big)=\\sum_f\\int\\mathrm d\\Phi_f\\,\\mathcal M_{fb}^*\\,\\mathcal M_{fa}"
 },
 {
  "type": "p",
  "text": "For $b=a$ this is $\\operatorname{Im}\\mathcal M_{aa}=-\\tfrac12\\sum_f\\int\\mathrm d\\Phi_f\\,\\vert\\mathcal M_{fa}\\vert^2$: The imaginary part of the forward amplitude is fixed by the probability of all processes that the state $a$ can undergo. For the forward scattering of two particles with the momenta $k_1$ and $k_2$ the sum over all final states is by Eq. (12.20) the total cross section times $4\\sqrt{(k_1^\\mu k_{2,\\mu})^2-m_1^2m_2^2}=4E_\\mathrm{cm}\\,p_\\mathrm{cm}$, so that $\\operatorname{Im}\\mathcal M(k_1k_2\\to k_1k_2)=-2E_\\mathrm{cm}\\,p_\\mathrm{cm}\\,\\sigma_\\mathrm{tot}$. This is the optical theorem [[Ref 6]], with the opposite sign there because $\\mathcal M$ has the opposite sign. Card [[14]] uses the relation for the width without fields and card [[16]] for the width as a decay rate."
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
    "text": "Where Eq. (2.4) and Eq. (2.5) are used and which part of a process a decay is."
   },
   {
    "n": 8,
    "text": "The free states and their normalisation."
   },
   {
    "n": 10,
    "text": "The phase-space in the decay rate and in the cross section."
   },
   {
    "n": 13,
    "text": "The equation for $T$ that follows from the Lippmann–Schwinger equation."
   },
   {
    "n": 16,
    "text": "* The width as a decay rate, from the unitarity of Eq. (12.21)."
   },
   {
    "n": 17,
    "text": "* The phase-space in the width."
   },
   {
    "n": 26,
    "text": "* The sign of $\\mathcal M$ and the normalisation as part of the specification."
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
   "S. Weinberg, *The Quantum Theory of Fields*, Vol. 1 (Cambridge University Press, 1995), Sects. 3.1 to 3.3 (Eqs. 3.1.9 to 3.1.17, 3.2.1 to 3.2.3, 3.3.1 and 3.3.2).",
   "C. J. Joachain, *Quantum Collision Theory* (North-Holland, 1975), Sects. 14.1, 14.2, 15.3 and 15.6 (Eqs. 14.22 to 14.24, 14.55, 14.158, 15.83 to 15.88 and 15.167 to 15.176).",
   "W. Glöckle, *The Quantum Mechanical Few-Body Problem* (Springer, 1983), Sects. 1.1 and 1.5 (Eqs. 1.11 to 1.17, 1.105 and 1.139 to 1.144).",
   "J. J. Sakurai and J. Napolitano, *Modern Quantum Mechanics*, 3rd ed. (Cambridge University Press, 2021), Sects. 6.1 and 6.2 (Eqs. 6.10, 6.11, 6.26 to 6.35 and 6.60 to 6.68).",
   "R. G. Newton, *Scattering Theory of Waves and Particles*, 2nd ed. (Springer, 1982), Chaps. 6 and 7 (Eqs. 6.23 to 6.35, 7.37, 7.66 and 7.67).",
   "M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview Press, 1995), Sect. 4.5 and Sect. 7.3 (Eqs. 7.48 to 7.50).",
   "Particle Data Group, *Review of Particle Physics*, \"Kinematics\" (Sects. 49.4 and 49.5, Eqs. 49.11, 49.12 and 49.27)."
  ],
  "refs": true
 }
];
