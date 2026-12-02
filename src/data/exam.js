// Practice Lab Final — cumulative, in the syllabus format:
// "multiple choice, short answer, and essay questions designed to assess
// comprehension and application of key concepts."
// Each question is tagged with `chapter` (for the score breakdown) and `section`.

const I = 'Part I — Multiple Choice';
const II = 'Part II — Short Answer & Calculations';
const III = 'Part III — Essay';

export const examConfig = {
  subject: 'Gen Chem II Lab Final',
  title: 'Practice Lab Final (cumulative)',
  intro:
    'Covers Safety and Experiments 1–9, 11, 12 and 13. Do it in one sitting if you can: Part I is auto-graded, Part II calculations are auto-graded (within ±3%), and for short-answer and essay questions you write first, then reveal the model answer and grade yourself against the key points.',
  totalQuestions: 52,
  timed: true,
  timeLimitMin: 120,
  passThreshold: 75,
  sections: {
    [I]: '36 questions · about 1 minute each.',
    [II]: '12 questions · show your setup on scratch paper; type the final number (or your written answer).',
    [III]: '4 questions · write organized paragraphs with equations where they help. On the real final, budget ~10 minutes per essay.'
  }
};

const RAW = [
  // ───────────────────────── PART I — MULTIPLE CHOICE ─────────────────────────
  {
    section: I, chapter: 'Safety & Graphing', difficulty: 'E', type: 'mcq',
    q: 'Which practice is NOT acceptable in the CHML 1046 lab?',
    choices: [
      'Wafting vapours toward your nose to identify an ester',
      'Adding water to concentrated sulfuric acid to dilute it',
      'Pouring a small amount of stock solution into a beaker before pipetting',
      'Placing the cork only loosely on a test tube that will be heated'
    ],
    correct: 1,
    explanation: 'Always add acid to water (rule 30). Adding water to concentrated acid releases heat into a small volume of water, which can boil and spatter acid. The other three are correct practice.'
  },
  {
    section: I, chapter: 'Safety & Graphing', difficulty: 'E', type: 'mcq',
    q: 'In Exp 3 you are told to plot ln(1/t) versus 1/T. Which statement is correct?',
    choices: [
      'ln(1/t) is on the x-axis and the slope equals +Eₐ/R',
      'ln(1/t) is on the y-axis and the slope equals −Eₐ/R',
      '1/T is on the y-axis and the slope equals −R/Eₐ',
      'Both go on the y-axis; the x-axis is time'
    ],
    correct: 1,
    explanation: '“A versus B” puts A on y. From ln(1/t) = ln A′ − (Eₐ/R)(1/T), which has the form y = b + mx, the slope is −Eₐ/R.'
  },
  {
    section: I, chapter: 'Exp 1 · Copper compound', difficulty: 'E', type: 'mcq',
    q: 'When copper turnings react with 8 M HNO₃, what is the reddish-brown gas that forces you to work in the hood?',
    choices: ['H₂', 'NO₂', 'SO₂', 'O₂'],
    correct: 1,
    explanation: 'Cu(s) + 4H⁺ + 2NO₃⁻ → Cu²⁺ + 2NO₂(g) + 2H₂O. NO₂ is a toxic reddish-brown gas. Copper does not produce H₂ with acids because it is below hydrogen in activity (ΔG > 0 with HCl/H₂SO₄); nitrate is the oxidizer.'
  },
  {
    section: I, chapter: 'Exp 1 · Copper compound', difficulty: 'M', type: 'mcq',
    q: 'Why is acetone added (and the solution cooled in ice) near the end of the copper synthesis?',
    choices: [
      'Acetone oxidizes the remaining copper metal',
      'CuSO₄·5H₂O is practically insoluble in acetone, so adding it (and cooling) forces the product to crystallize',
      'Acetone neutralizes the excess sulfuric acid',
      'Acetone reacts with NO₂ to remove it from the solution'
    ],
    correct: 1,
    explanation: 'The pentahydrate is water-soluble but practically insoluble in acetone. Adding acetone lowers its solubility, and cooling lowers it further, so the blue crystals come out. Acetone is also used to wash the crystals because it removes water without dissolving the product, and it evaporates quickly.'
  },
  {
    section: I, chapter: 'Exp 1 · Copper compound', difficulty: 'M', type: 'mcq',
    q: 'The Exp 1 procedure says “DO NOT DRY IN THE OVEN.” What would oven-drying most likely do?',
    choices: [
      'Convert CuSO₄·5H₂O into copper metal',
      'Drive off the water of hydration, so the product is no longer the pentahydrate and its mass is too low',
      'Make the crystals absorb water and gain mass',
      'Nothing — it only speeds drying'
    ],
    correct: 1,
    explanation: 'Heating removes the five waters of hydration (blue CuSO₄·5H₂O → white anhydrous CuSO₄). The product would no longer be the compound whose theoretical yield you calculated, so the percent yield would be wrong (low).'
  },
  {
    section: I, chapter: 'Exp 2 · Reaction rates', difficulty: 'E', type: 'mcq',
    q: 'According to the rule of thumb in Exp 2, raising the temperature of a reaction by 10 °C will…',
    choices: ['halve the rate', 'have no effect on the rate', 'roughly double the rate', 'increase the rate tenfold'],
    correct: 2,
    explanation: 'A 10 °C rise roughly doubles the rate, mainly because a larger fraction of collisions now have enough energy to get over the activation energy (and, less importantly, collisions are more frequent).'
  },
  {
    section: I, chapter: 'Exp 2 · Reaction rates', difficulty: 'E', type: 'mcq',
    q: 'In Part C of Exp 2, a few crystals of MnO₂ are added to 3% H₂O₂. The MnO₂…',
    choices: [
      'is a reactant and is used up as O₂ forms',
      'raises the activation energy so the reaction is controlled',
      'provides a lower-activation-energy pathway and is not consumed',
      'shifts the equilibrium toward H₂O₂'
    ],
    correct: 2,
    explanation: 'MnO₂ is a catalyst for 2H₂O₂(aq) → 2H₂O(l) + O₂(g). It reroutes the reaction through a lower-Eₐ path and is not consumed, so it is written above the arrow, not in the equation.'
  },
  {
    section: I, chapter: 'Exp 2 · Reaction rates', difficulty: 'M', type: 'mcq',
    q: 'Equal 1-cm strips of Mg are placed in 6 M HCl and 6 M CH₃COOH. Why is the reaction with acetic acid much slower?',
    choices: [
      'Acetic acid is a weak acid, so its [H₃O⁺] is far lower at the same molarity',
      'Acetic acid has a higher molar mass',
      'Mg is less reactive toward acetate ions than toward chloride ions',
      'Acetic acid is more concentrated than HCl'
    ],
    correct: 0,
    explanation: 'This is the “nature of the reactants” part. Mg reacts with H₃O⁺ (Mg + 2H⁺ → Mg²⁺ + H₂). HCl is strong and fully ionized; CH₃COOH ionizes only slightly, so far less H₃O⁺ is available and fewer bubbles form.'
  },
  {
    section: I, chapter: 'Exp 3 · Rate law & Eₐ', difficulty: 'M', type: 'mcq',
    q: 'A plot of 1/t versus [S₂O₃²⁻] (with [H₃O⁺] and T constant) gives a straight line through the origin. The reaction is…',
    choices: [
      'zero order in thiosulfate',
      'first order in thiosulfate',
      'second order in thiosulfate',
      'first order in hydronium ion'
    ],
    correct: 1,
    explanation: '1/t = k′[S₂O₃²⁻]ᵃ. A horizontal line means a = 0, a straight line means a = 1, and an upward curve means a ≈ 2. The plot only tells you about the variable that was changed (thiosulfate).'
  },
  {
    section: I, chapter: 'Exp 3 · Rate law & Eₐ', difficulty: 'M', type: 'mcq',
    q: 'In Exp 3, why is distilled water added so that every trial in Part I has the same total volume (55.0 mL)?',
    choices: [
      'So the “x” disappears at the same time in every trial',
      'So only [S₂O₃²⁻] changes while [H₃O⁺] stays constant, letting you isolate one variable',
      'To keep the temperature constant',
      'To dilute the SO₂ that is produced'
    ],
    correct: 1,
    explanation: 'A well-designed experiment changes one variable at a time. Keeping the total volume constant keeps [H₃O⁺] the same (5.0 mL of 2.0 M HCl in 55.0 mL = 0.182 M every time), so any change in rate is due to thiosulfate alone.'
  },
  {
    section: I, chapter: 'Exp 3 · Rate law & Eₐ', difficulty: 'H', type: 'mcq',
    q: 'In Exp 3, doubling [S₂O₃²⁻] halves the time for the x to disappear, while doubling [H₃O⁺] leaves the time unchanged. What is the rate law?',
    choices: [
      'Rate = k[S₂O₃²⁻][H₃O⁺]²',
      'Rate = k[S₂O₃²⁻]',
      'Rate = k[H₃O⁺]',
      'Rate = k[S₂O₃²⁻]²[H₃O⁺]'
    ],
    correct: 1,
    explanation: 'Halving the time means doubling 1/t, so the rate doubles: (2)ᵃ = 2 → a = 1. No change with [H₃O⁺]: (2)ᵇ = 1 → b = 0. Rate = k[S₂O₃²⁻]¹[H₃O⁺]⁰. The rate law comes from experiment, not from the coefficients (2 H₃O⁺) in the balanced equation.'
  },
  {
    section: I, chapter: 'Exp 4 · Soaps', difficulty: 'E', type: 'mcq',
    q: 'Saponification of a fat with NaOH produces…',
    choices: [
      'an ester and water',
      'glycerol and sodium salts of fatty acids (soap)',
      'fatty acids and sodium glyceride',
      'acetic acid and an alcohol'
    ],
    correct: 1,
    explanation: 'Triglyceride + 3 NaOH → glycerol + 3 RCOO⁻Na⁺. Saponification is the base hydrolysis of the three ester bonds.'
  },
  {
    section: I, chapter: 'Exp 4 · Soaps', difficulty: 'M', type: 'mcq',
    q: 'A drop of phenolphthalein turns a freshly made soap sample bright pink. The best interpretation is that…',
    choices: [
      'the soap is pure and neutral',
      'the soap contains unreacted (excess) NaOH, so it is strongly basic and may irritate skin',
      'the soap contains excess fat',
      'glycerol has been removed'
    ],
    correct: 1,
    explanation: 'Phenolphthalein turns pink above pH ≈ 8.2. Soap itself is mildly basic (the salt of a weak acid), but a strong pink means leftover NaOH. That is why homemade soap made with excess base is harsh, and why the recipe uses excess fat and a curing period.'
  },
  {
    section: I, chapter: 'Exp 4 · Soaps', difficulty: 'M', type: 'mcq',
    q: 'When dilute HCl is added dropwise to a soap solution, a white cloudy solid/oily layer forms. Why?',
    choices: [
      'HCl catalyzes re-formation of the triglyceride',
      'H⁺ protonates the carboxylate (RCOO⁻ + H⁺ → RCOOH); the neutral fatty acid is insoluble in water',
      'Cl⁻ precipitates Na⁺ as NaCl',
      'HCl oxidizes glycerol'
    ],
    correct: 1,
    explanation: 'The fatty acid salt is soluble because of its ionic COO⁻ head. Protonating it gives the neutral long-chain fatty acid, which is insoluble, so the solution clouds and loses its soap properties. This is also why soap works poorly in acidic water.'
  },
  {
    section: I, chapter: 'Exp 5 · Equilibrium constant', difficulty: 'M', type: 'mcq',
    q: 'In the Exp 5 standard solutions, [Fe³⁺] (0.08 M) greatly exceeds [SCN⁻]. Why can you assume [FeNCS²⁺] = initial [SCN⁻]?',
    choices: [
      'Fe³⁺ does not react with SCN⁻ at that concentration',
      'The large excess of Fe³⁺ drives the equilibrium essentially completely to the right, so SCN⁻ is the limiting reagent and is all converted',
      'SCN⁻ is in excess, so all Fe³⁺ reacts',
      'Kc is very small'
    ],
    correct: 1,
    explanation: 'By Le Chatelier’s principle, a huge excess of Fe³⁺ pushes Fe³⁺ + SCN⁻ ⇌ FeNCS²⁺ to the right. Essentially every SCN⁻ ends up as FeNCS²⁺, which is what makes the calibration curve possible.'
  },
  {
    section: I, chapter: 'Exp 5 · Equilibrium constant', difficulty: 'M', type: 'mcq',
    q: 'Why are the Fe(NO₃)₃ and NaSCN solutions in Exp 5 made up in 0.1 M HNO₃ rather than in pure water?',
    choices: [
      'HNO₃ reacts with SCN⁻ to make the red colour',
      'The acid keeps Fe³⁺ from hydrolyzing to FeOH²⁺/Fe(OH)₃, so Fe³⁺ is the only iron species and the colour is due only to FeNCS²⁺',
      'HNO₃ increases Kc',
      'HNO₃ is needed to zero the spectrophotometer'
    ],
    correct: 1,
    explanation: 'Fe(H₂O)₆³⁺ is acidic and in water hydrolyzes to coloured hydroxo species (and eventually Fe(OH)₃). Keeping the solution acidic suppresses this, which is concluding question 1 on the report sheet. The blank is also made with the same Fe³⁺/HNO₃ matrix.'
  },
  {
    section: I, chapter: 'Exp 6 · Le Chatelier', difficulty: 'M', type: 'mcq',
    q: 'Concentrated NH₃ turns a light-blue CuSO₄ solution deep blue-violet. When 1 M HCl is then added, the solution returns to light blue because…',
    choices: [
      'HCl oxidizes Cu²⁺',
      'H⁺ reacts with NH₃ (NH₃ + H⁺ → NH₄⁺), removing a reactant, so [Cu(H₂O)₄]²⁺ + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺ shifts left',
      'Cl⁻ forms a blue CuCl₄²⁻ complex',
      'HCl adds water, shifting the equilibrium right'
    ],
    correct: 1,
    explanation: 'Removing NH₃ is a stress; the equilibrium shifts left to replace it, re-forming the sky-blue aqua complex (equations [3] and [4] in the manual).'
  },
  {
    section: I, chapter: 'Exp 6 · Le Chatelier', difficulty: 'M', type: 'mcq',
    q: 'Solid AgCl dissolves when concentrated NH₃ is added. Which explanation is correct?',
    choices: [
      'NH₃ is a strong acid that dissolves AgCl',
      'NH₃ ties up Ag⁺ as [Ag(NH₃)₂]⁺, lowering [Ag⁺], so AgCl(s) ⇌ Ag⁺ + Cl⁻ shifts right and the solid dissolves',
      'NH₃ reacts with Cl⁻ to form NH₄Cl gas',
      'NH₃ increases the Ksp of AgCl'
    ],
    correct: 1,
    explanation: 'Forming the soluble complex removes Ag⁺. To replace it, more AgCl dissolves. Re-acidifying with HNO₃ removes NH₃ (→ NH₄⁺), frees Ag⁺, and AgCl precipitates again.'
  },
  {
    section: I, chapter: 'Exp 6 · Le Chatelier', difficulty: 'H', type: 'mcq',
    q: 'A pink CoCl₂ solution turns blue when heated in a boiling-water bath. For [Co(H₂O)₆]²⁺(pink) + 4Cl⁻ ⇌ [CoCl₄]²⁻(blue) + 6H₂O, this shows that the forward reaction is…',
    choices: [
      'exothermic — heat shifts it to the right',
      'endothermic — added heat is absorbed by shifting right toward blue [CoCl₄]²⁻',
      'unaffected by temperature; the colour change is due to evaporation',
      'endothermic — heat shifts it to the left'
    ],
    correct: 1,
    explanation: 'Adding heat favours the direction that absorbs heat. Because heating favours blue [CoCl₄]²⁻ (the manual notes it is more stable at higher temperature), the forward reaction is endothermic. Cooling turns it pink again.'
  },
  {
    section: I, chapter: 'Exp 6 · Le Chatelier', difficulty: 'E', type: 'mcq',
    q: 'Adding concentrated HCl to the pink cobalt(II) solution turns it blue; adding water turns it pink again. Adding Cl⁻ is an example of…',
    choices: ['a buffer', 'the common-ion effect', 'a temperature effect', 'a catalyst'],
    correct: 1,
    explanation: 'Cl⁻ is an ion already in the equilibrium. Raising [Cl⁻] shifts it right (blue); adding water dilutes everything and shifts it back toward the side with more particles in solution, the pink aqua complex.'
  },
  {
    section: I, chapter: 'Exp 7 · Acid strengths', difficulty: 'E', type: 'mcq',
    q: 'Isomolar (0.1 M) solutions of HCl, H₃PO₄, HC₂H₃O₂ and NH₄NO₃ are tested. Which has the lowest pH?',
    choices: ['NH₄NO₃', 'HC₂H₃O₂', 'H₃PO₄', 'HCl'],
    correct: 3,
    explanation: 'At equal concentration, the stronger acid ionizes more and gives more H₃O⁺, so a lower pH. HCl is a strong acid (fully ionized, pH ≈ 1). Then H₃PO₄ (moderate), acetic acid (weak), and NH₄⁺ (very weak, pH ≈ 5).'
  },
  {
    section: I, chapter: 'Exp 7 · Acid strengths', difficulty: 'M', type: 'mcq',
    q: 'A solution of Al(NO₃)₃ is acidic. Which equation explains this?',
    choices: [
      'NO₃⁻ + H₂O ⇌ HNO₃ + OH⁻',
      'Al(H₂O)₆³⁺ + H₂O ⇌ Al(H₂O)₅OH²⁺ + H₃O⁺',
      'Al³⁺ + 3OH⁻ → Al(OH)₃',
      'Al(NO₃)₃ → Al + 3NO₃⁻'
    ],
    correct: 1,
    explanation: 'The small, highly charged Al³⁺ pulls electron density from its bound water molecules, weakening the O–H bonds so one of them donates H⁺ to water. Nitrate is the conjugate base of a strong acid and does not hydrolyze. Zn(H₂O)₄²⁺ and NH₄⁺ behave similarly.'
  },
  {
    section: I, chapter: 'Exp 7 · Acid strengths', difficulty: 'E', type: 'mcq',
    q: 'Why does Exp 7 have you use wide-range pH paper first, then narrow-range paper, then the pH meter?',
    choices: [
      'Each method measures a different property of the acid',
      'Wide-range paper gives a rough value to choose the right narrow-range paper; the meter gives the most precise reading',
      'The pH meter cannot read acidic solutions',
      'Narrow-range paper must be calibrated with wide-range paper'
    ],
    correct: 1,
    explanation: 'Wide range → rough estimate (±1). Narrow range → better estimate within that region. pH meter → most precise (±0.01). The most precise values are what you use to rank the acids.'
  },
  {
    section: I, chapter: 'Exp 8 · Weak acids & buffers', difficulty: 'M', type: 'mcq',
    q: 'Diluting 0.10 M acetic acid tenfold (Solution 1 → Solution 3) causes the degree of ionization to…',
    choices: [
      'decrease, because there is less acid',
      'increase, because the equilibrium shifts toward ions when the solution is diluted',
      'stay exactly the same, because Ka is constant',
      'drop to zero'
    ],
    correct: 1,
    explanation: 'Ka stays constant, but α ≈ √(Ka/C) gets larger as C decreases. Dilution favours the side with more dissolved particles (H₃O⁺ + A⁻). The pH still rises because [H₃O⁺] itself decreases.'
  },
  {
    section: I, chapter: 'Exp 8 · Weak acids & buffers', difficulty: 'M', type: 'mcq',
    q: 'A buffer made of equal moles of CH₃COOH and NaCH₃COO is diluted with water (Solution 5 → Solution 6). The pH…',
    choices: [
      'drops sharply',
      'rises sharply',
      'stays essentially the same, because the [base]/[acid] ratio is unchanged',
      'becomes 7.00'
    ],
    correct: 2,
    explanation: 'pH = pKa + log([A⁻]/[HA]). Dilution changes both concentrations by the same factor, so the ratio and the pH stay the same. Buffer capacity does decrease, though.'
  },
  {
    section: I, chapter: 'Exp 8 · Weak acids & buffers', difficulty: 'H', type: 'mcq',
    q: 'Solution 8 is 10.0 mL of the acetate buffer (0.50 mmol HA + 0.50 mmol A⁻) plus 6.0 mL of 0.10 M NaOH. What happens?',
    choices: [
      'pH stays near 4.74 because the buffer absorbs all of it',
      'The 0.60 mmol OH⁻ exceeds the 0.50 mmol acetic acid, so the buffer capacity is exceeded and the pH jumps far above the buffer range (≈ pH 11.8)',
      'The pH drops because NaOH is consumed',
      'Acetate reacts with NaOH, lowering the pH'
    ],
    correct: 1,
    explanation: 'OH⁻ + HA → A⁻ + H₂O consumes all 0.50 mmol HA, leaving 0.10 mmol excess OH⁻ in 16.0 mL: [OH⁻] = 6.25×10⁻³ M, pOH 2.20, pH ≈ 11.8. This shows buffer capacity is limited.'
  },
  {
    section: I, chapter: 'Exp 9 · Titration curve', difficulty: 'E', type: 'mcq',
    q: 'On the titration curve of KHP with NaOH, the pKa of the weak acid equals the pH at…',
    choices: [
      'the very start of the titration',
      'the equivalence point',
      'the half-equivalence point (half the volume needed to reach equivalence)',
      'the point where pH = 7'
    ],
    correct: 2,
    explanation: 'Halfway to equivalence, [HA] = [A⁻], so log([A⁻]/[HA]) = log 1 = 0 and the Henderson–Hasselbalch equation reduces to pH = pKa.'
  },
  {
    section: I, chapter: 'Exp 9 · Titration curve', difficulty: 'E', type: 'mcq',
    q: 'Why can’t you make an accurately known NaOH solution simply by weighing solid NaOH?',
    choices: [
      'NaOH is hygroscopic — it absorbs water (and CO₂) from the air, so the weighed mass is not all NaOH',
      'NaOH is too dense to weigh',
      'NaOH decomposes on the balance',
      'NaOH is a weak base'
    ],
    correct: 0,
    explanation: 'Because the solid picks up water from the air, you standardize the NaOH by titrating a precisely weighed primary standard, KHP.'
  },
  {
    section: I, chapter: 'Exp 9 · Titration curve', difficulty: 'M', type: 'mcq',
    q: 'The equivalence point for KHP titrated with NaOH is above pH 7. Which indicator is the best choice for future titrations?',
    choices: [
      'Methyl orange (changes at pH 3.1–4.4)',
      'Bromocresol green (3.8–5.4)',
      'Phenolphthalein (8.2–10)',
      'Any indicator works because all change at pH 7'
    ],
    correct: 2,
    explanation: 'At equivalence the solution contains phthalate (C₈H₄O₄²⁻), a weak base, so pH ≈ 9. Choose an indicator whose colour change falls in the steep vertical region around the equivalence pH. That is phenolphthalein.'
  },
  {
    section: I, chapter: 'Exp 11 · Ksp', difficulty: 'M', type: 'mcq',
    q: 'Why is concentrated ammonia added to every copper solution (standards and saturated Cu(IO₃)₂) before measuring absorbance?',
    choices: [
      'To precipitate the copper',
      'To form the intensely coloured [Cu(NH₃)₄]²⁺, which absorbs much more strongly than Cu(H₂O)₄²⁺ and makes dilute copper measurable',
      'To neutralize the iodate ion',
      'To set the blank to zero'
    ],
    correct: 1,
    explanation: 'NH₃ displaces water ligands to give the deep-blue tetraammine complex, increasing the absorbance per mole (sensitivity). It must be added the same way to the standards and the unknown so the calibration applies.'
  },
  {
    section: I, chapter: 'Exp 11 · Ksp', difficulty: 'E', type: 'mcq',
    q: 'In a saturated Cu(IO₃)₂ solution with no other source of either ion, how is [IO₃⁻] related to [Cu²⁺]?',
    choices: ['[IO₃⁻] = [Cu²⁺]', '[IO₃⁻] = ½[Cu²⁺]', '[IO₃⁻] = 2[Cu²⁺]', '[IO₃⁻] = [Cu²⁺]²'],
    correct: 2,
    explanation: 'Cu(IO₃)₂(s) ⇌ Cu²⁺ + 2IO₃⁻. Each formula unit that dissolves gives 1 Cu²⁺ and 2 IO₃⁻, so Ksp = s(2s)² = 4s³.'
  },
  {
    section: I, chapter: 'Exp 12 · Electrochemistry', difficulty: 'E', type: 'mcq',
    q: 'In the Zn | Zn²⁺ || Cu²⁺ | Cu galvanic cell, which statement is true?',
    choices: [
      'Copper is the anode and is oxidized',
      'Electrons flow through the wire from the zinc electrode to the copper electrode',
      'The zinc electrode is the positive terminal',
      'Cu²⁺ ions are oxidized at the cathode'
    ],
    correct: 1,
    explanation: 'Zn has the lower (more negative) reduction potential, so it is oxidized at the anode (−). Electrons travel through the wire to the Cu cathode (+), where Cu²⁺ is reduced. Remember “AN OX, RED CAT.”'
  },
  {
    section: I, chapter: 'Exp 12 · Electrochemistry', difficulty: 'E', type: 'mcq',
    q: 'What is the function of the KNO₃-soaked filter-paper salt bridge?',
    choices: [
      'It carries electrons between the half-cells',
      'It lets ions migrate between half-cells to keep each one electrically neutral, completing the circuit',
      'It supplies K⁺ to be reduced at the cathode',
      'It prevents the electrodes from corroding'
    ],
    correct: 1,
    explanation: 'Electrons travel through the external wire; ions travel through the salt bridge (the internal circuit). Without it, charge would build up in each half-cell and the current would stop. A fresh salt bridge is used for each cell.'
  },
  {
    section: I, chapter: 'Exp 12 · Electrochemistry', difficulty: 'H', type: 'mcq',
    q: 'In a Zn/Cu cell, NH₃ is added to the Cu²⁺ half-cell, forming [Cu(NH₃)₄]²⁺. What happens to Ecell?',
    choices: [
      'It increases, because Q = [Zn²⁺]/[Cu²⁺] decreases',
      'It decreases, because free [Cu²⁺] falls, Q = [Zn²⁺]/[Cu²⁺] increases, and E = E° − (0.0592/2)log Q drops',
      'It is unchanged, because E° is a constant',
      'It reverses sign immediately'
    ],
    correct: 1,
    explanation: 'Complexing (or precipitating it as CuS with Na₂S) lowers free Cu²⁺, the cathode reactant. Q gets larger, so Ecell gets smaller. This is the Part B idea: concentration changes shift the cell potential as the Nernst equation predicts.'
  },
  {
    section: I, chapter: 'Exp 13 · Aspirin & esters', difficulty: 'E', type: 'mcq',
    q: 'What is the role of the 5 drops of concentrated H₂SO₄ in the aspirin synthesis?',
    choices: ['Limiting reagent', 'Catalyst', 'Solvent', 'Drying agent'],
    correct: 1,
    explanation: 'Sulfuric acid catalyzes the esterification (acetylation of the phenol –OH of salicylic acid by acetic anhydride). It is not consumed. Salicylic acid is the limiting reagent.'
  },
  {
    section: I, chapter: 'Exp 13 · Aspirin & esters', difficulty: 'M', type: 'mcq',
    q: 'Aspirin crystals that are still damp (or contain unreacted salicylic acid) will show a melting point that is…',
    choices: [
      'higher and sharper than pure aspirin',
      'lower and over a broader range than pure aspirin',
      'exactly the same as pure aspirin',
      'higher but broader'
    ],
    correct: 1,
    explanation: 'Impurities (including water) disrupt the crystal lattice. This causes melting-point depression and broadening, so the sample melts below ~135–140 °C over a wider range. A sharp range near the literature value indicates purity.'
  },

  // ───────────────────────── PART II — SHORT ANSWER & CALCULATIONS ─────────────────────────
  {
    section: II, chapter: 'Exp 1 · Copper compound', difficulty: 'M', type: 'math',
    q: 'A student reacts 3.00 g of Cu with 26.0 mL of 8.00 M HNO₃, then isolates 9.85 g of CuSO₄·5H₂O (249.69 g/mol). Using 1 mol Cu → 1 mol product and 4 mol HNO₃ → 1 mol product, calculate the percent yield.',
    correct: 83.6, unit: '%', tolerance: 0.02,
    hint: 'Find mol product possible from each reactant; the smaller one is the limit. Then theoretical g = mol × 249.69.',
    explanation:
      'mol Cu = 3.00 g ÷ 63.55 g/mol = 0.04721 mol → 0.04721 mol product\n' +
      'mol HNO₃ = 8.00 M × 0.0260 L = 0.208 mol → 0.208 ÷ 4 = 0.0520 mol product\n' +
      'Cu gives less product → Cu is the limiting reagent\n' +
      'Theoretical yield = 0.04721 mol × 249.69 g/mol = 11.79 g\n' +
      '% yield = 9.85 ÷ 11.79 × 100 = 83.6 %'
  },
  {
    section: II, chapter: 'Exp 3 · Rate law & Eₐ', difficulty: 'M', type: 'math',
    q: 'Initial-rate method (Exp 3): Trial 3 has [S₂O₃²⁻] = 0.18 M and the x disappears in 30.0 s; Trial 7 has [S₂O₃²⁻] = 0.09 M and takes 61.0 s ([H₃O⁺] is the same). Calculate the order “a” with respect to thiosulfate (to 2 decimal places).',
    correct: 1.02, unit: '(unitless order)', tolerance: 0.04,
    hint: '(C₃/C₇)ᵃ = rate₃/rate₇ = (1/t₃)/(1/t₇) = t₇/t₃. Take logs.',
    explanation:
      'rate ∝ 1/t, so rate₃/rate₇ = t₇/t₃ = 61.0/30.0 = 2.033\n' +
      '(0.18/0.09)ᵃ = 2.033 → 2ᵃ = 2.033\n' +
      'a = log(2.033)/log(2) = 0.3082/0.3010 = 1.02 ≈ 1\n' +
      '→ first order in S₂O₃²⁻'
  },
  {
    section: II, chapter: 'Exp 3 · Rate law & Eₐ', difficulty: 'M', type: 'math',
    q: 'The best-fit line of an Exp 3 plot of ln(1/t) vs 1/T has slope −6.50 × 10³ K. Calculate the activation energy in kJ/mol (R = 8.314 J/mol·K).',
    correct: 54.0, unit: 'kJ/mol', tolerance: 0.02,
    hint: 'slope = −Eₐ/R.',
    explanation:
      'slope = −Eₐ/R → Eₐ = −slope × R\n' +
      'Eₐ = −(−6.50 × 10³ K)(8.314 J/mol·K) = 5.40 × 10⁴ J/mol\n' +
      '= 54.0 kJ/mol (Eₐ is always positive)'
  },
  {
    section: II, chapter: 'Exp 5 · Equilibrium constant', difficulty: 'H', type: 'math',
    q: 'Exp 5 test solution: 5.00 mL of 0.00200 M Fe³⁺ + 3.00 mL of 0.00200 M SCN⁻ + 2.00 mL 0.1 M HNO₃ (total 10.00 mL). From the calibration curve, [FeNCS²⁺]eq = 1.20 × 10⁻⁴ M. Calculate Kc.',
    correct: 284, unit: '(unitless)', tolerance: 0.03,
    hint: 'Work in moles: initial mol Fe³⁺ and SCN⁻, subtract mol FeNCS²⁺ formed, divide by 0.01000 L.',
    explanation:
      'Initial mol Fe³⁺ = 0.00200 M × 0.00500 L = 1.00 × 10⁻⁵ mol\n' +
      'Initial mol SCN⁻ = 0.00200 M × 0.00300 L = 6.00 × 10⁻⁶ mol\n' +
      'mol FeNCS²⁺ at eq = 1.20 × 10⁻⁴ M × 0.01000 L = 1.20 × 10⁻⁶ mol (= mol Fe³⁺ reacted = mol SCN⁻ reacted)\n' +
      '[Fe³⁺]eq = (1.00 × 10⁻⁵ − 1.20 × 10⁻⁶)/0.01000 L = 8.80 × 10⁻⁴ M\n' +
      '[SCN⁻]eq = (6.00 × 10⁻⁶ − 1.20 × 10⁻⁶)/0.01000 L = 4.80 × 10⁻⁴ M\n' +
      'Kc = (1.20 × 10⁻⁴) / [(8.80 × 10⁻⁴)(4.80 × 10⁻⁴)] = 1.20 × 10⁻⁴ / 4.224 × 10⁻⁷ = 284'
  },
  {
    section: II, chapter: 'Exp 8 · Weak acids & buffers', difficulty: 'M', type: 'math',
    q: 'Solution 7 (Exp 8): 10.0 mL of buffer that is 0.050 M CH₃COOH and 0.050 M CH₃COO⁻, plus 1.0 mL of 0.10 M NaOH. Calculate the pH (Ka = 1.8 × 10⁻⁵).',
    correct: 4.92, unit: 'pH units', tolerance: 0.01,
    hint: 'Do the neutralization in mmol first (OH⁻ + HA → A⁻ + H₂O), then Henderson–Hasselbalch with the mmol ratio.',
    explanation:
      'pKa = −log(1.8 × 10⁻⁵) = 4.74\n' +
      'mmol HA = 0.050 × 10.0 = 0.50; mmol A⁻ = 0.50; mmol OH⁻ = 0.10 × 1.0 = 0.10\n' +
      'After reaction: HA = 0.50 − 0.10 = 0.40 mmol; A⁻ = 0.50 + 0.10 = 0.60 mmol\n' +
      'pH = 4.74 + log(0.60/0.40) = 4.74 + 0.18 = 4.92\n' +
      '(Small rise from 4.74, which shows the buffer resisting the change.)'
  },
  {
    section: II, chapter: 'Exp 9 · Titration curve', difficulty: 'M', type: 'math',
    q: 'A 0.5105 g sample of KHP (204.22 g/mol, monoprotic) reaches the equivalence point after 24.85 mL of NaOH. Calculate the molarity of the NaOH.',
    correct: 0.1006, unit: 'M', tolerance: 0.01,
    hint: 'mol KHP = mol NaOH at equivalence (1:1).',
    explanation:
      'mol KHP = 0.5105 g ÷ 204.22 g/mol = 2.4998 × 10⁻³ mol\n' +
      'KHC₈H₄O₄ + NaOH → KNaC₈H₄O₄ + H₂O (1:1) → mol NaOH = 2.4998 × 10⁻³ mol\n' +
      'M = 2.4998 × 10⁻³ mol ÷ 0.02485 L = 0.1006 M'
  },
  {
    section: II, chapter: 'Exp 11 · Ksp', difficulty: 'H', type: 'math',
    q: 'Exp 11: 2.00 mL of filtered saturated Cu(IO₃)₂ is diluted (with 2 drops NH₃) to 10.00 mL. From the calibration line, the diluted solution has [Cu²⁺] = 5.20 × 10⁻⁴ M. Calculate Ksp of Cu(IO₃)₂.',
    correct: 7.03e-8, unit: '(enter like 7.0e-8)', tolerance: 0.03,
    hint: 'Undo the dilution (Mc·Vc = Md·Vd), then [IO₃⁻] = 2[Cu²⁺].',
    explanation:
      'Saturated [Cu²⁺]: Mc = Md·Vd/Vc = (5.20 × 10⁻⁴ M)(10.00 mL)/(2.00 mL) = 2.60 × 10⁻³ M\n' +
      '[IO₃⁻] = 2 × 2.60 × 10⁻³ = 5.20 × 10⁻³ M\n' +
      'Ksp = [Cu²⁺][IO₃⁻]² = (2.60 × 10⁻³)(5.20 × 10⁻³)² = (2.60 × 10⁻³)(2.704 × 10⁻⁵) = 7.03 × 10⁻⁸\n' +
      '(Equivalent: Ksp = 4s³ with s = 2.60 × 10⁻³ M.)'
  },
  {
    section: II, chapter: 'Exp 12 · Electrochemistry', difficulty: 'M', type: 'math',
    q: 'For Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), E°cell = 1.10 V. Calculate Ecell at 25 °C when [Zn²⁺] = 0.10 M and [Cu²⁺] = 1.0 × 10⁻³ M.',
    correct: 1.04, unit: 'V', tolerance: 0.01,
    hint: 'Ecell = E° − (0.0592/n) log Q, with Q = [Zn²⁺]/[Cu²⁺] and n = 2.',
    explanation:
      'Q = [Zn²⁺]/[Cu²⁺] = 0.10 / 1.0 × 10⁻³ = 100\n' +
      'Ecell = 1.10 − (0.0592/2) log(100) = 1.10 − (0.0296)(2) = 1.10 − 0.059 = 1.04 V\n' +
      'Lower Cu²⁺ (the cathode reactant) → smaller driving force → lower voltage.'
  },
  {
    section: II, chapter: 'Exp 13 · Aspirin & esters', difficulty: 'M', type: 'math',
    q: 'Starting from 2.00 g of salicylic acid (138.12 g/mol, the limiting reagent), a student obtains 2.15 g of dry aspirin (180.16 g/mol). Calculate the percent yield.',
    correct: 82.4, unit: '%', tolerance: 0.02,
    hint: 'Salicylic acid : aspirin is 1 : 1.',
    explanation:
      'mol salicylic acid = 2.00 ÷ 138.12 = 0.01448 mol = mol aspirin possible\n' +
      'Theoretical yield = 0.01448 × 180.16 = 2.609 g\n' +
      '% yield = 2.15 ÷ 2.609 × 100 = 82.4 %'
  },
  {
    section: II, chapter: 'Exp 6 / 8 · Buffers', difficulty: 'M', type: 'short',
    q: 'Explain, with equations, how the acetic acid / acetate buffer resists a pH change when (a) a small amount of HCl and (b) a small amount of NaOH is added. Why does unbuffered water change pH so much more?',
    answer:
      'A buffer contains a weak acid (CH₃COOH) to react with added base and its conjugate base (CH₃COO⁻) to react with added acid.\n' +
      '(a) Added H₃O⁺ is consumed by acetate: CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O. The equilibrium shifts left, so [H₃O⁺] barely changes; the moles of CH₃COOH go up and CH₃COO⁻ go down by the moles of acid added.\n' +
      '(b) Added OH⁻ is consumed by acetic acid: CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O (shift right).\n' +
      'Because pH = pKa + log([A⁻]/[HA]) depends only on the ratio, small additions change the pH by only about 0.1 unit. Pure water has nothing to neutralize the added H₃O⁺ or OH⁻, so a drop of 0.1 M acid or base changes its pH by several units.',
    keyPoints: [
      'Buffer = weak acid + its conjugate base (or weak base + conjugate acid)',
      'Equation: CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O for added acid',
      'Equation: CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O for added base',
      'pH depends on the base/acid ratio, which changes only slightly (Le Chatelier shift)',
      'Water has no component to consume H₃O⁺/OH⁻, so ΔpH is large (several units)'
    ],
    explanation: 'This is the Exp 6 “Effect of a buffer system” question and the Exp 8 buffer questions combined.'
  },
  {
    section: II, chapter: 'Exp 2 / 3 · Kinetics', difficulty: 'E', type: 'short',
    q: 'Using collision theory, explain why raising the temperature increases the rate of the HCl–thiosulfate reaction, and why the effect is so large (about double per 10 °C).',
    answer:
      'Molecules must collide with enough energy (at least the activation energy, Eₐ) and with the right orientation to react. Raising the temperature increases the average kinetic energy of the molecules. That has two effects: (1) collisions happen more often, and (2), much more importantly, a larger fraction of collisions have energy ≥ Eₐ. Because the fraction of high-energy collisions grows exponentially with temperature (Arrhenius: rate = A·e^(−Eₐ/RT)), even a 10 °C rise roughly doubles the rate, so the sulfur cloudiness appears much sooner in the hot bath.',
    keyPoints: [
      'Reaction requires effective collisions with energy ≥ Eₐ (and correct orientation)',
      'Higher T → greater average kinetic energy/speed',
      'More collisions per second (minor effect)',
      'Much larger fraction of collisions exceed Eₐ (major effect, exponential — Arrhenius)',
      'Observed: shorter time for sulfur to appear at higher T'
    ],
    explanation: 'Exp 2 introduction and Exp 3 introduction.'
  },
  {
    section: II, chapter: 'Exp 4 · Soaps', difficulty: 'E', type: 'short',
    q: 'Describe the structure of a soap molecule and explain how soap allows mineral oil (or grease) to be suspended in water. What observation in the emulsion test supports this?',
    answer:
      'A soap molecule (sodium salt of a fatty acid, RCOO⁻Na⁺) is amphipathic. It has a long nonpolar hydrocarbon tail and a polar/ionic carboxylate head. The nonpolar tails dissolve in the oil droplet while the polar heads face the water, forming micelles that surround the oil. Shaking breaks the oil into small droplets; the micelles keep them dispersed and lower surface tension, making an emulsion. In the test, mineral oil + water alone separate into two layers soon after shaking, but with soap added the mixture stays cloudy and uniform (an emulsion) much longer.',
    keyPoints: [
      'Polar (hydrophilic) carboxylate head + nonpolar (hydrophobic) hydrocarbon tail',
      'Tails dissolve in oil, heads face water → micelle',
      'Oil droplets stay suspended → emulsion (reduced surface tension)',
      'Observation: oil + water separates; oil + water + soap stays mixed/cloudy'
    ],
    explanation: 'Exp 4 introduction and report questions 4–6.'
  },

  // ───────────────────────── PART III — ESSAY ─────────────────────────
  {
    section: III, chapter: 'Exp 5 / 11 · Spectrophotometry', difficulty: 'H', type: 'essay',
    q: 'Experiments 5 and 11 both used a spectrophotometer to find an equilibrium constant. Explain Beer’s law and how a calibration (standard) curve is prepared and used, including the role of the blank and the choice of wavelength. Then explain how the measured concentration was turned into Kc in Exp 5 and into Ksp in Exp 11.',
    answer:
      'Beer’s law says absorbance is directly proportional to the concentration of the absorbing species, A = εℓc. With the same cuvette (ℓ) and species (ε), A = kc, so a graph of absorbance vs. concentration is a straight line through the origin.\n\n' +
      'Calibration: prepare standards of known concentration (Exp 5: FeNCS²⁺ made with a large excess of Fe³⁺ so [FeNCS²⁺] = initial [SCN⁻]; Exp 11: Cu²⁺ standards from 0.01 M CuSO₄ by Mc·Vc = Md·Vd, each with NH₃ to form deep-blue [Cu(NH₃)₄]²⁺). Set the wavelength where the coloured species absorbs most strongly (447 nm for FeNCS²⁺, 580 nm for the copper–ammonia complex) for maximum sensitivity. Zero the instrument with a blank containing everything except the absorbing species, so absorbance from the solvent, the cuvette, or other ions is subtracted. Wipe the cuvette, align the notch, rinse with each solution, and measure from most dilute to most concentrated. Plot A vs. concentration and draw the best-fit line; its slope is k.\n\n' +
      'Use: measure the unknown’s absorbance and read its concentration off the line (or compute c = A/k).\n\n' +
      'Exp 5: In the test solutions Fe³⁺ and SCN⁻ are comparable, so all three species are present at equilibrium. [FeNCS²⁺]eq comes from the curve; moles of Fe³⁺ and SCN⁻ that reacted equal moles of FeNCS²⁺ formed; subtracting from the initial moles gives the equilibrium amounts; then Kc = [FeNCS²⁺]/([Fe³⁺][SCN⁻]), averaged over the five solutions.\n\n' +
      'Exp 11: The curve gives [Cu²⁺] in the diluted saturated solution; multiply by the dilution factor (10.00/2.00) to get [Cu²⁺] in the saturated solution (= molar solubility s). From Cu(IO₃)₂ ⇌ Cu²⁺ + 2IO₃⁻, [IO₃⁻] = 2s, so Ksp = [Cu²⁺][IO₃⁻]² = 4s³ (about 7 × 10⁻⁸).',
    keyPoints: [
      'Beer’s law A = εℓc → A = kc, linear through the origin',
      'Standards of known concentration → calibration curve (best-fit line, slope k)',
      'Blank zeroes out the solvent/cuvette/other species; λ chosen at maximum absorbance (447 nm, 580 nm) for sensitivity',
      'Exp 5: excess Fe³⁺ in standards; equilibrium moles via subtraction (ICE); Kc = [FeNCS²⁺]/([Fe³⁺][SCN⁻])',
      'Exp 11: NH₃ to form [Cu(NH₃)₄]²⁺; undo dilution; [IO₃⁻] = 2[Cu²⁺]; Ksp = [Cu²⁺][IO₃⁻]² = 4s³'
    ],
    explanation: 'Synthesizes Exp 5, Exp 11 and Appendix A (SPEC 200 operation).'
  },
  {
    section: III, chapter: 'Exp 6 · Le Chatelier', difficulty: 'M', type: 'essay',
    q: 'State Le Chatelier’s principle. Using at least THREE specific systems from Experiment 6 (one involving a concentration change from complex formation or precipitation, one showing the common-ion effect, and one showing a temperature effect), describe what was added or changed, what you observed, and explain the shift with an equation.',
    answer:
      'Le Chatelier’s principle: if an external stress (a change in concentration, temperature, etc.) is applied to a system at dynamic equilibrium, the equilibrium shifts in the direction that minimizes the stress.\n\n' +
      '1) Concentration / complex ion: [Cu(H₂O)₄]²⁺ (light blue) + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺ (deep blue-violet) + 4H₂O. Adding NH₃ shifts it right (deep blue). Adding HCl removes NH₃ (NH₃ + H⁺ → NH₄⁺), so it shifts left and the light blue returns.\n' +
      '   Silver series: Ag₂CO₃(s) dissolves in HNO₃ because H⁺ removes CO₃²⁻ (→ H₂CO₃ → H₂O + CO₂, bubbles). Adding HCl precipitates white AgCl. NH₃ dissolves AgCl by forming [Ag(NH₃)₂]⁺ (removing Ag⁺). Re-acidifying re-forms AgCl. KI gives yellow AgI, and Na₂S gives black Ag₂S, because each new solid is less soluble and pulls Ag⁺ out of the previous equilibrium.\n\n' +
      '2) Common ion: [Co(H₂O)₆]²⁺ (pink) + 4Cl⁻ ⇌ [CoCl₄]²⁻ (blue) + 6H₂O. Adding concentrated HCl (common ion Cl⁻) shifts it right, turning the solution blue. Adding water shifts it back to pink. (The acetate buffer is another common-ion case: adding NaCH₃CO₂ to acetic acid shifts CH₃COOH ⇌ H₃O⁺ + CH₃COO⁻ left and raises the pH.)\n\n' +
      '3) Temperature: heating the CoCl₂ solution in boiling water turns it blue. Heat acts like a reactant of an endothermic reaction, so the equilibrium shifts right toward [CoCl₄]²⁻; cooling restores the pink. Likewise, for 2NO₂ ⇌ N₂O₄ + 58 kJ (exothermic), cooling favours N₂O₄.\n\n' +
      'In every case the system shifts in the direction that uses up what was added or replaces what was removed.',
    keyPoints: [
      'Correct statement of Le Chatelier’s principle (stress → shift that minimizes it)',
      'Concentration example with equation and colour (e.g., Cu–NH₃ + HCl, or Ag⁺ series)',
      'Common-ion example (Cl⁻ with CoCl₄²⁻, or acetate with acetic acid)',
      'Temperature example: heat shifts toward the endothermic side (CoCl₄²⁻ blue when hot)',
      'Observations (colours/precipitates/bubbles) matched to the shift direction'
    ],
    explanation: 'Covers the Exp 6 report sheet in essay form.'
  },
  {
    section: III, chapter: 'Exp 3 · Rate law & Eₐ', difficulty: 'H', type: 'essay',
    q: 'Describe how Experiment 3 determined the rate law and activation energy of S₂O₃²⁻ + 2H₃O⁺ → S(s) + SO₂ + 3H₂O. Include: what was measured and why 1/t represents the rate, how one variable was isolated at a time, the graphical and initial-rate methods for finding the orders a and b, and how the Arrhenius plot gives Eₐ.',
    answer:
      'Measurement: The reaction forms colloidal sulfur. The beaker sits on a paper marked with an “x”, and the time t for the sulfur to hide the x is recorded. Each run stops at the same amount of sulfur (a fixed Δconc), so rate = Δconc/Δt ∝ 1/t.\n\n' +
      'One variable at a time: Rate = k[S₂O₃²⁻]ᵃ[H₃O⁺]ᵇ. In Part I, [S₂O₃²⁻] is varied (50 → 10 mL of 0.25 M thiosulfate, with water added to keep the total volume at 55.0 mL), so [H₃O⁺] and T stay constant and 1/t = k′[S₂O₃²⁻]ᵃ. In Part II, the HCl volume is varied with water, keeping 20 mL thiosulfate + 20 mL water and a total of 70.0 mL, so 1/t = k″[H₃O⁺]ᵇ. Concentrations come from M₁V₁ = M₂V₂.\n\n' +
      'Graphical method: Plot 1/t (y) vs. concentration (x). A horizontal line means order 0, a straight line through the origin means order 1, and an upward curve means order 2 or higher.\n\n' +
      'Initial-rate method: Choose two trials where one concentration is double the other and the other reactant is constant. Then (C₁/C₂)ᵃ = rate₁/rate₂ = t₂/t₁, so a = log(t₂/t₁)/log 2. Typical results are a ≈ 1 and b ≈ 0, giving Rate = k[S₂O₃²⁻]. The overall order is a + b. The orders are found experimentally, not from the coefficients in the equation.\n\n' +
      'Activation energy: In Part III the concentrations are fixed and the temperature is varied (room temperature to about 60 °C). Rate = A·e^(−Eₐ/RT) with 1/t for the rate gives ln(1/t) = ln A′ − (Eₐ/R)(1/T). Plot ln(1/t) (y) vs. 1/T in kelvin (x). The best-fit line has slope = −Eₐ/R (from two points on the line), so Eₐ = −slope × 8.314 J/mol·K, a positive value usually around 40–80 kJ/mol.',
    keyPoints: [
      'Time for the x to disappear; fixed amount of S formed → rate ∝ 1/t',
      'Constant total volume/temperature so only one concentration changes per series; M₁V₁ = M₂V₂',
      'Graph shapes: horizontal = 0, line = 1, curve = 2; initial-rate ratio method with doubled concentration',
      'Rate law from experiment (≈ k[S₂O₃²⁻], b ≈ 0), not from coefficients',
      'Arrhenius plot ln(1/t) vs 1/T (K): slope = −Eₐ/R → Eₐ = −slope·R'
    ],
    explanation: 'Synthesis of the whole Exp 3 report.'
  },
  {
    section: III, chapter: 'Exp 1 / 13 · Synthesis & yield', difficulty: 'M', type: 'essay',
    q: 'Choose ONE synthesis — the copper compound (Exp 1) or aspirin (Exp 13). Write the balanced reaction, explain the purpose of at least three procedure steps, show how the theoretical and percent yield are calculated (identify the limiting reagent), and discuss sources of error that could make the percent yield less than 100% and more than 100%.',
    answer:
      'Example — Aspirin (Exp 13):\n' +
      'Reaction: salicylic acid (C₇H₆O₃) + acetic anhydride (C₄H₆O₃) → acetylsalicylic acid (C₉H₈O₄, an ester) + acetic acid, with H₂SO₄ as the catalyst.\n\n' +
      'Steps: (1) 5 drops of concentrated H₂SO₄ catalyze the esterification. (2) Heating on a steam bath for at least 10 minutes speeds the reaction. Acetic anhydride is used instead of acetic acid because the reaction goes to completion rather than reaching an equilibrium that leaves salicylic acid behind. (3) Cooling, scratching the flask with a glass rod, and adding cold water with an ice bath induce crystallization and decompose the excess anhydride. (4) Vacuum filtration with ice-cold water collects the crystals while dissolving as little product as possible. (5) Drying at no more than 50 °C, because a hotter oven degrades aspirin. (6) A melting point (lit. ≈ 135–140 °C) checks purity.\n\n' +
      'Yield: 2.00 g salicylic acid ÷ 138.12 g/mol = 0.01448 mol. Acetic anhydride (5.00 mL × 1.08 g/mL ÷ 102.09 g/mol = 0.0529 mol) is in excess, so salicylic acid is limiting. Theoretical yield = 0.01448 × 180.16 = 2.61 g aspirin. % yield = actual ÷ 2.61 × 100.\n\n' +
      'Errors: Below 100% — incomplete reaction (too little heating), product left in the flask or on the policeman, crystals dissolved in too much or warm wash water, product passing through the filter, spills. Above 100% — crystals still wet with water, unreacted salicylic acid or acetic acid trapped in the solid, or weighing errors (forgetting the filter paper). Impurities also lower and broaden the melting point.\n\n' +
      '(For Exp 1, the reaction is Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO₂ + 2H₂O, then CuSO₄·5H₂O is crystallized with H₂SO₄/acetone. Cu is limiting; theoretical yield = mol Cu × 249.69 g/mol. Wet crystals or trapped acid give more than 100%; product left dissolved, lost in transfer, or oven-dehydrated gives less.)',
    keyPoints: [
      'Correct balanced reaction (and catalyst/role of reagents)',
      'Purpose of ≥ 3 steps (catalyst, heating, crystallization/ice, washing solvent choice, drying conditions, hood…)',
      'Limiting reagent identified with mole calculation; theoretical yield in grams; % yield formula',
      'Errors for < 100% (losses, incomplete reaction, solubility in wash)',
      'Errors for > 100% (wet product, impurities/unreacted reagent, weighing mistakes)'
    ],
    explanation: 'Both syntheses’ report sheets ask exactly these questions.'
  }
];

// Spread the correct answers across A–D (the source list was written with the
// key mostly in position B). Deterministic, so saved answers stay valid.
const TARGET = [2, 0, 3, 1, 1, 3, 0, 2, 3, 2, 1, 0];
let k = 0;
export const exam = RAW.map((q) => {
  if (q.type !== 'mcq' || !q.choices || q.choices.length !== 4) return q;
  const t = TARGET[k++ % TARGET.length];
  if (t === q.correct) return q;
  const choices = [...q.choices];
  [choices[q.correct], choices[t]] = [choices[t], choices[q.correct]];
  return { ...q, choices, correct: t };
});
