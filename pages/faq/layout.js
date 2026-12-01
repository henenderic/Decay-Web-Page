// The data of the FAQ map: parts, cards, reading paths and, for every layout of the map, the positions of the bars and cards and the routes of the lines.
// The page draws the map from these data (pages/faq/faq.js) and chooses a layout by the size of the window; no line is routed in the browser.
// Written by llm/faq_map/build_faq_map.py from FAQ_Outline.md; do not edit by hand.
// The parts: the Roman number, the name and the numbers of their cards (the part index is the index in this list).
export const FAQ_PARTS = [
  { id: "0", part: 0, name: "Overview", cards: [1, 2, 3] },
  { id: "I", part: 1, name: "Kinematics and Reference Frames", cards: [4, 5, 6] },
  { id: "II", part: 2, name: "States with Spin", cards: [7, 8, 9, 10, 11] },
  { id: "III", part: 3, name: "From the S-Matrix to Decay Chains", cards: [12, 13, 14] },
  { id: "IV", part: 4, name: "The Resonance Propagator", cards: [15, 16, 17, 18] },
  { id: "V", part: 5, name: "Decay Amplitudes from Chains", cards: [19, 20, 21, 22] },
  { id: "VI", part: 6, name: "The Model", cards: [23, 24, 25, 26, 27] },
];
// The cards, the same in every layout: the lines of the title as wrapped in the map, the part (index in FAQ_PARTS), the cards it needs, the cards that need it and its "see also" cards.
export const FAQ_CARDS = [
  { n: 1, title: "What Does a Cascade Decay Amplitude Look Like?", lines: ["1. What Does a", "Cascade Decay", "Amplitude Look", "Like?"], part: 0, needs: [], neededBy: [], see: [7, 14, 16, 20, 21, 22, 23, 26] },
  { n: 2, title: "How Does a Collision Become a Decay Event?", lines: ["2. How Does a", "Collision Become a", "Decay Event?"], part: 0, needs: [], neededBy: [], see: [3, 11, 12, 16, 23, 24, 25] },
  { n: 3, title: "Reading a Feynman Sketch", lines: ["3. Reading a", "Feynman Sketch"], part: 0, needs: [], neededBy: [13, 14], see: [2, 19, 20, 21, 23, 24] },
  { n: 4, title: "What Does On-Shell Mean?", lines: ["4. What Does On-", "Shell Mean?"], part: 1, needs: [], neededBy: [6, 8, 9], see: [16, 17] },
  { n: 5, title: "Rotating Vectors and Coordinate Systems", lines: ["5. Rotating Vectors", "and Coordinate", "Systems"], part: 1, needs: [], neededBy: [6, 7], see: [20, 21, 22, 24, 26] },
  { n: 6, title: "How Is a Particle Rest-Frame Defined?", lines: ["6. How Is a Particle", "Rest-Frame", "Defined?"], part: 1, needs: [4, 5], neededBy: [7, 19, 20, 21, 22, 24], see: [9] },
  { n: 7, title: "What Are Spin and Helicity States, How Do Rotations Act on Them?", lines: ["7. What Are Spin", "and Helicity States,", "How Do Rotations", "Act on Them?"], part: 2, needs: [5, 6], neededBy: [8, 15, 19, 20, 22, 24], see: [1, 25, 26] },
  { n: 8, title: "How Are One-Particle States Normalised?", lines: ["8. How Are One-", "Particle States", "Normalised?"], part: 2, needs: [4, 7], neededBy: [9, 12, 15], see: [16, 19] },
  { n: 9, title: "How to Describe Two-Particle Systems?", lines: ["9. How to Describe", "Two-Particle", "Systems?"], part: 2, needs: [4, 8], neededBy: [10, 13, 14, 20], see: [6, 16] },
  { n: 10, title: "What Is the Two-Particle Phase-Space Density?", lines: ["10. What Is the Two-", "Particle Phase-", "Space Density?"], part: 2, needs: [9], neededBy: [11, 12, 17, 20], see: [] },
  { n: 11, title: "How to Build the Phase-Space for More Particles?", lines: ["11. How to Build the", "Phase-Space for", "More Particles?"], part: 2, needs: [10], neededBy: [14, 19, 25], see: [2] },
  { n: 12, title: "How Is the Matrix Element Defined from the S-Matrix?", lines: ["12. How Is the", "Matrix Element", "Defined from the S-", "Matrix?"], part: 3, needs: [8, 10], neededBy: [13, 16], see: [2, 17, 26] },
  { n: 13, title: "How Does the Bethe–Salpeter Equation Build the Amplitude?", lines: ["13. How Does the", "Bethe–Salpeter", "Equation Build the", "Amplitude?"], part: 3, needs: [3, 9, 12], neededBy: [14, 15, 24], see: [16, 27] },
  { n: 14, title: "Decay Chains, Rescattering and Non-Resonant Background", lines: ["14. Decay Chains,", "Rescattering and", "Non-Resonant", "Background"], part: 3, needs: [3, 9, 11, 13], neededBy: [16, 19, 21, 23], see: [1, 15, 18, 20, 24, 27] },
  { n: 15, title: "What Are Quantum Fields, Wave Functions and Kernels?", lines: ["15. What Are", "Quantum Fields,", "Wave Functions and", "Kernels?"], part: 4, needs: [7, 8, 13], neededBy: [16], see: [14, 18] },
  { n: 16, title: "How Does Field Theory Give the Resonance Propagator?", lines: ["16. How Does Field", "Theory Give the", "Resonance", "Propagator?"], part: 4, needs: [12, 14, 15], neededBy: [17, 18, 19, 23, 24], see: [1, 2, 4, 8, 9, 13, 26, 27] },
  { n: 17, title: "How Do Phase Space and Barrier Factors Shape the Width?", lines: ["17. How Do Phase", "Space and Barrier", "Factors Shape the", "Width?"], part: 4, needs: [10, 16], neededBy: [18], see: [4, 12, 20, 21, 26] },
  { n: 18, title: "Coupled Channels and the K-Matrix", lines: ["18. Coupled", "Channels and the K-", "Matrix"], part: 4, needs: [16, 17], neededBy: [], see: [14, 15, 19, 23, 26, 27] },
  { n: 19, title: "Projecting a Chain Out of the Bethe–Salpeter Equation", lines: ["19. Projecting a", "Chain Out of the", "Bethe–Salpeter", "Equation"], part: 5, needs: [6, 7, 11, 14, 16], neededBy: [20, 21], see: [3, 8, 18] },
  { n: 20, title: "Partial Waves and Helicity Couplings", lines: ["20. Partial Waves", "and Helicity", "Couplings"], part: 5, needs: [6, 7, 9, 10, 19], neededBy: [21], see: [1, 3, 5, 14, 17, 26] },
  { n: 21, title: "Frames, Angles and the Chain Amplitude", lines: ["21. Frames, Angles", "and the Chain", "Amplitude"], part: 5, needs: [6, 14, 19, 20], neededBy: [22, 23], see: [1, 3, 5, 17, 24] },
  { n: 22, title: "Why Can Different Chains Not Simply Be Added?", lines: ["22. Why Can", "Different Chains", "Not Simply Be", "Added?"], part: 5, needs: [6, 7, 21], neededBy: [23], see: [1, 5, 26, 27] },
  { n: 23, title: "How Do All Parts Form the Full Amplitude?", lines: ["23. How Do All Parts", "Form the Full", "Amplitude?"], part: 6, needs: [14, 16, 21, 22], neededBy: [24, 25, 26, 27], see: [1, 2, 3, 18] },
  { n: 24, title: "How Does a Production Process Contain a Decay?", lines: ["24. How Does a", "Production Process", "Contain a Decay?"], part: 6, needs: [6, 7, 13, 16, 23], neededBy: [25], see: [2, 3, 5, 14, 21, 26] },
  { n: 25, title: "How Does the Amplitude Become an Intensity and a Fit?", lines: ["25. How Does the", "Amplitude Become", "an Intensity and a", "Fit?"], part: 6, needs: [11, 23, 24], neededBy: [], see: [2, 7, 26, 27] },
  { n: 26, title: "Conventions for Reproducing an Amplitude", lines: ["26. Conventions for", "Reproducing an", "Amplitude"], part: 6, needs: [23], neededBy: [], see: [1, 5, 7, 12, 16, 17, 18, 20, 22, 24, 25] },
  { n: 27, title: "What Does This Model Not Cover?", lines: ["27. What Does This", "Model Not Cover?"], part: 6, needs: [23], neededBy: [], see: [13, 14, 16, 18, 22, 25] },
];
// The reading paths of the outline: the cards that are relevant for a purpose, in the order of their numbers (the lines that lead from each card to the next are in FAQ_LAYOUTS).
export const FAQ_PATHS = [
  { key: 'apply', label: 'Apply', cards: [1, 2, 3, 14, 16, 21, 23, 25, 26] },
  { key: 'derive', label: 'Derive', cards: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 24] },
  { key: 'implement', label: 'Implement', cards: [4, 5, 6, 7, 10, 16, 17, 20, 21, 22, 24, 26, 27] },
];
// The layouts of the map. size: the size of the map; bars: the bars of the parts (in the layout columns with the title wrapped to `lines`); cards: position and size of every card;
// routes: the lines of a selected card, "need" for the cards it needs and "see" for its "see also" cards (SVG path data, the end carries the arrowhead; `card` is the related card)
// and the shared stretches of the "see also" lines (trunk); paths: the lines of a reading path, from each card to the next one.
export const FAQ_LAYOUTS = {
  tall: {
    size: { width: 1020, height: 1250 },
    bars: [
      { part: 0, x: 80, y: 20, w: 500, h: 30, title: "Part 0: Overview" },
      { part: 1, x: 80, y: 190, w: 500, h: 30, title: "Part I: Kinematics and Reference Frames" },
      { part: 2, x: 80, y: 360, w: 860, h: 30, title: "Part II: States with Spin" },
      { part: 3, x: 80, y: 530, w: 500, h: 30, title: "Part III: From the S-Matrix to Decay Chains" },
      { part: 4, x: 80, y: 700, w: 680, h: 30, title: "Part IV: The Resonance Propagator" },
      { part: 5, x: 80, y: 870, w: 680, h: 30, title: "Part V: Decay Amplitudes from Chains" },
      { part: 6, x: 80, y: 1040, w: 860, h: 30, title: "Part VI: The Model" },
    ],
    cards: {
      1: { x: 80, y: 70, w: 140, h: 80 },
      2: { x: 260, y: 70, w: 140, h: 80 },
      3: { x: 440, y: 70, w: 140, h: 80 },
      4: { x: 80, y: 240, w: 140, h: 80 },
      5: { x: 260, y: 240, w: 140, h: 80 },
      6: { x: 440, y: 240, w: 140, h: 80 },
      7: { x: 80, y: 410, w: 140, h: 80 },
      8: { x: 260, y: 410, w: 140, h: 80 },
      9: { x: 440, y: 410, w: 140, h: 80 },
      10: { x: 620, y: 410, w: 140, h: 80 },
      11: { x: 800, y: 410, w: 140, h: 80 },
      12: { x: 80, y: 580, w: 140, h: 80 },
      13: { x: 260, y: 580, w: 140, h: 80 },
      14: { x: 440, y: 580, w: 140, h: 80 },
      15: { x: 80, y: 750, w: 140, h: 80 },
      16: { x: 260, y: 750, w: 140, h: 80 },
      17: { x: 440, y: 750, w: 140, h: 80 },
      18: { x: 620, y: 750, w: 140, h: 80 },
      19: { x: 80, y: 920, w: 140, h: 80 },
      20: { x: 260, y: 920, w: 140, h: 80 },
      21: { x: 440, y: 920, w: 140, h: 80 },
      22: { x: 620, y: 920, w: 140, h: 80 },
      23: { x: 80, y: 1090, w: 140, h: 80 },
      24: { x: 260, y: 1090, w: 140, h: 80 },
      25: { x: 440, y: 1090, w: 140, h: 80 },
      26: { x: 620, y: 1090, w: 140, h: 80 },
      27: { x: 800, y: 1090, w: 140, h: 80 },
    },
    routes: {
      1: {
        need: [
        ],
        see: [
          { card: 20, from: 1, to: 20, d: "M150 150 L150 230 L250 230 L250 930 L260 930" },
          { card: 23, from: 1, to: 23, d: "M150 150 L150 230 L250 230 L250 1080 L210 1080 L210 1090" },
          { card: 7, from: 1, to: 7, d: "M150 150 L150 230 L250 230 L250 420 L220 420" },
          { card: 26, from: 1, to: 26, d: "M150 150 L150 230 L250 230 L250 1080 L630 1080 L630 1090" },
          { card: 21, from: 1, to: 21, d: "M150 150 L150 230 L250 230 L250 1080 L450 1080 L450 1000" },
          { card: 16, from: 1, to: 16, d: "M150 150 L150 230 L250 230 L250 760 L260 760" },
          { card: 22, from: 1, to: 22, d: "M150 150 L150 230 L250 230 L250 1080 L630 1080 L630 1000" },
          { card: 14, from: 1, to: 14, d: "M150 150 L150 230 L250 230 L250 570 L450 570 L450 580" },
        ],
        trunk: ["M150 150 L150 230 L250 230 L250 1080 L630 1080"],
      },
      2: {
        need: [
        ],
        see: [
          { card: 3, from: 2, to: 3, d: "M330 150 L330 160 L450 160 L450 150" },
          { card: 16, from: 2, to: 16, d: "M330 150 L330 160 L410 160 L410 760 L400 760" },
          { card: 12, from: 2, to: 12, d: "M330 150 L330 160 L410 160 L410 570 L210 570 L210 580" },
          { card: 11, from: 2, to: 11, d: "M330 150 L330 160 L410 160 L410 400 L810 400 L810 410" },
          { card: 24, from: 2, to: 24, d: "M330 150 L330 160 L410 160 L410 1100 L400 1100" },
          { card: 23, from: 2, to: 23, d: "M330 150 L330 160 L410 160 L410 1080 L210 1080 L210 1090" },
          { card: 25, from: 2, to: 25, d: "M330 150 L330 160 L410 160 L410 1100 L440 1100" },
        ],
        trunk: ["M330 150 L330 160 L410 160 L410 1100"],
      },
      3: {
        need: [
        ],
        see: [
          { card: 2, from: 3, to: 2, d: "M510 150 L510 160 L390 160 L390 150" },
          { card: 24, from: 3, to: 24, d: "M510 150 L510 160 L410 160 L410 1080 L390 1080 L390 1090" },
          { card: 23, from: 3, to: 23, d: "M510 150 L510 160 L410 160 L410 1080 L210 1080 L210 1090" },
          { card: 19, from: 3, to: 19, d: "M510 150 L510 160 L410 160 L410 1080 L210 1080 L210 1000" },
          { card: 20, from: 3, to: 20, d: "M510 150 L510 160 L410 160 L410 930 L400 930" },
          { card: 21, from: 3, to: 21, d: "M510 150 L510 160 L410 160 L410 930 L440 930" },
        ],
        trunk: ["M210 1080 L410 1080 L410 160 L510 160 L510 150"],
      },
      4: {
        need: [
        ],
        see: [
          { card: 17, from: 4, to: 17, d: "M150 320 L150 350 L430 350 L430 760 L440 760" },
          { card: 16, from: 4, to: 16, d: "M150 320 L150 350 L430 350 L430 760 L400 760" },
        ],
        trunk: ["M150 320 L150 350 L430 350 L430 760"],
      },
      5: {
        need: [
        ],
        see: [
          { card: 24, from: 5, to: 24, d: "M330 320 L330 400 L410 400 L410 1100 L400 1100" },
          { card: 26, from: 5, to: 26, d: "M330 320 L330 400 L410 400 L410 1080 L630 1080 L630 1090" },
          { card: 20, from: 5, to: 20, d: "M330 320 L330 400 L410 400 L410 930 L400 930" },
          { card: 21, from: 5, to: 21, d: "M330 320 L330 400 L410 400 L410 930 L440 930" },
          { card: 22, from: 5, to: 22, d: "M330 320 L330 400 L410 400 L410 1080 L630 1080 L630 1000" },
        ],
        trunk: ["M330 320 L330 400 L410 400 L410 1080 L630 1080"],
      },
      6: {
        need: [
          { card: 5, from: 5, to: 6, d: "M330 320 L330 330 L450 330 L450 320" },
          { card: 4, from: 4, to: 6, d: "M150 320 L150 340 L460 340 L460 320" },
        ],
        see: [
          { card: 9, from: 6, to: 9, d: "M510 320 L510 410" },
        ],
        trunk: [],
      },
      7: {
        need: [
          { card: 6, from: 6, to: 7, d: "M510 320 L510 400 L210 400 L210 410" },
          { card: 5, from: 5, to: 7, d: "M330 320 L330 350 L200 350 L200 410" },
        ],
        see: [
          { card: 26, from: 7, to: 26, d: "M150 490 L150 520 L610 520 L610 1100 L620 1100" },
          { card: 25, from: 7, to: 25, d: "M150 490 L150 520 L610 520 L610 1100 L580 1100" },
          { card: 1, from: 7, to: 1, d: "M150 490 L150 500 L70 500 L70 140 L80 140" },
        ],
        trunk: ["M150 490 L150 520 L610 520 L610 1100"],
      },
      8: {
        need: [
          { card: 4, from: 4, to: 8, d: "M150 320 L150 400 L270 400 L270 410" },
          { card: 7, from: 7, to: 8, d: "M150 490 L150 500 L270 500 L270 490" },
        ],
        see: [
          { card: 19, from: 8, to: 19, d: "M330 490 L330 570 L230 570 L230 930 L220 930" },
          { card: 16, from: 8, to: 16, d: "M330 490 L330 570 L230 570 L230 760 L260 760" },
        ],
        trunk: ["M230 760 L230 570 L330 570 L330 490"],
      },
      9: {
        need: [
          { card: 8, from: 8, to: 9, d: "M330 490 L330 500 L450 500 L450 490" },
          { card: 4, from: 4, to: 9, d: "M150 320 L150 400 L450 400 L450 410" },
        ],
        see: [
          { card: 6, from: 9, to: 6, d: "M510 490 L510 500 L590 500 L590 310 L580 310" },
          { card: 16, from: 9, to: 16, d: "M510 490 L510 570 L410 570 L410 760 L400 760" },
        ],
        trunk: ["M510 490 L510 500"],
      },
      10: {
        need: [
          { card: 9, from: 9, to: 10, d: "M510 490 L510 500 L630 500 L630 490" },
        ],
        see: [
        ],
        trunk: [],
      },
      11: {
        need: [
          { card: 10, from: 10, to: 11, d: "M690 490 L690 500 L810 500 L810 490" },
        ],
        see: [
          { card: 2, from: 11, to: 2, d: "M870 490 L870 510 L410 510 L410 140 L400 140" },
        ],
        trunk: [],
      },
      12: {
        need: [
          { card: 10, from: 10, to: 12, d: "M690 490 L690 570 L210 570 L210 580" },
          { card: 8, from: 8, to: 12, d: "M330 490 L330 520 L200 520 L200 580" },
        ],
        see: [
          { card: 2, from: 12, to: 2, d: "M150 660 L150 670 L70 670 L70 160 L270 160 L270 150" },
          { card: 17, from: 12, to: 17, d: "M150 660 L150 740 L450 740 L450 750" },
          { card: 26, from: 12, to: 26, d: "M150 660 L150 740 L610 740 L610 1100 L620 1100" },
        ],
        trunk: ["M150 660 L150 740 L450 740"],
      },
      13: {
        need: [
          { card: 12, from: 12, to: 13, d: "M150 660 L150 670 L270 670 L270 660" },
          { card: 9, from: 9, to: 13, d: "M510 490 L510 570 L390 570 L390 580" },
          { card: 3, from: 3, to: 13, d: "M510 150 L510 230 L410 230 L410 520 L380 520 L380 580" },
        ],
        see: [
          { card: 16, from: 13, to: 16, d: "M330 660 L330 750" },
          { card: 27, from: 13, to: 27, d: "M330 660 L330 740 L790 740 L790 1100 L800 1100" },
        ],
        trunk: ["M330 660 L330 740"],
      },
      14: {
        need: [
          { card: 9, from: 9, to: 14, d: "M510 490 L510 580" },
          { card: 13, from: 13, to: 14, d: "M330 660 L330 670 L450 670 L450 660" },
          { card: 3, from: 3, to: 14, d: "M510 150 L510 180 L590 180 L590 590 L580 590" },
          { card: 11, from: 11, to: 14, d: "M870 490 L870 600 L580 600" },
        ],
        see: [
          { card: 18, from: 14, to: 18, d: "M510 660 L510 740 L630 740 L630 750" },
          { card: 20, from: 14, to: 20, d: "M510 660 L510 740 L410 740 L410 930 L400 930" },
          { card: 15, from: 14, to: 15, d: "M510 660 L510 740 L210 740 L210 750" },
          { card: 24, from: 14, to: 24, d: "M510 660 L510 740 L410 740 L410 1100 L400 1100" },
          { card: 1, from: 14, to: 1, d: "M510 660 L510 740 L230 740 L230 140 L220 140" },
          { card: 27, from: 14, to: 27, d: "M510 660 L510 740 L410 740 L410 1080 L810 1080 L810 1090" },
        ],
        trunk: ["M230 740 L410 740", "M410 740 L510 740 L510 660", "M410 740 L410 1080"],
      },
      15: {
        need: [
          { card: 7, from: 7, to: 15, d: "M150 490 L150 520 L70 520 L70 760 L80 760" },
          { card: 13, from: 13, to: 15, d: "M330 660 L330 740 L210 740 L210 750" },
          { card: 8, from: 8, to: 15, d: "M330 490 L330 570 L230 570 L230 690 L200 690 L200 750" },
        ],
        see: [
          { card: 14, from: 15, to: 14, d: "M150 830 L150 840 L430 840 L430 650 L440 650" },
          { card: 18, from: 15, to: 18, d: "M150 830 L150 840 L630 840 L630 830" },
        ],
        trunk: ["M150 830 L150 840 L430 840"],
      },
      16: {
        need: [
          { card: 12, from: 12, to: 16, d: "M150 660 L150 740 L270 740 L270 750" },
          { card: 15, from: 15, to: 16, d: "M150 830 L150 840 L270 840 L270 830" },
          { card: 14, from: 14, to: 16, d: "M510 660 L510 740 L390 740 L390 750" },
        ],
        see: [
          { card: 27, from: 16, to: 27, d: "M330 830 L330 860 L790 860 L790 1100 L800 1100" },
          { card: 26, from: 16, to: 26, d: "M330 830 L330 860 L790 860 L790 1100 L760 1100" },
          { card: 9, from: 16, to: 9, d: "M330 830 L330 860 L590 860 L590 500 L570 500 L570 490" },
          { card: 8, from: 16, to: 8, d: "M330 830 L330 860 L590 860 L590 500 L390 500 L390 490" },
          { card: 13, from: 16, to: 13, d: "M330 830 L330 860 L590 860 L590 500 L390 500 L390 580" },
          { card: 2, from: 16, to: 2, d: "M330 830 L330 860 L590 860 L590 500 L410 500 L410 330 L230 330 L230 140 L260 140" },
          { card: 4, from: 16, to: 4, d: "M330 830 L330 860 L590 860 L590 500 L410 500 L410 330 L230 330 L230 310 L220 310" },
          { card: 1, from: 16, to: 1, d: "M330 830 L330 860 L590 860 L590 500 L410 500 L410 330 L230 330 L230 140 L220 140" },
        ],
        trunk: ["M230 140 L230 330 L410 330 L410 500", "M330 830 L330 860 L590 860", "M390 500 L410 500", "M410 500 L590 500 L590 860", "M590 860 L790 860 L790 1100"],
      },
      17: {
        need: [
          { card: 16, from: 16, to: 17, d: "M330 830 L330 840 L450 840 L450 830" },
          { card: 10, from: 10, to: 17, d: "M690 490 L690 740 L570 740 L570 750" },
        ],
        see: [
          { card: 21, from: 17, to: 21, d: "M510 830 L510 920" },
          { card: 20, from: 17, to: 20, d: "M510 830 L510 910 L390 910 L390 920" },
          { card: 26, from: 17, to: 26, d: "M510 830 L510 910 L610 910 L610 1100 L620 1100" },
          { card: 12, from: 17, to: 12, d: "M510 830 L510 910 L230 910 L230 650 L220 650" },
          { card: 4, from: 17, to: 4, d: "M510 830 L510 910 L230 910 L230 310 L220 310" },
        ],
        trunk: ["M230 650 L230 910 L510 910 L510 830"],
      },
      18: {
        need: [
          { card: 17, from: 17, to: 18, d: "M510 830 L510 840 L630 840 L630 830" },
          { card: 16, from: 16, to: 18, d: "M330 830 L330 850 L640 850 L640 830" },
        ],
        see: [
          { card: 26, from: 18, to: 26, d: "M690 830 L690 860 L770 860 L770 1100 L760 1100" },
          { card: 14, from: 18, to: 14, d: "M690 830 L690 860 L770 860 L770 670 L570 670 L570 660" },
          { card: 27, from: 18, to: 27, d: "M690 830 L690 860 L770 860 L770 1100 L800 1100" },
          { card: 15, from: 18, to: 15, d: "M690 830 L690 860 L770 860 L770 670 L230 670 L230 760 L220 760" },
          { card: 19, from: 18, to: 19, d: "M690 830 L690 860 L770 860 L770 670 L230 670 L230 930 L220 930" },
          { card: 23, from: 18, to: 23, d: "M690 830 L690 860 L770 860 L770 670 L230 670 L230 1100 L220 1100" },
        ],
        trunk: ["M230 930 L230 670 L770 670 L770 860", "M690 830 L690 860 L770 860", "M770 860 L770 1100"],
      },
      19: {
        need: [
          { card: 6, from: 6, to: 19, d: "M510 320 L510 350 L230 350 L230 930 L220 930" },
          { card: 7, from: 7, to: 19, d: "M150 490 L150 520 L70 520 L70 930 L80 930" },
          { card: 14, from: 14, to: 19, d: "M510 660 L510 690 L240 690 L240 940 L220 940" },
          { card: 16, from: 16, to: 19, d: "M330 830 L330 910 L250 910 L250 950 L220 950" },
          { card: 11, from: 11, to: 19, d: "M870 490 L870 1020 L110 1020 L110 1000" },
        ],
        see: [
          { card: 3, from: 19, to: 3, d: "M150 1000 L150 1010 L590 1010 L590 140 L580 140" },
          { card: 18, from: 19, to: 18, d: "M150 1000 L150 1010 L590 1010 L590 820 L620 820" },
          { card: 8, from: 19, to: 8, d: "M150 1000 L150 1010 L590 1010 L590 500 L390 500 L390 490" },
        ],
        trunk: ["M150 1000 L150 1010 L590 1010 L590 500"],
      },
      20: {
        need: [
          { card: 10, from: 10, to: 20, d: "M690 490 L690 520 L410 520 L410 930 L400 930" },
          { card: 6, from: 6, to: 20, d: "M510 320 L510 350 L250 350 L250 930 L260 930" },
          { card: 7, from: 7, to: 20, d: "M150 490 L150 570 L240 570 L240 940 L260 940" },
          { card: 9, from: 9, to: 20, d: "M510 490 L510 570 L420 570 L420 940 L400 940" },
          { card: 19, from: 19, to: 20, d: "M150 1000 L150 1010 L270 1010 L270 1000" },
        ],
        see: [
          { card: 1, from: 20, to: 1, d: "M330 1000 L330 1020 L70 1020 L70 160 L90 160 L90 150" },
          { card: 3, from: 20, to: 3, d: "M330 1000 L330 1020 L70 1020 L70 160 L450 160 L450 150" },
          { card: 5, from: 20, to: 5, d: "M330 1000 L330 1020 L70 1020 L70 160 L270 160 L270 240" },
          { card: 26, from: 20, to: 26, d: "M330 1000 L330 1080 L630 1080 L630 1090" },
          { card: 14, from: 20, to: 14, d: "M330 1000 L330 1080 L430 1080 L430 650 L440 650" },
          { card: 17, from: 20, to: 17, d: "M330 1000 L330 1080 L430 1080 L430 820 L440 820" },
        ],
        trunk: ["M270 160 L70 160 L70 1020 L330 1020", "M330 1000 L330 1020", "M330 1020 L330 1080 L430 1080 L430 820"],
      },
      21: {
        need: [
          { card: 14, from: 14, to: 21, d: "M510 660 L510 740 L430 740 L430 930 L440 930" },
          { card: 19, from: 19, to: 21, d: "M150 1000 L150 1020 L460 1020 L460 1000" },
          { card: 6, from: 6, to: 21, d: "M510 320 L510 400 L420 400 L420 940 L440 940" },
          { card: 20, from: 20, to: 21, d: "M330 1000 L330 1010 L450 1010 L450 1000" },
        ],
        see: [
          { card: 17, from: 21, to: 17, d: "M510 1000 L510 1010 L590 1010 L590 820 L580 820" },
          { card: 1, from: 21, to: 1, d: "M510 1000 L510 1010 L590 1010 L590 160 L210 160 L210 150" },
          { card: 5, from: 21, to: 5, d: "M510 1000 L510 1010 L590 1010 L590 160 L390 160 L390 240" },
          { card: 3, from: 21, to: 3, d: "M510 1000 L510 1010 L590 1010 L590 160 L570 160 L570 150" },
          { card: 24, from: 21, to: 24, d: "M510 1000 L510 1080 L390 1080 L390 1090" },
        ],
        trunk: ["M390 160 L590 160 L590 1010 L510 1010 L510 1000"],
      },
      22: {
        need: [
          { card: 6, from: 6, to: 22, d: "M510 320 L510 400 L610 400 L610 930 L620 930" },
          { card: 7, from: 7, to: 22, d: "M150 490 L150 520 L600 520 L600 940 L620 940" },
          { card: 21, from: 21, to: 22, d: "M510 1000 L510 1010 L630 1010 L630 1000" },
        ],
        see: [
          { card: 26, from: 22, to: 26, d: "M690 1000 L690 1090" },
          { card: 1, from: 22, to: 1, d: "M690 1000 L690 1020 L70 1020 L70 140 L80 140" },
          { card: 5, from: 22, to: 5, d: "M690 1000 L690 1020 L70 1020 L70 330 L270 330 L270 320" },
          { card: 27, from: 22, to: 27, d: "M690 1000 L690 1080 L810 1080 L810 1090" },
        ],
        trunk: ["M70 330 L70 1020 L690 1020", "M690 1000 L690 1020", "M690 1020 L690 1080"],
      },
      23: {
        need: [
          { card: 14, from: 14, to: 23, d: "M510 660 L510 690 L230 690 L230 1100 L220 1100" },
          { card: 16, from: 16, to: 23, d: "M330 830 L330 910 L240 910 L240 1110 L220 1110" },
          { card: 21, from: 21, to: 23, d: "M510 1000 L510 1030 L250 1030 L250 1120 L220 1120" },
          { card: 22, from: 22, to: 23, d: "M690 1000 L690 1080 L770 1080 L770 1190 L110 1190 L110 1170" },
        ],
        see: [
          { card: 18, from: 23, to: 18, d: "M150 1170 L150 1180 L610 1180 L610 820 L620 820" },
          { card: 1, from: 23, to: 1, d: "M150 1170 L150 1180 L610 1180 L610 160 L210 160 L210 150" },
          { card: 2, from: 23, to: 2, d: "M150 1170 L150 1180 L610 1180 L610 160 L390 160 L390 150" },
          { card: 3, from: 23, to: 3, d: "M150 1170 L150 1180 L610 1180 L610 160 L570 160 L570 150" },
        ],
        trunk: ["M150 1170 L150 1180 L610 1180 L610 160 L390 160"],
      },
      24: {
        need: [
          { card: 6, from: 6, to: 24, d: "M510 320 L510 400 L420 400 L420 1110 L400 1110" },
          { card: 23, from: 23, to: 24, d: "M150 1170 L150 1180 L270 1180 L270 1170" },
          { card: 13, from: 13, to: 24, d: "M330 660 L330 740 L250 740 L250 1100 L260 1100" },
          { card: 7, from: 7, to: 24, d: "M150 490 L150 570 L240 570 L240 1110 L260 1110" },
          { card: 16, from: 16, to: 24, d: "M330 830 L330 910 L410 910 L410 1100 L400 1100" },
        ],
        see: [
          { card: 26, from: 24, to: 26, d: "M330 1170 L330 1180 L630 1180 L630 1170" },
          { card: 3, from: 24, to: 3, d: "M330 1170 L330 1180 L590 1180 L590 140 L580 140" },
          { card: 14, from: 24, to: 14, d: "M330 1170 L330 1180 L590 1180 L590 650 L580 650" },
          { card: 5, from: 24, to: 5, d: "M330 1170 L330 1180 L590 1180 L590 230 L390 230 L390 240" },
          { card: 2, from: 24, to: 2, d: "M330 1170 L330 1180 L590 1180 L590 230 L390 230 L390 150" },
          { card: 21, from: 24, to: 21, d: "M330 1170 L330 1180 L590 1180 L590 990 L580 990" },
        ],
        trunk: ["M330 1170 L330 1180 L590 1180 L590 230 L390 230"],
      },
      25: {
        need: [
          { card: 24, from: 24, to: 25, d: "M330 1170 L330 1180 L450 1180 L450 1170" },
          { card: 23, from: 23, to: 25, d: "M150 1170 L150 1190 L460 1190 L460 1170" },
          { card: 11, from: 11, to: 25, d: "M870 490 L870 1080 L570 1080 L570 1090" },
        ],
        see: [
          { card: 26, from: 25, to: 26, d: "M510 1170 L510 1180 L630 1180 L630 1170" },
          { card: 27, from: 25, to: 27, d: "M510 1170 L510 1180 L810 1180 L810 1170" },
          { card: 7, from: 25, to: 7, d: "M510 1170 L510 1200 L70 1200 L70 480 L80 480" },
          { card: 2, from: 25, to: 2, d: "M510 1170 L510 1200 L70 1200 L70 160 L270 160 L270 150" },
        ],
        trunk: ["M70 480 L70 1200 L510 1200 L510 1180", "M510 1170 L510 1180", "M510 1180 L630 1180"],
      },
      26: {
        need: [
          { card: 23, from: 23, to: 26, d: "M150 1170 L150 1190 L730 1190 L730 1170" },
        ],
        see: [
          { card: 16, from: 26, to: 16, d: "M690 1170 L690 1180 L410 1180 L410 820 L400 820" },
          { card: 17, from: 26, to: 17, d: "M690 1170 L690 1180 L410 1180 L410 820 L440 820" },
          { card: 20, from: 26, to: 20, d: "M690 1170 L690 1180 L410 1180 L410 990 L400 990" },
          { card: 7, from: 26, to: 7, d: "M690 1170 L690 1180 L410 1180 L410 500 L210 500 L210 490" },
          { card: 1, from: 26, to: 1, d: "M690 1170 L690 1180 L410 1180 L410 500 L230 500 L230 140 L220 140" },
          { card: 24, from: 26, to: 24, d: "M690 1170 L690 1180 L410 1180 L410 1160 L400 1160" },
          { card: 5, from: 26, to: 5, d: "M690 1170 L690 1180 L410 1180 L410 500 L230 500 L230 310 L260 310" },
          { card: 18, from: 26, to: 18, d: "M690 1170 L690 1180 L410 1180 L410 840 L630 840 L630 830" },
          { card: 22, from: 26, to: 22, d: "M690 1170 L690 1180 L410 1180 L410 840 L630 840 L630 920" },
          { card: 12, from: 26, to: 12, d: "M690 1170 L690 1180 L410 1180 L410 500 L210 500 L210 580" },
          { card: 25, from: 26, to: 25, d: "M690 1170 L690 1180 L570 1180 L570 1170" },
        ],
        trunk: ["M210 500 L230 500", "M230 310 L230 500", "M230 500 L410 500 L410 840", "M410 840 L410 1180 L690 1180 L690 1170", "M410 840 L630 840"],
      },
      27: {
        need: [
          { card: 23, from: 23, to: 27, d: "M150 1170 L150 1190 L910 1190 L910 1170" },
        ],
        see: [
          { card: 14, from: 27, to: 14, d: "M870 1170 L870 1180 L590 1180 L590 670 L570 670 L570 660" },
          { card: 18, from: 27, to: 18, d: "M870 1170 L870 1180 L590 1180 L590 820 L620 820" },
          { card: 22, from: 27, to: 22, d: "M870 1170 L870 1180 L590 1180 L590 990 L620 990" },
          { card: 13, from: 27, to: 13, d: "M870 1170 L870 1180 L590 1180 L590 670 L390 670 L390 660" },
          { card: 25, from: 27, to: 25, d: "M870 1170 L870 1180 L590 1180 L590 1160 L580 1160" },
          { card: 16, from: 27, to: 16, d: "M870 1170 L870 1180 L590 1180 L590 670 L390 670 L390 750" },
        ],
        trunk: ["M390 670 L590 670 L590 1180 L870 1180 L870 1170"],
      },
    },
    paths: {
      apply: [
        { card: 1, from: 1, to: 2, d: "M150 150 L150 160 L270 160 L270 150" },
        { card: 2, from: 2, to: 3, d: "M330 150 L330 160 L450 160 L450 150" },
        { card: 25, from: 25, to: 26, d: "M510 1170 L510 1180 L630 1180 L630 1170" },
        { card: 14, from: 14, to: 16, d: "M510 660 L510 740 L390 740 L390 750" },
        { card: 16, from: 16, to: 21, d: "M330 830 L330 910 L450 910 L450 920" },
        { card: 23, from: 23, to: 25, d: "M150 1170 L150 1180 L450 1180 L450 1170" },
        { card: 3, from: 3, to: 14, d: "M510 150 L510 180 L590 180 L590 590 L580 590" },
        { card: 21, from: 21, to: 23, d: "M510 1000 L510 1080 L210 1080 L210 1090" },
      ],
      derive: [
        { card: 4, from: 4, to: 5, d: "M150 320 L150 330 L270 330 L270 320" },
        { card: 5, from: 5, to: 6, d: "M330 320 L330 330 L450 330 L450 320" },
        { card: 7, from: 7, to: 8, d: "M150 490 L150 500 L270 500 L270 490" },
        { card: 8, from: 8, to: 9, d: "M330 490 L330 500 L450 500 L450 490" },
        { card: 9, from: 9, to: 10, d: "M510 490 L510 500 L630 500 L630 490" },
        { card: 10, from: 10, to: 11, d: "M690 490 L690 500 L810 500 L810 490" },
        { card: 12, from: 12, to: 13, d: "M150 660 L150 670 L270 670 L270 660" },
        { card: 13, from: 13, to: 14, d: "M330 660 L330 670 L450 670 L450 660" },
        { card: 15, from: 15, to: 16, d: "M150 830 L150 840 L270 840 L270 830" },
        { card: 16, from: 16, to: 17, d: "M330 830 L330 840 L450 840 L450 830" },
        { card: 17, from: 17, to: 18, d: "M510 830 L510 840 L630 840 L630 830" },
        { card: 19, from: 19, to: 20, d: "M150 1000 L150 1010 L270 1010 L270 1000" },
        { card: 20, from: 20, to: 21, d: "M330 1000 L330 1010 L450 1010 L450 1000" },
        { card: 21, from: 21, to: 22, d: "M510 1000 L510 1010 L630 1010 L630 1000" },
        { card: 6, from: 6, to: 7, d: "M510 320 L510 400 L210 400 L210 410" },
        { card: 14, from: 14, to: 15, d: "M510 660 L510 740 L210 740 L210 750" },
        { card: 22, from: 22, to: 24, d: "M690 1000 L690 1080 L390 1080 L390 1090" },
        { card: 18, from: 18, to: 19, d: "M690 830 L690 910 L210 910 L210 920" },
        { card: 11, from: 11, to: 12, d: "M870 490 L870 570 L210 570 L210 580" },
      ],
      implement: [
        { card: 4, from: 4, to: 5, d: "M150 320 L150 330 L270 330 L270 320" },
        { card: 5, from: 5, to: 6, d: "M330 320 L330 330 L450 330 L450 320" },
        { card: 16, from: 16, to: 17, d: "M330 830 L330 840 L450 840 L450 830" },
        { card: 20, from: 20, to: 21, d: "M330 1000 L330 1010 L450 1010 L450 1000" },
        { card: 21, from: 21, to: 22, d: "M510 1000 L510 1010 L630 1010 L630 1000" },
        { card: 26, from: 26, to: 27, d: "M690 1170 L690 1180 L810 1180 L810 1170" },
        { card: 17, from: 17, to: 20, d: "M510 830 L510 910 L390 910 L390 920" },
        { card: 24, from: 24, to: 26, d: "M330 1170 L330 1180 L630 1180 L630 1170" },
        { card: 6, from: 6, to: 7, d: "M510 320 L510 400 L210 400 L210 410" },
        { card: 22, from: 22, to: 24, d: "M690 1000 L690 1080 L390 1080 L390 1090" },
        { card: 7, from: 7, to: 10, d: "M150 490 L150 500 L630 500 L630 490" },
        { card: 10, from: 10, to: 16, d: "M690 490 L690 740 L390 740 L390 750" },
      ],
    },
  },
  columns: {
    size: { width: 1300, height: 720 },
    bars: [
      { part: 0, x: 40, y: 20, w: 140, h: 60, title: "Part 0: Overview", lines: ["Part 0: Overview"] },
      { part: 1, x: 220, y: 20, w: 140, h: 60, title: "Part I: Kinematics and Reference Frames", lines: ["Part I: Kinematics", "and Reference", "Frames"] },
      { part: 2, x: 400, y: 20, w: 140, h: 60, title: "Part II: States with Spin", lines: ["Part II: States with", "Spin"] },
      { part: 3, x: 580, y: 20, w: 140, h: 60, title: "Part III: From the S-Matrix to Decay Chains", lines: ["Part III: From the", "S-Matrix to Decay", "Chains"] },
      { part: 4, x: 760, y: 20, w: 140, h: 60, title: "Part IV: The Resonance Propagator", lines: ["Part IV: The", "Resonance", "Propagator"] },
      { part: 5, x: 940, y: 20, w: 140, h: 60, title: "Part V: Decay Amplitudes from Chains", lines: ["Part V: Decay", "Amplitudes from", "Chains"] },
      { part: 6, x: 1120, y: 20, w: 140, h: 60, title: "Part VI: The Model", lines: ["Part VI: The Model"] },
    ],
    cards: {
      1: { x: 40, y: 100, w: 140, h: 80 },
      2: { x: 40, y: 220, w: 140, h: 80 },
      3: { x: 40, y: 340, w: 140, h: 80 },
      4: { x: 220, y: 100, w: 140, h: 80 },
      5: { x: 220, y: 220, w: 140, h: 80 },
      6: { x: 220, y: 340, w: 140, h: 80 },
      7: { x: 400, y: 100, w: 140, h: 80 },
      8: { x: 400, y: 220, w: 140, h: 80 },
      9: { x: 400, y: 340, w: 140, h: 80 },
      10: { x: 400, y: 460, w: 140, h: 80 },
      11: { x: 400, y: 580, w: 140, h: 80 },
      12: { x: 580, y: 100, w: 140, h: 80 },
      13: { x: 580, y: 220, w: 140, h: 80 },
      14: { x: 580, y: 340, w: 140, h: 80 },
      15: { x: 760, y: 100, w: 140, h: 80 },
      16: { x: 760, y: 220, w: 140, h: 80 },
      17: { x: 760, y: 340, w: 140, h: 80 },
      18: { x: 760, y: 460, w: 140, h: 80 },
      19: { x: 940, y: 100, w: 140, h: 80 },
      20: { x: 940, y: 220, w: 140, h: 80 },
      21: { x: 940, y: 340, w: 140, h: 80 },
      22: { x: 940, y: 460, w: 140, h: 80 },
      23: { x: 1120, y: 100, w: 140, h: 80 },
      24: { x: 1120, y: 220, w: 140, h: 80 },
      25: { x: 1120, y: 340, w: 140, h: 80 },
      26: { x: 1120, y: 460, w: 140, h: 80 },
      27: { x: 1120, y: 580, w: 140, h: 80 },
    },
    routes: {
      1: {
        need: [
        ],
        see: [
          { card: 26, from: 1, to: 26, d: "M110 180 L110 210 L1110 210 L1110 470 L1120 470" },
          { card: 22, from: 1, to: 22, d: "M110 180 L110 210 L1110 210 L1110 470 L1080 470" },
          { card: 21, from: 1, to: 21, d: "M110 180 L110 210 L1110 210 L1110 350 L1080 350" },
          { card: 23, from: 1, to: 23, d: "M110 180 L110 210 L1110 210 L1110 170 L1120 170" },
          { card: 20, from: 1, to: 20, d: "M110 180 L110 210 L950 210 L950 220" },
          { card: 16, from: 1, to: 16, d: "M110 180 L110 210 L770 210 L770 220" },
          { card: 14, from: 1, to: 14, d: "M110 180 L110 210 L570 210 L570 350 L580 350" },
          { card: 7, from: 1, to: 7, d: "M110 180 L110 210 L410 210 L410 180" },
        ],
        trunk: ["M110 180 L110 210 L1110 210 L1110 470"],
      },
      2: {
        need: [
        ],
        see: [
          { card: 3, from: 2, to: 3, d: "M110 300 L110 340" },
          { card: 12, from: 2, to: 12, d: "M110 300 L110 310 L570 310 L570 170 L580 170" },
          { card: 11, from: 2, to: 11, d: "M110 300 L110 310 L390 310 L390 590 L400 590" },
          { card: 16, from: 2, to: 16, d: "M110 300 L110 310 L770 310 L770 300" },
          { card: 24, from: 2, to: 24, d: "M110 300 L110 310 L1130 310 L1130 300" },
          { card: 23, from: 2, to: 23, d: "M110 300 L110 310 L1110 310 L1110 170 L1120 170" },
          { card: 25, from: 2, to: 25, d: "M110 300 L110 310 L1130 310 L1130 340" },
        ],
        trunk: ["M110 300 L110 310 L1130 310"],
      },
      3: {
        need: [
        ],
        see: [
          { card: 2, from: 3, to: 2, d: "M110 420 L110 430 L190 430 L190 290 L180 290" },
          { card: 24, from: 3, to: 24, d: "M110 420 L110 430 L190 430 L190 310 L1110 310 L1110 290 L1120 290" },
          { card: 23, from: 3, to: 23, d: "M110 420 L110 430 L190 430 L190 310 L1110 310 L1110 170 L1120 170" },
          { card: 19, from: 3, to: 19, d: "M110 420 L110 430 L190 430 L190 310 L1110 310 L1110 170 L1080 170" },
          { card: 20, from: 3, to: 20, d: "M110 420 L110 430 L190 430 L190 310 L950 310 L950 300" },
          { card: 21, from: 3, to: 21, d: "M110 420 L110 430 L190 430 L190 310 L950 310 L950 340" },
        ],
        trunk: ["M110 420 L110 430 L190 430 L190 310 L1110 310 L1110 170"],
      },
      4: {
        need: [
        ],
        see: [
          { card: 17, from: 4, to: 17, d: "M290 180 L290 210 L750 210 L750 350 L760 350" },
          { card: 16, from: 4, to: 16, d: "M290 180 L290 210 L750 210 L750 230 L760 230" },
        ],
        trunk: ["M290 180 L290 210 L750 210 L750 230"],
      },
      5: {
        need: [
        ],
        see: [
          { card: 24, from: 5, to: 24, d: "M290 300 L290 310 L1130 310 L1130 300" },
          { card: 26, from: 5, to: 26, d: "M290 300 L290 310 L1110 310 L1110 470 L1120 470" },
          { card: 20, from: 5, to: 20, d: "M290 300 L290 310 L950 310 L950 300" },
          { card: 21, from: 5, to: 21, d: "M290 300 L290 310 L950 310 L950 340" },
          { card: 22, from: 5, to: 22, d: "M290 300 L290 310 L1110 310 L1110 470 L1080 470" },
        ],
        trunk: ["M290 300 L290 310 L1110 310 L1110 470"],
      },
      6: {
        need: [
          { card: 5, from: 5, to: 6, d: "M290 300 L290 340" },
          { card: 4, from: 4, to: 6, d: "M290 180 L290 210 L370 210 L370 350 L360 350" },
        ],
        see: [
          { card: 9, from: 6, to: 9, d: "M290 420 L290 430 L410 430 L410 420" },
        ],
        trunk: [],
      },
      7: {
        need: [
          { card: 6, from: 6, to: 7, d: "M290 420 L290 430 L390 430 L390 170 L400 170" },
          { card: 5, from: 5, to: 7, d: "M290 300 L290 310 L380 310 L380 160 L400 160" },
        ],
        see: [
          { card: 26, from: 7, to: 26, d: "M470 180 L470 210 L1110 210 L1110 470 L1120 470" },
          { card: 25, from: 7, to: 25, d: "M470 180 L470 210 L1110 210 L1110 350 L1120 350" },
          { card: 1, from: 7, to: 1, d: "M470 180 L470 210 L550 210 L550 90 L170 90 L170 100" },
        ],
        trunk: ["M470 180 L470 210 L1110 210 L1110 350"],
      },
      8: {
        need: [
          { card: 7, from: 7, to: 8, d: "M470 180 L470 220" },
          { card: 4, from: 4, to: 8, d: "M290 180 L290 210 L410 210 L410 220" },
        ],
        see: [
          { card: 16, from: 8, to: 16, d: "M470 300 L470 310 L770 310 L770 300" },
          { card: 19, from: 8, to: 19, d: "M470 300 L470 310 L930 310 L930 170 L940 170" },
        ],
        trunk: ["M470 300 L470 310 L770 310"],
      },
      9: {
        need: [
          { card: 8, from: 8, to: 9, d: "M470 300 L470 340" },
          { card: 4, from: 4, to: 9, d: "M290 180 L290 210 L390 210 L390 350 L400 350" },
        ],
        see: [
          { card: 6, from: 9, to: 6, d: "M470 420 L470 430 L350 430 L350 420" },
          { card: 16, from: 9, to: 16, d: "M470 420 L470 430 L750 430 L750 290 L760 290" },
        ],
        trunk: ["M470 420 L470 430"],
      },
      10: {
        need: [
          { card: 9, from: 9, to: 10, d: "M470 420 L470 460" },
        ],
        see: [
        ],
        trunk: [],
      },
      11: {
        need: [
          { card: 10, from: 10, to: 11, d: "M470 540 L470 580" },
        ],
        see: [
          { card: 2, from: 11, to: 2, d: "M470 660 L470 670 L190 670 L190 290 L180 290" },
        ],
        trunk: [],
      },
      12: {
        need: [
          { card: 10, from: 10, to: 12, d: "M470 540 L470 550 L570 550 L570 170 L580 170" },
          { card: 8, from: 8, to: 12, d: "M470 300 L470 310 L560 310 L560 160 L580 160" },
        ],
        see: [
          { card: 2, from: 12, to: 2, d: "M650 180 L650 210 L170 210 L170 220" },
          { card: 17, from: 12, to: 17, d: "M650 180 L650 210 L750 210 L750 350 L760 350" },
          { card: 26, from: 12, to: 26, d: "M650 180 L650 210 L750 210 L750 450 L1130 450 L1130 460" },
        ],
        trunk: ["M650 180 L650 210 L750 210 L750 350"],
      },
      13: {
        need: [
          { card: 12, from: 12, to: 13, d: "M650 180 L650 220" },
          { card: 9, from: 9, to: 13, d: "M470 420 L470 430 L570 430 L570 290 L580 290" },
          { card: 3, from: 3, to: 13, d: "M110 420 L110 430 L390 430 L390 310 L560 310 L560 280 L580 280" },
        ],
        see: [
          { card: 16, from: 13, to: 16, d: "M650 300 L650 310 L770 310 L770 300" },
          { card: 27, from: 13, to: 27, d: "M650 300 L650 310 L1110 310 L1110 590 L1120 590" },
        ],
        trunk: ["M650 300 L650 310 L770 310"],
      },
      14: {
        need: [
          { card: 9, from: 9, to: 14, d: "M470 420 L470 430 L590 430 L590 420" },
          { card: 13, from: 13, to: 14, d: "M650 300 L650 340" },
          { card: 3, from: 3, to: 14, d: "M110 420 L110 440 L600 440 L600 420" },
          { card: 11, from: 11, to: 14, d: "M470 660 L470 670 L610 670 L610 420" },
        ],
        see: [
          { card: 24, from: 14, to: 24, d: "M650 420 L650 430 L1110 430 L1110 290 L1120 290" },
          { card: 27, from: 14, to: 27, d: "M650 420 L650 430 L1110 430 L1110 590 L1120 590" },
          { card: 1, from: 14, to: 1, d: "M650 420 L650 430 L730 430 L730 190 L170 190 L170 180" },
          { card: 15, from: 14, to: 15, d: "M650 420 L650 430 L730 430 L730 190 L770 190 L770 180" },
          { card: 20, from: 14, to: 20, d: "M650 420 L650 430 L1110 430 L1110 290 L1080 290" },
          { card: 18, from: 14, to: 18, d: "M650 420 L650 430 L770 430 L770 460" },
        ],
        trunk: ["M650 420 L650 430 L730 430", "M730 190 L730 430", "M730 430 L1110 430 L1110 290"],
      },
      15: {
        need: [
          { card: 13, from: 13, to: 15, d: "M650 300 L650 310 L750 310 L750 170 L760 170" },
          { card: 8, from: 8, to: 15, d: "M470 300 L470 310 L570 310 L570 190 L740 190 L740 160 L760 160" },
          { card: 7, from: 7, to: 15, d: "M470 180 L470 190 L560 190 L560 90 L770 90 L770 100" },
        ],
        see: [
          { card: 18, from: 15, to: 18, d: "M830 180 L830 210 L910 210 L910 470 L900 470" },
          { card: 14, from: 15, to: 14, d: "M830 180 L830 210 L910 210 L910 330 L710 330 L710 340" },
        ],
        trunk: ["M830 180 L830 210 L910 210 L910 330"],
      },
      16: {
        need: [
          { card: 14, from: 14, to: 16, d: "M650 420 L650 430 L750 430 L750 290 L760 290" },
          { card: 12, from: 12, to: 16, d: "M650 180 L650 210 L770 210 L770 220" },
          { card: 15, from: 15, to: 16, d: "M830 180 L830 220" },
        ],
        see: [
          { card: 26, from: 16, to: 26, d: "M830 300 L830 330 L1110 330 L1110 470 L1120 470" },
          { card: 9, from: 16, to: 9, d: "M830 300 L830 330 L530 330 L530 340" },
          { card: 2, from: 16, to: 2, d: "M830 300 L830 330 L190 330 L190 290 L180 290" },
          { card: 1, from: 16, to: 1, d: "M830 300 L830 330 L190 330 L190 170 L180 170" },
          { card: 4, from: 16, to: 4, d: "M830 300 L830 330 L190 330 L190 170 L220 170" },
          { card: 13, from: 16, to: 13, d: "M830 300 L830 330 L710 330 L710 300" },
          { card: 8, from: 16, to: 8, d: "M830 300 L830 330 L530 330 L530 300" },
          { card: 27, from: 16, to: 27, d: "M830 300 L830 330 L1110 330 L1110 590 L1120 590" },
        ],
        trunk: ["M190 170 L190 330 L830 330", "M830 300 L830 330", "M830 330 L1110 330 L1110 470"],
      },
      17: {
        need: [
          { card: 10, from: 10, to: 17, d: "M470 540 L470 550 L750 550 L750 410 L760 410" },
          { card: 16, from: 16, to: 17, d: "M830 300 L830 340" },
        ],
        see: [
          { card: 26, from: 17, to: 26, d: "M830 420 L830 450 L1130 450 L1130 460" },
          { card: 20, from: 17, to: 20, d: "M830 420 L830 450 L930 450 L930 290 L940 290" },
          { card: 4, from: 17, to: 4, d: "M830 420 L830 450 L930 450 L930 190 L350 190 L350 180" },
          { card: 21, from: 17, to: 21, d: "M830 420 L830 450 L930 450 L930 410 L940 410" },
          { card: 12, from: 17, to: 12, d: "M830 420 L830 450 L930 450 L930 190 L710 190 L710 180" },
        ],
        trunk: ["M710 190 L930 190 L930 450 L830 450 L830 420"],
      },
      18: {
        need: [
          { card: 16, from: 16, to: 18, d: "M830 300 L830 330 L910 330 L910 470 L900 470" },
          { card: 17, from: 17, to: 18, d: "M830 420 L830 460" },
        ],
        see: [
          { card: 26, from: 18, to: 26, d: "M830 540 L830 550 L1130 550 L1130 540" },
          { card: 14, from: 18, to: 14, d: "M830 540 L830 550 L730 550 L730 410 L720 410" },
          { card: 27, from: 18, to: 27, d: "M830 540 L830 550 L1130 550 L1130 580" },
          { card: 19, from: 18, to: 19, d: "M830 540 L830 550 L930 550 L930 170 L940 170" },
          { card: 23, from: 18, to: 23, d: "M830 540 L830 550 L930 550 L930 190 L1130 190 L1130 180" },
          { card: 15, from: 18, to: 15, d: "M830 540 L830 550 L930 550 L930 170 L900 170" },
        ],
        trunk: ["M830 540 L830 550 L930 550", "M930 170 L930 550", "M930 550 L1130 550"],
      },
      19: {
        need: [
          { card: 14, from: 14, to: 19, d: "M650 420 L650 430 L930 430 L930 170 L940 170" },
          { card: 16, from: 16, to: 19, d: "M830 300 L830 310 L920 310 L920 160 L940 160" },
          { card: 7, from: 7, to: 19, d: "M470 180 L470 190 L910 190 L910 150 L940 150" },
          { card: 11, from: 11, to: 19, d: "M470 660 L470 670 L1100 670 L1100 170 L1080 170" },
          { card: 6, from: 6, to: 19, d: "M290 420 L290 430 L390 430 L390 90 L950 90 L950 100" },
        ],
        see: [
          { card: 18, from: 19, to: 18, d: "M1010 180 L1010 210 L1090 210 L1090 450 L890 450 L890 460" },
          { card: 8, from: 19, to: 8, d: "M1010 180 L1010 210 L1090 210 L1090 450 L550 450 L550 290 L540 290" },
          { card: 3, from: 19, to: 3, d: "M1010 180 L1010 210 L1090 210 L1090 450 L190 450 L190 410 L180 410" },
        ],
        trunk: ["M550 450 L1090 450 L1090 210 L1010 210 L1010 180"],
      },
      20: {
        need: [
          { card: 6, from: 6, to: 20, d: "M290 420 L290 440 L930 440 L930 290 L940 290" },
          { card: 10, from: 10, to: 20, d: "M470 540 L470 550 L920 550 L920 280 L940 280" },
          { card: 7, from: 7, to: 20, d: "M470 180 L470 210 L950 210 L950 220" },
          { card: 9, from: 9, to: 20, d: "M470 420 L470 430 L910 430 L910 270 L940 270" },
          { card: 19, from: 19, to: 20, d: "M1010 180 L1010 220" },
        ],
        see: [
          { card: 1, from: 20, to: 1, d: "M1010 300 L1010 310 L1090 310 L1090 90 L190 90 L190 110 L180 110" },
          { card: 3, from: 20, to: 3, d: "M1010 300 L1010 310 L1090 310 L1090 90 L190 90 L190 350 L180 350" },
          { card: 5, from: 20, to: 5, d: "M1010 300 L1010 310 L1090 310 L1090 90 L190 90 L190 230 L220 230" },
          { card: 14, from: 20, to: 14, d: "M1010 300 L1010 310 L1090 310 L1090 90 L730 90 L730 350 L720 350" },
          { card: 26, from: 20, to: 26, d: "M1010 300 L1010 310 L1110 310 L1110 470 L1120 470" },
          { card: 17, from: 20, to: 17, d: "M1010 300 L1010 310 L1090 310 L1090 90 L730 90 L730 350 L760 350" },
        ],
        trunk: ["M190 230 L190 90 L730 90", "M730 90 L1090 90 L1090 310 L1010 310 L1010 300", "M730 90 L730 350"],
      },
      21: {
        need: [
          { card: 19, from: 19, to: 21, d: "M1010 180 L1010 210 L1090 210 L1090 350 L1080 350" },
          { card: 14, from: 14, to: 21, d: "M650 420 L650 430 L950 430 L950 420" },
          { card: 6, from: 6, to: 21, d: "M290 420 L290 430 L570 430 L570 330 L950 330 L950 340" },
          { card: 20, from: 20, to: 21, d: "M1010 300 L1010 340" },
        ],
        see: [
          { card: 24, from: 21, to: 24, d: "M1010 420 L1010 430 L1110 430 L1110 290 L1120 290" },
          { card: 1, from: 21, to: 1, d: "M1010 420 L1010 440 L190 440 L190 170 L180 170" },
          { card: 3, from: 21, to: 3, d: "M1010 420 L1010 440 L190 440 L190 410 L180 410" },
          { card: 17, from: 21, to: 17, d: "M1010 420 L1010 440 L890 440 L890 420" },
          { card: 5, from: 21, to: 5, d: "M1010 420 L1010 440 L190 440 L190 290 L220 290" },
        ],
        trunk: ["M190 290 L190 440 L1010 440 L1010 420"],
      },
      22: {
        need: [
          { card: 21, from: 21, to: 22, d: "M1010 420 L1010 460" },
          { card: 6, from: 6, to: 22, d: "M290 420 L290 450 L950 450 L950 460" },
          { card: 7, from: 7, to: 22, d: "M470 180 L470 210 L930 210 L930 440 L960 440 L960 460" },
        ],
        see: [
          { card: 1, from: 22, to: 1, d: "M1010 540 L1010 550 L190 550 L190 170 L180 170" },
          { card: 26, from: 22, to: 26, d: "M1010 540 L1010 550 L1130 550 L1130 540" },
          { card: 5, from: 22, to: 5, d: "M1010 540 L1010 550 L190 550 L190 290 L220 290" },
          { card: 27, from: 22, to: 27, d: "M1010 540 L1010 550 L1130 550 L1130 580" },
        ],
        trunk: ["M190 290 L190 550 L1010 550", "M1010 540 L1010 550", "M1010 550 L1130 550"],
      },
      23: {
        need: [
          { card: 21, from: 21, to: 23, d: "M1010 420 L1010 430 L1110 430 L1110 170 L1120 170" },
          { card: 16, from: 16, to: 23, d: "M830 300 L830 310 L1100 310 L1100 160 L1120 160" },
          { card: 14, from: 14, to: 23, d: "M650 420 L650 430 L750 430 L750 190 L1090 190 L1090 150 L1120 150" },
          { card: 22, from: 22, to: 23, d: "M1010 540 L1010 550 L1280 550 L1280 170 L1260 170" },
        ],
        see: [
          { card: 18, from: 23, to: 18, d: "M1190 180 L1190 210 L1270 210 L1270 450 L890 450 L890 460" },
          { card: 1, from: 23, to: 1, d: "M1190 180 L1190 210 L1270 210 L1270 450 L190 450 L190 170 L180 170" },
          { card: 3, from: 23, to: 3, d: "M1190 180 L1190 210 L1270 210 L1270 450 L190 450 L190 410 L180 410" },
          { card: 2, from: 23, to: 2, d: "M1190 180 L1190 210 L1270 210 L1270 450 L190 450 L190 290 L180 290" },
        ],
        trunk: ["M190 290 L190 450 L1270 450 L1270 210 L1190 210 L1190 180"],
      },
      24: {
        need: [
          { card: 7, from: 7, to: 24, d: "M470 180 L470 210 L1130 210 L1130 220" },
          { card: 16, from: 16, to: 24, d: "M830 300 L830 310 L1130 310 L1130 300" },
          { card: 13, from: 13, to: 24, d: "M650 300 L650 320 L1140 320 L1140 300" },
          { card: 23, from: 23, to: 24, d: "M1190 180 L1190 220" },
          { card: 6, from: 6, to: 24, d: "M290 420 L290 430 L1270 430 L1270 290 L1260 290" },
        ],
        see: [
          { card: 3, from: 24, to: 3, d: "M1190 300 L1190 330 L170 330 L170 340" },
          { card: 21, from: 24, to: 21, d: "M1190 300 L1190 330 L1070 330 L1070 340" },
          { card: 14, from: 24, to: 14, d: "M1190 300 L1190 330 L710 330 L710 340" },
          { card: 2, from: 24, to: 2, d: "M1190 300 L1190 330 L170 330 L170 300" },
          { card: 26, from: 24, to: 26, d: "M1190 300 L1190 330 L1110 330 L1110 470 L1120 470" },
          { card: 5, from: 24, to: 5, d: "M1190 300 L1190 330 L350 330 L350 300" },
        ],
        trunk: ["M170 330 L1190 330 L1190 300"],
      },
      25: {
        need: [
          { card: 23, from: 23, to: 25, d: "M1190 180 L1190 210 L1270 210 L1270 350 L1260 350" },
          { card: 24, from: 24, to: 25, d: "M1190 300 L1190 340" },
          { card: 11, from: 11, to: 25, d: "M470 660 L470 670 L1100 670 L1100 410 L1120 410" },
        ],
        see: [
          { card: 26, from: 25, to: 26, d: "M1190 420 L1190 460" },
          { card: 7, from: 25, to: 7, d: "M1190 420 L1190 430 L550 430 L550 170 L540 170" },
          { card: 27, from: 25, to: 27, d: "M1190 420 L1190 430 L1110 430 L1110 590 L1120 590" },
          { card: 2, from: 25, to: 2, d: "M1190 420 L1190 430 L550 430 L550 310 L170 310 L170 300" },
        ],
        trunk: ["M550 310 L550 430 L1190 430 L1190 420"],
      },
      26: {
        need: [
          { card: 23, from: 23, to: 26, d: "M1190 180 L1190 210 L1270 210 L1270 470 L1260 470" },
        ],
        see: [
          { card: 16, from: 26, to: 16, d: "M1190 540 L1190 550 L910 550 L910 290 L900 290" },
          { card: 17, from: 26, to: 17, d: "M1190 540 L1190 550 L910 550 L910 410 L900 410" },
          { card: 20, from: 26, to: 20, d: "M1190 540 L1190 550 L910 550 L910 290 L940 290" },
          { card: 7, from: 26, to: 7, d: "M1190 540 L1190 550 L910 550 L910 190 L530 190 L530 180" },
          { card: 1, from: 26, to: 1, d: "M1190 540 L1190 550 L910 550 L910 190 L170 190 L170 180" },
          { card: 24, from: 26, to: 24, d: "M1190 540 L1190 550 L910 550 L910 310 L1130 310 L1130 300" },
          { card: 5, from: 26, to: 5, d: "M1190 540 L1190 550 L910 550 L910 190 L350 190 L350 220" },
          { card: 18, from: 26, to: 18, d: "M1190 540 L1190 550 L910 550 L910 530 L900 530" },
          { card: 22, from: 26, to: 22, d: "M1190 540 L1190 550 L1070 550 L1070 540" },
          { card: 12, from: 26, to: 12, d: "M1190 540 L1190 550 L910 550 L910 190 L710 190 L710 180" },
          { card: 25, from: 26, to: 25, d: "M1190 540 L1190 550 L910 550 L910 310 L1130 310 L1130 340" },
        ],
        trunk: ["M350 190 L910 190 L910 310", "M910 310 L910 550 L1190 550 L1190 540", "M910 310 L1130 310"],
      },
      27: {
        need: [
          { card: 23, from: 23, to: 27, d: "M1190 180 L1190 210 L1270 210 L1270 590 L1260 590" },
        ],
        see: [
          { card: 18, from: 27, to: 18, d: "M1190 660 L1190 670 L910 670 L910 530 L900 530" },
          { card: 13, from: 27, to: 13, d: "M1190 660 L1190 670 L910 670 L910 310 L710 310 L710 300" },
          { card: 25, from: 27, to: 25, d: "M1190 660 L1190 670 L910 670 L910 430 L1130 430 L1130 420" },
          { card: 22, from: 27, to: 22, d: "M1190 660 L1190 670 L910 670 L910 530 L940 530" },
          { card: 16, from: 27, to: 16, d: "M1190 660 L1190 670 L910 670 L910 310 L890 310 L890 300" },
          { card: 14, from: 27, to: 14, d: "M1190 660 L1190 670 L910 670 L910 310 L710 310 L710 340" },
        ],
        trunk: ["M710 310 L910 310 L910 670 L1190 670 L1190 660"],
      },
    },
    paths: {
      apply: [
        { card: 1, from: 1, to: 2, d: "M110 180 L110 220" },
        { card: 2, from: 2, to: 3, d: "M110 300 L110 340" },
        { card: 25, from: 25, to: 26, d: "M1190 420 L1190 460" },
        { card: 23, from: 23, to: 25, d: "M1190 180 L1190 210 L1270 210 L1270 350 L1260 350" },
        { card: 14, from: 14, to: 16, d: "M650 420 L650 430 L750 430 L750 290 L760 290" },
        { card: 16, from: 16, to: 21, d: "M830 300 L830 330 L950 330 L950 340" },
        { card: 21, from: 21, to: 23, d: "M1010 420 L1010 430 L1110 430 L1110 170 L1120 170" },
        { card: 3, from: 3, to: 14, d: "M110 420 L110 430 L590 430 L590 420" },
      ],
      derive: [
        { card: 4, from: 4, to: 5, d: "M290 180 L290 220" },
        { card: 5, from: 5, to: 6, d: "M290 300 L290 340" },
        { card: 7, from: 7, to: 8, d: "M470 180 L470 220" },
        { card: 8, from: 8, to: 9, d: "M470 300 L470 340" },
        { card: 9, from: 9, to: 10, d: "M470 420 L470 460" },
        { card: 10, from: 10, to: 11, d: "M470 540 L470 580" },
        { card: 12, from: 12, to: 13, d: "M650 180 L650 220" },
        { card: 13, from: 13, to: 14, d: "M650 300 L650 340" },
        { card: 15, from: 15, to: 16, d: "M830 180 L830 220" },
        { card: 16, from: 16, to: 17, d: "M830 300 L830 340" },
        { card: 17, from: 17, to: 18, d: "M830 420 L830 460" },
        { card: 19, from: 19, to: 20, d: "M1010 180 L1010 220" },
        { card: 20, from: 20, to: 21, d: "M1010 300 L1010 340" },
        { card: 21, from: 21, to: 22, d: "M1010 420 L1010 460" },
        { card: 6, from: 6, to: 7, d: "M290 420 L290 430 L390 430 L390 170 L400 170" },
        { card: 14, from: 14, to: 15, d: "M650 420 L650 430 L750 430 L750 170 L760 170" },
        { card: 22, from: 22, to: 24, d: "M1010 540 L1010 550 L1110 550 L1110 290 L1120 290" },
        { card: 18, from: 18, to: 19, d: "M830 540 L830 550 L930 550 L930 170 L940 170" },
        { card: 11, from: 11, to: 12, d: "M470 660 L470 670 L570 670 L570 170 L580 170" },
      ],
      implement: [
        { card: 4, from: 4, to: 5, d: "M290 180 L290 220" },
        { card: 5, from: 5, to: 6, d: "M290 300 L290 340" },
        { card: 16, from: 16, to: 17, d: "M830 300 L830 340" },
        { card: 20, from: 20, to: 21, d: "M1010 300 L1010 340" },
        { card: 21, from: 21, to: 22, d: "M1010 420 L1010 460" },
        { card: 26, from: 26, to: 27, d: "M1190 540 L1190 580" },
        { card: 24, from: 24, to: 26, d: "M1190 300 L1190 330 L1270 330 L1270 470 L1260 470" },
        { card: 17, from: 17, to: 20, d: "M830 420 L830 430 L930 430 L930 290 L940 290" },
        { card: 7, from: 7, to: 10, d: "M470 180 L470 210 L550 210 L550 470 L540 470" },
        { card: 6, from: 6, to: 7, d: "M290 420 L290 430 L390 430 L390 170 L400 170" },
        { card: 22, from: 22, to: 24, d: "M1010 540 L1010 550 L1110 550 L1110 290 L1120 290" },
        { card: 10, from: 10, to: 16, d: "M470 540 L470 550 L750 550 L750 290 L760 290" },
      ],
    },
  },
};
