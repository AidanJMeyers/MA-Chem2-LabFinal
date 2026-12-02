import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip } from '../components/Visual.jsx';
import { VacuumFiltration } from '../components/Diagrams.jsx';

const IMG = {
  intro: { src: 'ch01_copper/01a_intro_equations_p7.png', alt: 'Experiment 1 introduction and equations [1] and [2] — lab manual p. 7', caption: 'Manual p. 7 — Cu + HNO₃ chemistry and the crystallization idea' },
  proc: { src: 'ch01_copper/01b_procedure_p7.png', alt: 'Experiment 1 procedure steps 1–13 — lab manual p. 7', caption: 'Manual p. 7 — procedure (continues on p. 8)' },
  calc: { src: 'ch01_copper/01c_limiting_reagent_worksheet_p10.png', alt: 'Limiting reagent and percent yield worksheet — lab manual p. 10', caption: 'Manual p. 10 — the report-sheet calculations' }
};

export default {
  id: 1,
  label: 'Exp 1',
  longLabel: 'Experiment 1',
  pages: '7–10',
  title: 'Synthesis of a Copper Compound',
  subtitle: 'Oxidize copper metal with nitric acid, crystallize CuSO₄·5H₂O with H₂SO₄ + acetone, and find the limiting reagent and percent yield.',
  objective:
    'To convert copper metal into copper(II) sulfate pentahydrate (Cu → Cu²⁺ with HNO₃, then crystallize CuSO₄·5H₂O using H₂SO₄ and acetone), and to use stoichiometry to find the limiting reagent, theoretical yield and percent yield. Most steps are done in the fume hood because the reaction releases toxic, red-brown NO₂ gas.',
  blocks: [
    {
      id: 'chemistry',
      title: 'Why copper dissolves in nitric acid (but not HCl)',
      subtitle: 'Equations [1] and [2], oxidizing acids, NO₂',
      images: [IMG.intro],
      content: (
        <>
          <p>
            Copper sits <em>below</em> hydrogen in the activity series (E°(Cu²⁺/Cu) = +0.34 V, more positive than H⁺/H₂ at 0.00 V).
            That means H⁺ is not a strong enough oxidizing agent to pull electrons off copper: Cu + 2H⁺ → Cu²⁺ + H₂ has ΔG° ≈ +65 kJ, so
            copper does <strong>not</strong> dissolve in “non-oxidizing” acids such as HCl or dilute H₂SO₄. Nitric acid is different — its
            <strong> nitrate ion is the oxidizing agent</strong>. In concentrated HNO₃, NO₃⁻ (N = +5) is reduced to NO₂ (N = +4), a red-brown, toxic gas,
            while Cu (0) is oxidized to blue Cu²⁺ (+2). Coupling copper's oxidation to nitrate's reduction makes ΔG negative overall.
          </p>
          <Eq label="[1] molecular">Cu(s) + 4 HNO₃(aq) → Cu(NO₃)₂(aq) + 2 NO₂(g) + 2 H₂O(l)</Eq>
          <Eq label="[2] net ionic">Cu(s) + 4 H⁺(aq) + 2 NO₃⁻(aq) → Cu²⁺(aq) + 2 NO₂(g) + 2 H₂O(l)</Eq>
          <Callout kind="warn" title="Watch out — the manual's “molecular” equation [1] is not a true molecular equation">
            The manual writes Cu(s) + 4HNO₃(aq) → Cu²⁺(aq) + 2NO₂(g) + 2H₂O(l). The left side is neutral but the right side carries a 2+ charge, so it is
            neither balanced for charge nor “molecular.” On the report, write the molecular form with Cu(NO₃)₂ (all species as neutral compounds) and the net ionic
            form as in [2]. Only 2 of the 4 nitrates are reduced; the other 2 are spectators that end up paired with Cu²⁺.
          </Callout>
          <Table
            headers={['Species', 'Oxidation number change', 'Role']}
            rows={[
              ['Cu', '0 → +2 (loses 2 e⁻)', 'reducing agent — oxidized'],
              ['N in NO₃⁻', '+5 → +4 in NO₂ (gains 1 e⁻ each, ×2)', 'oxidizing agent — reduced'],
              ['H⁺', 'no change', 'supplies H to form water']
            ]}
          />
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li><strong>Color clues:</strong> red-brown gas = NO₂; bright blue solution = hydrated Cu²⁺.</li>
            <li><strong>Electron bookkeeping:</strong> 2 e⁻ lost by Cu = 2 × 1 e⁻ gained by two nitrogens → coefficient 2 on NO₂.</li>
            <li><strong>Why it matters:</strong> the same “which acid can dissolve which metal” logic reappears in Exp 2 (Cu does not react with 6 M HCl) and Exp 12 (reduction potentials).</li>
          </ul>
        </>
      )
    },
    {
      id: 'free-energy',
      title: 'Report Q2: showing ΔG° is negative',
      subtitle: 'ΔG°rxn = ΣnΔG°f(products) − ΣnΔG°f(reactants)',
      images: [IMG.intro],
      content: (
        <>
          <p>
            The report asks you to look up standard free energies of formation and prove the net reaction is spontaneous. Use the net ionic equation [2].
            Elements in their standard state (Cu(s)) and H⁺(aq) have ΔG°f = 0 by definition. A negative ΔG° means the reaction is thermodynamically favorable
            (product-favored) under standard conditions — compare with Cu + 2H⁺ → Cu²⁺ + H₂, whose ΔG° = +65.5 kJ (unfavorable).
          </p>
          <Table
            headers={['Species', 'ΔG°f (kJ/mol)', 'coefficient']}
            rows={[
              ['Cu(s)', '0', '1 (reactant)'],
              ['H⁺(aq)', '0', '4 (reactant)'],
              ['NO₃⁻(aq)', '−108.7', '2 (reactant)'],
              ['Cu²⁺(aq)', '+65.5', '1 (product)'],
              ['NO₂(g)', '+51.3', '2 (product)'],
              ['H₂O(l)', '−237.1', '2 (product)']
            ]}
          />
          <Worked
            title="ΔG° for Cu + 4H⁺ + 2NO₃⁻ → Cu²⁺ + 2NO₂ + 2H₂O"
            steps={[
              'Products: (1)(+65.5) + (2)(+51.3) + (2)(−237.1) = 65.5 + 102.6 − 474.2 = −306.1 kJ',
              'Reactants: (1)(0) + (4)(0) + (2)(−108.7) = −217.4 kJ',
              'ΔG° = products − reactants = −306.1 − (−217.4) = −88.7 kJ'
            ]}
            answer="ΔG° ≈ −89 kJ per mol Cu → spontaneous (favorable)"
          />
          <Callout kind="info" title="Group exercise 5a — why two groups get different ΔG° values">
            Different textbooks/websites list slightly different ΔG°f values (e.g. NO₃⁻ is −108.7 or −111.3 kJ/mol), so answers of roughly −84 to −89 kJ are all fine.
            Real disagreements usually come from forgetting coefficients, using ΔH°f instead of ΔG°f, using the gas instead of liquid water, or flipping the sign (reactants − products).
          </Callout>
        </>
      )
    },
    {
      id: 'procedure',
      title: 'Procedure: what you did and why',
      subtitle: 'Steps 1–9: weighing, dissolving Cu in HNO₃ in the hood, boiling, adding H₂SO₄',
      images: [IMG.proc],
      content: (
        <>
          <p>
            Lab quizzes love “why” questions about the procedure. Know the reason behind each step, not just the step.
          </p>
          <Table
            headers={['Step', 'What you do', 'Why']}
            rows={[
              ['1–2', 'Weigh a dry 250-mL beaker, then beaker + ~3 g Cu turnings (to 0.01 g)', 'Mass of Cu by difference — this is the limiting reagent, so its mass sets the theoretical yield.'],
              ['3', 'Steps 4–9 in the fume hood, wearing gloves', 'NO₂ is a toxic, red-brown gas; 8 M HNO₃ and 8 M H₂SO₄ are corrosive.'],
              ['4–6', 'Add the 26 mL of 8 M HNO₃ about 3 mL at a time, waiting for NO₂ to die down; press Cu with a stirring rod', 'Controls a vigorous, gas-producing, exothermic reaction (prevents foaming over/splattering); pressing the turnings keeps fresh Cu surface in contact with acid.'],
              ['7', 'Boil until no NO₂ remains, all Cu dissolved, volume ≈ ½', 'Finishes the reaction, drives off dissolved NO₂, and concentrates the Cu²⁺ solution so the product will crystallize.'],
              ['8', 'Remove with beaker tongs, cool 5 min', 'Safety (hot glass); cooling before adding acid reduces spattering.'],
              ['9', 'Slowly add 30 mL 8 M H₂SO₄ with stirring', 'Supplies SO₄²⁻ for CuSO₄·5H₂O; dilution of H₂SO₄ is exothermic, so add slowly.']
            ]}
          />
          <Callout kind="danger" title="Safety & waste">
            Goggles, apron, gloves; work in a hood that is drawing air. Acetone (used later) is flammable — no flames, and never add it to a hot solution.
            Waste: acetone/acid washes go in the labeled waste bottle; crystals go in the container labeled “copper sulfate.” Nothing goes down the drain.
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>HNO₃ is used in excess (see the stoichiometry block), which is why Cu should completely dissolve.</li>
            <li>The blue color you see is Cu²⁺(aq), i.e. [Cu(H₂O)₄]²⁺/[Cu(H₂O)₆]²⁺ — the same ion that makes the crystals blue.</li>
          </ul>
        </>
      )
    },
    {
      id: 'crystallization',
      title: 'Crystallizing CuSO₄·5H₂O with acetone + vacuum filtration',
      subtitle: 'Steps 10–18: ice bath, acetone, Büchner funnel, air drying',
      images: [IMG.proc],
      content: (
        <>
          <p>
            Copper(II) sulfate pentahydrate is very soluble in water but practically <strong>insoluble in acetone</strong>. Acetone mixes with water, so pouring it into the
            aqueous solution makes the solvent much less able to dissolve the ionic salt and the product crystallizes out (an “anti-solvent” crystallization).
            Cold makes it even less soluble, so an ice bath increases the yield. The crystals are blue because each CuSO₄ unit holds five waters of hydration.
          </p>
          <Table
            headers={['Step', 'What you do', 'Why']}
            rows={[
              ['10', 'Cool in ice bath until only warm', 'Acetone boils at 56 °C and is flammable — it must not hit a hot solution.'],
              ['11', 'Add 20 mL acetone slowly, do NOT stir, sit 10 min', 'Undisturbed solution grows larger, purer crystals; stirring gives a fine powder that traps impurities and is harder to filter.'],
              ['12', 'Ice bath 20 more minutes', 'Lower temperature → lower solubility → more product crystallizes.'],
              ['13', 'Vacuum filter; transfer with acetone, never water', 'Water would redissolve the product and lower the yield.'],
              ['14–16', 'Break suction, add 20 mL acetone, let it percolate, re-apply suction (twice), then pull air 10 min', 'Acetone washes off water/acid; breaking suction lets the wash soak through the crystals instead of shooting straight through.'],
              ['17', 'Transfer to a weighed Petri dish, do not touch, air-dry ≥ 20 min. NOT in the oven', 'Crystals are acidic (burns). Oven heat drives off the water of hydration (blue CuSO₄·5H₂O → white anhydrous CuSO₄), which changes the compound and its mass.'],
              ['18', 'Weigh dish + dry crystals', 'Actual yield by difference.']
            ]}
          />
          <Figure caption="Vacuum (Büchner) filtration — clamp the flask; break the suction before adding each acetone wash.">
            <VacuumFiltration />
          </Figure>
          <Eq note="Overall: the Cu²⁺ made in step 6 ends up in the crystal lattice with sulfate and five waters">
            Cu²⁺(aq) + SO₄²⁻(aq) + 5 H₂O(l) → CuSO₄·5H₂O(s)
          </Eq>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li><strong>Group exercise 5b:</strong> large, deep-blue crystals = slow, undisturbed crystallization; pale, powdery, or greenish solid = stirred, rushed, or still wet with acid/nitrate.</li>
            <li>Damp crystals weigh too much (water/acetone/acid still present) → percent yield can exceed 100%.</li>
          </ul>
        </>
      )
    },
    {
      id: 'stoichiometry',
      title: 'Limiting reagent, theoretical yield and percent yield',
      subtitle: 'The calculations on report p. 10',
      images: [IMG.calc],
      content: (
        <>
          <p>
            The manual tells you to use the ratio <strong>1 mol Cu (as Cu²⁺) : 4 mol HNO₃ : 1 mol CuSO₄·5H₂O</strong>. Work out how much product each reactant
            could make; the one that makes <em>less</em> is the limiting reagent and fixes the theoretical yield. (H₂SO₄ — 30 mL × 8 M = 0.24 mol — is in large excess and is not considered.)
          </p>
          <Worked
            title="Typical data: 3.00 g Cu, 26.0 mL of 8.0 M HNO₃, 9.85 g of dry crystals"
            steps={[
              'mol Cu = 3.00 g ÷ 63.55 g/mol = 0.04721 mol Cu',
              'mol HNO₃ = 0.0260 L × 8.0 mol/L = 0.208 mol HNO₃',
              'Product possible from Cu: 0.04721 mol Cu × (1 mol CuSO₄·5H₂O / 1 mol Cu) = 0.04721 mol',
              'Product possible from HNO₃: 0.208 mol × (1 mol / 4 mol HNO₃) = 0.0520 mol',
              '0.04721 < 0.0520 → copper is the limiting reagent (HNO₃ is in excess)',
              'Theoretical yield = 0.04721 mol × 249.69 g/mol = 11.79 g CuSO₄·5H₂O',
              'Percent yield = (actual ÷ theoretical) × 100 = (9.85 ÷ 11.79) × 100 = 83.5 %'
            ]}
            answer="Cu limiting · theoretical 11.8 g · 83.5 % yield"
          />
          <Table
            headers={['Quantity on report sheet', 'How to get it']}
            rows={[
              ['Mass of metallic copper', '(beaker + Cu) − (empty beaker)'],
              ['Mass of product', '(product + filter paper + dish) − (filter paper) − (dish)'],
              ['Molar mass CuSO₄·5H₂O', '63.55 + 32.07 + 4(16.00) + 5(18.02) = 249.7 g/mol — include the 5 waters!'],
              ['% yield', 'actual ÷ theoretical × 100']
            ]}
          />
          <Callout kind="tip" title="Most common mistake">
            Using the molar mass of anhydrous CuSO₄ (159.6 g/mol) instead of the pentahydrate (249.7 g/mol). The product you weigh contains the water, so the theoretical yield must too.
          </Callout>
        </>
      )
    },
    {
      id: 'errors',
      title: 'Sources of error & group-exercise discussion',
      subtitle: 'Report Q4 and Q5c',
      images: [IMG.calc],
      content: (
        <>
          <p>
            The report asks for three sources of error that could push the yield below or above 100%. Always connect the error to the <em>direction</em> it moves the result.
          </p>
          <Table
            headers={['Error', 'Effect on % yield', 'Why']}
            rows={[
              ['Crystals still wet with water/acetone/acid', 'too HIGH (can exceed 100 %)', 'extra mass that is not product'],
              ['Co-precipitated impurities (e.g. Cu(NO₃)₂, excess H₂SO₄)', 'too HIGH', 'impurity mass counted as product'],
              ['Washing/transferring with water', 'too LOW', 'product dissolves in water'],
              ['Not cooled long enough / too little acetone', 'too LOW', 'product left dissolved in the filtrate'],
              ['Crystals left in beaker or on paper; splattering while boiling', 'too LOW', 'mechanical loss'],
              ['Cu not completely dissolved', 'too LOW', 'less Cu²⁺ formed than the mass of Cu assumes'],
              ['Drying in an oven', 'too LOW', 'loss of waters of hydration (mass drops)']
            ]}
          />
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li><strong>Group exercise 5c (procedure variations):</strong> how long you boiled (volume left), how cold and how long you cooled, whether you stirred while adding acetone, how many acetone washes, how long suction ran, and how long the crystals dried.</li>
            <li>A yield above 100 % is never “great” — it signals a wet or impure product.</li>
          </ul>
          <ExamTip>
            Expect: (1) write the molecular and net ionic equations; (2) identify the gas (NO₂, red-brown, toxic → hood); (3) a limiting-reagent / % yield calculation with
            CuSO₄·5H₂O; (4) “why acetone?” and “why not water / why not the oven?”; (5) an error that makes the yield too high vs too low.
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Oxidizing acid', def: 'An acid whose anion (here NO₃⁻) is a stronger oxidizing agent than H⁺; HNO₃ dissolves Cu, HCl cannot.', tag: 'concept', tagColor: 'sky' },
      { term: 'NO₂', def: 'Nitrogen dioxide: red-brown, toxic gas formed when NO₃⁻ is reduced. The reason the reaction is done in a hood.', tag: 'safety', tagColor: 'red' },
      { term: 'Hydrate / water of hydration', def: 'Water molecules built into a crystal. CuSO₄·5H₂O (blue) holds 5 per formula unit; heating removes them (white CuSO₄).' },
      { term: 'Anti-solvent crystallization', def: 'Adding a miscible liquid in which the product is insoluble (acetone) to force it out of solution.' },
      { term: 'Vacuum filtration', def: 'Filtering through a Büchner funnel with suction to separate and dry crystals quickly.' },
      { term: 'Limiting reagent', def: 'The reactant that produces the least product; it is completely used up and sets the theoretical yield. Here: Cu.' },
      { term: 'Excess reagent', def: 'A reactant left over after the limiting one is consumed (HNO₃ and H₂SO₄ here).' },
      { term: 'Theoretical yield', def: 'Maximum product mass calculated from the limiting reagent by stoichiometry.' },
      { term: 'Percent yield', def: '(actual ÷ theoretical) × 100 %. >100 % means wet/impure product.' },
      { term: 'ΔG°', def: 'Standard free-energy change; negative = spontaneous (product-favored).' },
      { term: 'Net ionic equation', def: 'Shows only species that change; spectator ions are removed.' }
    ],
    laws: [
      { name: 'Molecular equation', desc: 'Cu(s) + 4HNO₃(aq) → Cu(NO₃)₂(aq) + 2NO₂(g) + 2H₂O(l)' },
      { name: 'Net ionic equation', desc: 'Cu(s) + 4H⁺(aq) + 2NO₃⁻(aq) → Cu²⁺(aq) + 2NO₂(g) + 2H₂O(l)' },
      { name: 'Crystallization', desc: 'Cu²⁺(aq) + SO₄²⁻(aq) + 5H₂O(l) → CuSO₄·5H₂O(s)' },
      { name: 'Free energy of reaction', desc: 'ΔG°rxn = ΣnΔG°f(products) − ΣnΔG°f(reactants) ≈ −89 kJ (spontaneous)' },
      { name: 'Percent yield', desc: '% yield = actual mass ÷ theoretical mass × 100' }
    ],
    methods: [
      { name: 'Limiting reagent in 4 steps', expand: 'grams → moles → product moles → compare', desc: 'Convert each reactant to moles, convert each to moles of product with the ratio (1 Cu : 4 HNO₃ : 1 product), the smaller answer is the limiting reagent, multiply it by 249.69 g/mol.' },
      { name: 'Mass by difference', desc: 'Always weigh the container empty and full on the same balance; product = full − empty − filter paper.' },
      { name: '“Why” memory hook', expand: 'Hood – Hot – Acetone – Air', desc: 'Hood for NO₂; let it cool before acetone (flammable, bp 56 °C); acetone not water (product insoluble in acetone); air-dry not oven (keep the 5 H₂O).' }
    ],
    diagrams: [
      { title: 'Vacuum filtration setup', visual: <VacuumFiltration />, caption: 'Break suction, add acetone wash, let it percolate, reapply suction.' }
    ]
  },
  questions: [
    {
      q: 'Why are steps 4–9 of the copper synthesis performed in a fume hood?',
      type: 'mcq',
      choices: ['The copper turnings are radioactive', 'The reaction produces toxic red-brown NO₂ gas', 'Acetone must be heated to its boiling point', 'Hydrogen gas is produced and could explode'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Nitrate is reduced to NO₂, a toxic red-brown gas. Note H₂ is NOT the gas — that would be the reaction of an active metal with a non-oxidizing acid.'
    },
    {
      q: 'Copper does not dissolve in 6 M HCl but does dissolve in 8 M HNO₃. The best explanation is:',
      type: 'mcq',
      choices: ['HNO₃ is a stronger acid than HCl', 'Cl⁻ forms an insoluble precipitate on copper', 'NO₃⁻ is a strong oxidizing agent that can oxidize Cu; H⁺ alone cannot', 'HNO₃ is more concentrated, so it reacts faster'],
      correct: 2,
      difficulty: 'M',
      explanation: 'Both acids are strong. Cu is below H₂ in the activity series (E° = +0.34 V), so H⁺ cannot oxidize it (ΔG > 0). Nitrate (N +5) is reduced to NO₂ and makes ΔG negative.'
    },
    {
      q: 'In the net ionic equation Cu + 4H⁺ + 2NO₃⁻ → Cu²⁺ + 2NO₂ + 2H₂O, which species is reduced?',
      type: 'mcq',
      choices: ['Cu', 'H⁺', 'H₂O', 'NO₃⁻'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Nitrogen goes from +5 in NO₃⁻ to +4 in NO₂ — a gain of electrons (reduction). Cu is oxidized (0 → +2).'
    },
    {
      q: 'Why is acetone added to the copper(II) solution in step 11?',
      type: 'mcq',
      choices: ['CuSO₄·5H₂O is practically insoluble in acetone, so it crystallizes out', 'Acetone reacts with Cu²⁺ to form a blue complex', 'Acetone neutralizes the excess sulfuric acid', 'Acetone raises the boiling point so the solution can be heated more'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Acetone is miscible with water but the ionic hydrate is insoluble in it, so adding acetone (and cooling) forces CuSO₄·5H₂O out of solution.'
    },
    {
      q: 'Why must the crystals NOT be dried in the oven?',
      type: 'mcq',
      choices: ['The oven would melt the filter paper', 'Heating removes the waters of hydration, converting blue CuSO₄·5H₂O to white CuSO₄ and lowering the mass', 'Copper sulfate explodes above 50 °C', 'The oven would oxidize Cu²⁺ back to Cu metal'],
      correct: 1,
      difficulty: 'M',
      explanation: 'The product is a hydrate. Heat drives off the 5 H₂O, changing the compound and making the measured yield too low (and acetone vapor + heat is a fire hazard).'
    },
    {
      q: 'The crystals are washed with acetone rather than water because:',
      type: 'mcq',
      choices: ['water would react with the sulfate', 'acetone is cheaper', 'water would dissolve the product, lowering the yield; acetone removes water and evaporates quickly', 'acetone adds mass and increases the yield'],
      correct: 2,
      difficulty: 'E',
      explanation: 'CuSO₄·5H₂O is water-soluble. Acetone washes away water/acid without dissolving the product and evaporates fast, speeding drying.'
    },
    {
      q: 'A student reports a 112 % yield of CuSO₄·5H₂O. The most likely cause is:',
      type: 'mcq',
      choices: ['The crystals were rinsed with water', 'Not all of the copper dissolved', 'The solution was not cooled long enough', 'The crystals were still damp (water/acetone/acid) when weighed'],
      correct: 3,
      difficulty: 'M',
      explanation: 'Only extra mass that is not product (solvent, trapped acid, impurities) can push the yield above 100 %. The other choices all lower the yield.'
    },
    {
      q: 'Why should you NOT stir the solution while the acetone is being added and the crystals are forming?',
      type: 'mcq',
      choices: ['Undisturbed crystallization gives larger, purer crystals; stirring produces fine powder that traps impurities', 'Stirring would cause the acetone to ignite', 'Stirring evaporates the sulfuric acid', 'Stirring converts the pentahydrate to the anhydrous salt'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Slow, undisturbed growth gives well-formed crystals that filter and wash cleanly.'
    },
    {
      q: 'Why is the 8 M HNO₃ added about 3 mL at a time, letting the NO₂ evolution die down between additions?',
      type: 'mcq',
      choices: ['To keep the copper as the excess reagent', 'Nitric acid must be diluted to below 1 M before it reacts', 'To control the vigorous, exothermic, gas-producing reaction so it does not foam over or spatter', 'So that hydrogen gas can escape safely'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Adding it all at once produces a violent burst of NO₂ and heat. Small portions keep the reaction controlled.'
    },
    {
      q: 'A student uses 3.12 g of copper turnings. How many moles of copper is this? (Cu = 63.55 g/mol)',
      type: 'math',
      correct: 0.04910,
      unit: 'mol',
      tolerance: 0.02,
      hint: 'moles = mass ÷ molar mass',
      difficulty: 'E',
      explanation: 'n = 3.12 g ÷ 63.55 g/mol\n= 0.0491 mol Cu'
    },
    {
      q: 'Starting from 2.85 g Cu and excess HNO₃, what is the theoretical yield (in grams) of CuSO₄·5H₂O? (Cu = 63.55; CuSO₄·5H₂O = 249.69 g/mol)',
      type: 'math',
      correct: 11.20,
      unit: 'g',
      tolerance: 0.02,
      hint: '1 mol Cu → 1 mol CuSO₄·5H₂O. Use the pentahydrate molar mass.',
      difficulty: 'M',
      explanation: 'mol Cu = 2.85 ÷ 63.55 = 0.04485 mol\nmol product = 0.04485 mol (1 : 1)\nmass = 0.04485 × 249.69 = 11.20 g CuSO₄·5H₂O'
    },
    {
      q: 'The theoretical yield is 11.79 g and the student recovers 10.42 g of dry crystals. What is the percent yield?',
      type: 'math',
      correct: 88.4,
      unit: '%',
      tolerance: 0.02,
      hint: '% yield = actual ÷ theoretical × 100',
      difficulty: 'E',
      explanation: '% yield = 10.42 ÷ 11.79 × 100\n= 88.4 %'
    },
    {
      q: '26.0 mL of 8.0 M HNO₃ is used. Using the manual’s ratio (4 mol HNO₃ per 1 mol CuSO₄·5H₂O), what is the maximum number of moles of product the nitric acid could make?',
      type: 'math',
      correct: 0.0520,
      unit: 'mol',
      tolerance: 0.02,
      hint: 'mol HNO₃ = M × V(L); then divide by 4.',
      difficulty: 'M',
      explanation: 'mol HNO₃ = 8.0 mol/L × 0.0260 L = 0.208 mol\nmol product = 0.208 ÷ 4 = 0.0520 mol\nCompare with ~0.047 mol from 3.0 g Cu → Cu is limiting, HNO₃ is in excess.'
    },
    {
      q: 'The product of this experiment is copper(II) sulfate ________ (the name for CuSO₄·5H₂O, with its five waters of hydration).',
      type: 'fillblank',
      correct: ['pentahydrate', 'penta hydrate'],
      difficulty: 'E',
      explanation: 'CuSO₄·5H₂O = copper(II) sulfate pentahydrate. “Penta” = 5 waters of hydration; this is why the molar mass is 249.69 g/mol, not 159.61 g/mol.'
    },
    {
      q: 'Write the balanced molecular equation and the net ionic equation for copper metal reacting with nitric acid, and identify the oxidizing and reducing agents.',
      type: 'short',
      answer: 'Molecular: Cu(s) + 4HNO₃(aq) → Cu(NO₃)₂(aq) + 2NO₂(g) + 2H₂O(l).\nNet ionic: Cu(s) + 4H⁺(aq) + 2NO₃⁻(aq) → Cu²⁺(aq) + 2NO₂(g) + 2H₂O(l).\nCu is oxidized (0 → +2), so it is the reducing agent; nitrate is reduced (N +5 → +4 in NO₂), so NO₃⁻ (HNO₃) is the oxidizing agent.',
      keyPoints: ['Correct coefficients 1 : 4 → 1 : 2 : 2', 'Molecular form uses Cu(NO₃)₂ (neutral compounds)', 'Net ionic keeps only 2 NO₃⁻ (the ones reduced)', 'Cu = reducing agent; NO₃⁻ = oxidizing agent'],
      difficulty: 'M',
      explanation: 'Two of the four nitrates are spectators in the molecular equation; they cancel in the net ionic form.'
    },
    {
      q: 'Explain the purpose of each of these steps: (a) boiling the blue solution until its volume is halved, (b) cooling in an ice bath, (c) adding acetone without stirring.',
      type: 'short',
      answer: '(a) Boiling completes the oxidation of Cu, drives off the remaining NO₂, and concentrates the Cu²⁺ solution so the product can crystallize. (b) The solubility of CuSO₄·5H₂O is lower when cold, so more product crystallizes (higher yield); cooling first also keeps flammable acetone (bp 56 °C) from boiling. (c) Acetone is miscible with water but the product is insoluble in it, so it forces CuSO₄·5H₂O out of solution; leaving it undisturbed grows larger, purer crystals.',
      keyPoints: ['Boiling removes NO₂ and dissolves all Cu', 'Boiling concentrates the solution', 'Cold → lower solubility → higher yield; also safety before acetone', 'Acetone = solvent the product is insoluble in', 'No stirring → larger, purer crystals'],
      difficulty: 'M',
      explanation: 'Every step either completes the reaction, maximizes recovered product, or protects you.'
    },
    {
      q: 'Give three sources of error in the copper synthesis and state whether each makes the percent yield too high or too low.',
      type: 'short',
      answer: 'Too high: crystals not completely dry (residual water/acetone/acid adds mass); impurities such as Cu(NO₃)₂ or H₂SO₄ trapped in the crystals. Too low: washing or transferring with water dissolves product; incomplete crystallization (not cooled long enough) leaves product in the filtrate; product lost on the beaker, filter paper or by splattering; copper not completely dissolved; heating in the oven removes the water of hydration.',
      keyPoints: ['At least three distinct errors', 'Each linked to a direction (high or low)', 'Explains why (extra mass vs. lost product)'],
      difficulty: 'E',
      explanation: 'Any error that adds non-product mass raises % yield; any that loses product lowers it.'
    },
    {
      q: 'ESSAY: Starting with a ball of copper turnings, describe how this lab converts Cu metal into CuSO₄·5H₂O crystals. Include the redox chemistry and why it is spontaneous, the safety precautions, the role of H₂SO₄ and acetone, how you determined the limiting reagent and percent yield, and how you would improve the yield.',
      type: 'essay',
      answer: 'Copper is weighed by difference and oxidized in the fume hood by 8 M HNO₃, added in small portions: Cu + 4H⁺ + 2NO₃⁻ → Cu²⁺ + 2NO₂ + 2H₂O. HCl could not do this because H⁺ cannot oxidize copper (Cu is below H₂; ΔG° > 0), but nitrate is a strong oxidizing agent, and using ΔG°f values the overall ΔG° ≈ −89 kJ, so the reaction is spontaneous. The hood and gloves protect against toxic red-brown NO₂ and corrosive acids. The blue solution is boiled to remove NO₂, finish dissolving the Cu and concentrate it, then cooled; 8 M H₂SO₄ is added slowly to supply sulfate. After cooling, acetone — in which the hydrate is insoluble — is added without stirring, and an ice bath completes crystallization. The crystals are collected by vacuum filtration, washed with acetone (not water, which would dissolve them) and air-dried (not oven-dried, which would remove the waters of hydration). Moles of Cu (mass ÷ 63.55) and moles of HNO₃ (M × V ÷ 4) are compared; Cu gives fewer moles of product, so it is limiting. Theoretical yield = mol Cu × 249.69 g/mol, and % yield = actual ÷ theoretical × 100. To improve yield: cool longer/colder, use enough acetone, transfer only with acetone, make sure all Cu dissolves, and dry crystals completely (but not in the oven) before weighing.',
      keyPoints: ['Correct net ionic equation with NO₂ and the oxidizing role of nitrate', 'ΔG° negative / why HCl fails', 'Safety: hood (NO₂), gloves, cooling before flammable acetone', 'H₂SO₄ supplies sulfate; acetone lowers solubility; ice bath; acetone washes; air dry', 'Limiting reagent (Cu) and % yield method with pentahydrate molar mass', 'At least one sensible improvement'],
      difficulty: 'H',
      explanation: 'A strong essay ties each procedural choice to the underlying chemistry, then shows the calculation logic.'
    }
  ]
};
