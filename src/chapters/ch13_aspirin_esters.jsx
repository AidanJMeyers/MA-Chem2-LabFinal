import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip } from '../components/Visual.jsx';
import { VacuumFiltration } from '../components/Diagrams.jsx';

// Pure vs impure (damp) melting point ranges on a temperature axis.
function MeltingRange({ maxWidth = 500 }) {
  const X = (t) => 30 + ((t - 110) / 40) * 440;
  return (
    <svg viewBox="0 0 500 170" width="100%" style={{ maxWidth }} role="img" aria-label="Melting point range of pure vs impure aspirin">
      <line x1="30" y1="140" x2="470" y2="140" stroke="#334155" strokeWidth="1.5" />
      {[110, 115, 120, 125, 130, 135, 140, 145, 150].map((t) => (
        <g key={t}>
          <line x1={X(t)} x2={X(t)} y1="136" y2="144" stroke="#334155" />
          <text x={X(t)} y="158" fontSize="10" textAnchor="middle" fill="#334155">{t}</text>
        </g>
      ))}
      <text x="470" y="128" fontSize="10" textAnchor="end" fill="#334155">°C</text>
      <rect x={X(134)} y="40" width={X(136) - X(134)} height="22" fill="#059669" rx="3" />
      <text x={X(136) + 6} y="56" fontSize="11" fill="#059669" fontWeight="700">pure aspirin: sharp, ~135–136 °C (narrow ≤ 2 °C)</text>
      <rect x={X(118)} y="86" width={X(129) - X(118)} height="22" fill="#e11d48" rx="3" />
      <text x={X(118)} y="80" fontSize="11" fill="#e11d48" fontWeight="700">damp / impure: LOWER and BROADER (e.g. 118–129 °C)</text>
    </svg>
  );
}

export default {
  id: 13,
  label: 'Exp 13',
  longLabel: 'Experiment 13',
  pages: '90–94',
  title: 'Aspirin and Other Esters',
  subtitle: 'Synthesise acetylsalicylic acid, calculate yield, check purity by melting point, and make four fragrant esters',
  objective:
    'To synthesise aspirin (acetylsalicylic acid) by acid-catalysed esterification of salicylic acid with acetic anhydride, determine its theoretical and percent yield (salicylic acid is limiting) and judge purity from the melting point; and to prepare four simple esters from carboxylic acids and alcohols, identifying them by odour.',
  blocks: [
    {
      id: 'esters-background',
      title: 'Esters & the Story of Aspirin',
      subtitle: 'Carboxylic acid + alcohol → ester + water',
      images: [
        { src: 'ch13_esters/13a_aspirin_ester_reactions_p90.png', alt: 'Lab manual p.90 — aspirin synthesis from salicylic acid and acetic anhydride giving acetylsalicylic acid and acetic acid, plus the general esterification equation carboxylic acid + alcohol → ester + water', caption: 'Manual p.90: aspirin synthesis and general esterification' }
      ],
      content: (
        <>
          <p>
            Willow-bark extract has relieved pain and fever since at least 1763; its active ingredient is <strong>salicylic acid</strong>, which
            works (analgesic, antipyretic, anti-inflammatory) but irritates the mouth and stomach. Converting its phenolic –OH into an
            <strong> ester</strong> gives <strong>acetylsalicylic acid — aspirin</strong>, with the same benefits and less irritation.
          </p>
          <p>
            An <strong>ester</strong> (R–CO–O–R′) forms when the –OH of a carboxylic acid and the –OH of an alcohol (or phenol, Ar–OH) combine,
            releasing water. This <strong>Fischer esterification</strong> needs heat and a strong-acid catalyst (concentrated H₂SO₄), and it is an
            <strong> equilibrium</strong> — that’s why the manual draws ⇌ arrows.
          </p>
          <Eq label="general">R–COOH + H–O–R′ ⇌(H₂SO₄, heat) R–COO–R′ + H₂O</Eq>
          <Eq label="aspirin">C₇H₆O₃ (salicylic acid) + C₄H₆O₃ (acetic anhydride) → C₉H₈O₄ (aspirin) + CH₃COOH</Eq>
          <Callout kind="info" title="Why acetic ANHYDRIDE instead of acetic acid?">
            With acetic acid the by-product is water, which drives the reverse reaction (hydrolysis) — the reaction stops at equilibrium and
            salicylic acid is left over. Acetic anhydride is far more reactive and produces acetic acid instead of water, so the reaction goes
            essentially to completion. Using it in excess pushes the reaction even further (Le Chatelier).
          </Callout>
          <Callout kind="warn" title="Manual wording to watch (p.90)">
            The manual calls acetic anhydride “the carboxylic acid acetic anhydride.” It is an <strong>acid anhydride</strong> — two acetic acid
            molecules joined with loss of water — a <em>derivative</em> of a carboxylic acid, not a carboxylic acid itself.
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Aspirin is an <strong>ester</strong> (it also still contains a carboxylic acid group — that’s the “acid” in acetylsalicylic acid).</li>
            <li>H₂SO₄ is a <strong>catalyst</strong>: speeds up the reaction, not consumed, not in the balanced equation.</li>
            <li>Most esters smell pleasant and are used as natural and artificial flavourings.</li>
          </ul>
        </>
      )
    },
    {
      id: 'aspirin-procedure',
      title: 'Part I — Synthesis of Aspirin: Steps & Reasons',
      subtitle: 'Heat → cool → crystallise → vacuum filter → dry ≤ 50 °C',
      images: [],
      content: (
        <>
          <p>
            The procedure is short, but nearly every step is a quiz question in disguise. Know <em>why</em> each step is done, not just the order.
          </p>
          <Table
            headers={['Step', 'What you do', 'Why']}
            rows={[
              ['1–2', 'Weigh 2.00 g salicylic acid on waxed weighing paper into a 125-mL Erlenmeyer flask', 'Salicylic acid is the limiting reagent — its mass sets the theoretical yield'],
              ['3', 'Pipette 5.00 mL acetic anhydride (in the hood)', 'Reactant in excess; it is corrosive and a strong irritant/lachrymator'],
              ['4', 'Add 5 drops concentrated H₂SO₄; wash hands; swirl to dissolve', 'Acid catalyst; conc. H₂SO₄ causes severe burns'],
              ['5–6', 'Heat on a boiling-water (steam) bath ≥ 10 min with swirling', 'Provides activation energy; gentle, controlled heat (≤ 100 °C) with no open flame'],
              ['7', 'Cool to room temperature; if no crystals, scratch the flask with a glass rod and/or ice bath', 'Scratching makes tiny glass fragments/rough sites = nucleation sites; cooling lowers solubility'],
              ['8', 'Let crystals form 5 min, add 50 mL distilled water, ice bath 5 min', 'Water destroys excess acetic anhydride (→ acetic acid) and lowers aspirin’s solubility so more crystallises'],
              ['9–11', 'Vacuum filter (pre-weigh filter paper + Petri dish); transfer with rubber policeman and a little ice-cold water; pull air 5 min', 'Separates crystals; ice-cold water minimises redissolving product'],
              ['12–13', 'Dry in an oven at 50 °C (no hotter), then weigh', 'Above ~50 °C aspirin decomposes/hydrolyses → low yield, impure product'],
              ['14–15', 'Melting point in a capillary tube; record start and end of melting', 'Melting-point range checks identity and purity']
            ]}
          />
          <Figure caption="Vacuum filtration with a Büchner funnel. Weigh the filter paper (and dish) BEFORE filtering.">
            <VacuumFiltration />
          </Figure>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Crystals forming without help = spontaneous crystallisation; if not, scratching + cooling “induces” it (report question).</li>
            <li>Waste: aspirin filtrate is acidic (acetic and sulfuric acids) — dispose in the labelled waste container.</li>
          </ul>
        </>
      )
    },
    {
      id: 'yield',
      title: 'Theoretical Yield, Limiting Reagent & Percent Yield',
      subtitle: 'The report’s required calculations',
      images: [],
      content: (
        <>
          <p>
            Salicylic acid and acetic anhydride react 1 : 1. Compare moles of each to confirm the limiting reagent, then convert moles of the
            limiting reagent straight to grams of aspirin.
          </p>
          <Table
            headers={['Compound', 'Formula', 'Molar mass (g/mol)']}
            rows={[
              ['Salicylic acid', 'C₇H₆O₃', '138.12'],
              ['Acetic anhydride', 'C₄H₆O₃ (density 1.08 g/mL)', '102.09'],
              ['Aspirin (acetylsalicylic acid)', 'C₉H₈O₄', '180.16']
            ]}
          />
          <Worked
            title="Limiting reagent"
            given="2.00 g salicylic acid; 5.00 mL acetic anhydride (1.08 g/mL)"
            steps={[
              'mol salicylic acid = 2.00 g ÷ 138.12 g/mol = 0.01448 mol',
              'mass acetic anhydride = 5.00 mL × 1.08 g/mL = 5.40 g',
              'mol acetic anhydride = 5.40 g ÷ 102.09 g/mol = 0.0529 mol',
              '1 : 1 ratio → 0.01448 mol < 0.0529 mol, so salicylic acid runs out first'
            ]}
            answer="Salicylic acid is limiting; acetic anhydride is in ~3.7-fold excess"
          />
          <Worked
            title="Theoretical yield"
            steps={[
              'mol aspirin (max) = mol salicylic acid = 0.01448 mol',
              'mass = 0.01448 mol × 180.16 g/mol',
              'Shortcut: 2.00 g × (180.16 / 138.12) = 2.609 g'
            ]}
            answer="Theoretical yield = 2.61 g aspirin"
          />
          <Worked
            title="Percent yield (example data)"
            given="Petri dish + filter paper + aspirin = 45.37 g; Petri dish + filter paper = 43.22 g"
            steps={[
              'Actual mass = 45.37 − 43.22 = 2.15 g',
              '% yield = actual ÷ theoretical × 100 % = 2.15 ÷ 2.609 × 100 %'
            ]}
            answer="% yield = 82.4 %"
          />
          <h4 className="font-semibold text-slate-900">Sources of error (report question)</h4>
          <Table
            headers={['Yield LESS than 100 %', 'Yield MORE than 100 %']}
            rows={[
              ['Incomplete reaction (too little heating time)', 'Crystals still wet (water / acetic acid adds mass)'],
              ['Product left in the flask or on the rod during transfer', 'Unreacted salicylic acid co-precipitated with product'],
              ['Some aspirin stays dissolved in the filtrate (not cold enough, too much wash water)', 'Filter paper / Petri dish mass recorded wrong'],
              ['Decomposition in an oven above 50 °C; hydrolysis back to salicylic acid', 'Other impurities (H₂SO₄ residue) trapped in crystals']
            ]}
          />
        </>
      )
    },
    {
      id: 'melting-point',
      title: 'Melting Point & Purity',
      subtitle: 'Impurities (including water) lower and broaden the range',
      images: [],
      content: (
        <>
          <p>
            A pure crystalline solid melts sharply over a narrow range (≈ 1–2 °C). Impurities — including water from damp crystals or leftover
            salicylic acid — disrupt the crystal lattice, so melting starts at a <strong>lower</strong> temperature and occurs over a
            <strong> broader</strong> range (<em>melting-point depression</em>). That is the expected answer to the report question “If your
            crystals are damp, what effect will this have on the melting point range? Higher or lower than 140 °C?” — <strong>lower and broader</strong>.
          </p>
          <Figure caption="Read the start (first liquid) and end (all liquid) of melting and report it as a range.">
            <MeltingRange />
          </Figure>
          <Callout kind="warn" title="Manual inconsistency (p.91, step 15)">
            The manual gives aspirin’s melting point as 140 °C but then says “Your melting point will be a range (56 °C to 60 °C).” That range
            can’t be right for aspirin. Literature mp ≈ 135–136 °C (often quoted up to ~140 °C because aspirin decomposes as it melts). Read it
            as “expect a range a few degrees wide, below ~140 °C.”
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Pack only 1–2 cm of dry sample; tap it down in the closed-end capillary.</li>
            <li>Heat on a low setting (20–30) — too fast overshoots by 20–30 °C and gives a falsely high reading.</li>
            <li>Beyond the manual: a FeCl₃ test turns purple if a phenol (unreacted salicylic acid) is present; pure aspirin gives no purple colour.</li>
          </ul>
        </>
      )
    },
    {
      id: 'four-esters',
      title: 'Part II — Four Esters by Odour',
      subtitle: 'Mint, rum, banana, nail-polish remover',
      images: [
        { src: 'ch13_esters/13b_four_esters_p92.png', alt: 'Lab manual p.92 — procedure for test tubes A–D: alcohol, carboxylic acid and sulfuric acid; heat in an 80–85 °C water bath, waft to identify mint, rum, banana and nail polish remover odours', caption: 'Manual p.92: test tubes A–D' }
      ],
      content: (
        <>
          <p>
            Each tube combines a carboxylic acid with an alcohol plus concentrated H₂SO₄ catalyst, warmed in an 80–85 °C water bath for 10
            minutes. Name the ester by taking the alcohol part as the first word (alkyl) and the acid part with an “-ate” ending.
          </p>
          <Table
            headers={['Tube', 'Acid', 'Alcohol', 'Ester formed', 'Odour']}
            rows={[
              ['A', 'Acetic (ethanoic) acid', 'Ethanol', 'Ethyl acetate (ethyl ethanoate)', 'Nail-polish remover'],
              ['B', 'Salicylic acid', 'Methanol', 'Methyl salicylate (oil of wintergreen)', 'Mint / wintergreen'],
              ['C', 'Acetic acid', '1-Pentanol', 'Pentyl (amyl) acetate', 'Banana'],
              ['D', 'Benzoic acid', 'Ethanol', 'Ethyl benzoate', 'Rum / sweet-fruity (by elimination from the manual’s list)']
            ]}
          />
          <Eq label="tube A">CH₃COOH + CH₃CH₂OH ⇌(H₂SO₄) CH₃COOCH₂CH₃ + H₂O</Eq>
          <Callout kind="danger" title="Safety in Part II">
            <ul className="list-disc ml-5 space-y-1">
              <li><strong>Cork loosely</strong> — never heat a sealed container (safety rule 13: it will explode).</li>
              <li><strong>Waft</strong> the vapour toward your nose with your hand; never sniff directly (safety rule 11).</li>
              <li>Concentrated H₂SO₄ and glacial acetic acid are corrosive; methanol is toxic; ethanol is denatured (poisonous).</li>
              <li>Turn the hot plate off when adding tubes; hold the bath near 80 °C by switching it on and off.</li>
            </ul>
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Odour is the evidence that a new compound (the ester) formed — the starting acids smell sharp/vinegary or are odourless.</li>
            <li>Products that use these smells: nail-polish remover (A), wintergreen gum/muscle rub (B), banana flavouring (C), rum flavouring (D).</li>
          </ul>
        </>
      )
    },
    {
      id: 'scale-up',
      title: 'Thinking Like a Pharmaceutical Chemist',
      subtitle: 'The report objective: yield vs purity',
      images: [],
      content: (
        <>
          <p>
            The report asks how a large-scale operation could optimise the amount of product, and whether those changes make purity better or
            worse. The key idea is a <strong>trade-off</strong>: steps that squeeze out more crystals often drag impurities along, while
            purification steps (recrystallisation) cost some product.
          </p>
          <Table
            headers={['Change', 'Effect on yield', 'Effect on purity']}
            rows={[
              ['Larger excess of acetic anhydride, longer heating', '↑ (drives reaction to completion)', '↑ less unreacted salicylic acid (if excess is removed)'],
              ['Longer / colder ice-bath crystallisation', '↑ more product comes out of solution', 'may ↓ — impurities can co-crystallise'],
              ['Wash with minimum ice-cold water', '↑ less product redissolved', '≈ removes surface acid'],
              ['Recrystallise the crude product', '↓ some loss', '↑↑ much purer, sharper mp'],
              ['Dry thoroughly at ≤ 50 °C', '↔ true mass (no water)', '↑ no water, no decomposition']
            ]}
          />
          <ExamTip>
            Expect a theoretical/percent-yield calculation from a given mass of salicylic acid, identification of the limiting reagent, “purpose
            of H₂SO₄” (catalyst), “what type of compound is aspirin” (ester), why acetic anhydride beats acetic acid, the effect of damp crystals on
            melting point (lower, broader), why scratch the flask, why dry ≤ 50 °C, and matching esters to odours (A nail polish, B mint, C banana, D rum).
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Ester', def: 'Compound R–COO–R′ formed from a carboxylic acid and an alcohol (or phenol); often fragrant.', tag: 'core', tagColor: 'violet' },
      { term: 'Esterification', def: 'Acid-catalysed condensation of an acid and an alcohol producing an ester and water; reversible.' },
      { term: 'Salicylic acid', def: 'C₇H₆O₃ (138.12 g/mol); phenol + carboxylic acid; limiting reagent; irritates the stomach.' },
      { term: 'Acetic anhydride', def: 'C₄H₆O₃ (102.09 g/mol, 1.08 g/mL); acid anhydride; acetylating agent used in excess.' },
      { term: 'Acetylsalicylic acid (aspirin)', def: 'C₉H₈O₄ (180.16 g/mol); ester of salicylic acid; analgesic, antipyretic, anti-inflammatory.' },
      { term: 'Catalyst (H₂SO₄)', def: 'Speeds the reaction without being consumed; written over the arrow.' },
      { term: 'Limiting reagent', def: 'Reactant that runs out first and determines the theoretical yield.' },
      { term: 'Theoretical yield', def: 'Maximum product possible from the limiting reagent (2.61 g aspirin from 2.00 g salicylic acid).' },
      { term: 'Percent yield', def: 'Actual ÷ theoretical × 100 %.' },
      { term: 'Melting-point depression', def: 'Impurities make a solid melt lower and over a broader range.' },
      { term: 'Nucleation', def: 'Start of crystal growth; scratching glass provides nucleation sites.' },
      { term: 'Vacuum filtration', def: 'Büchner funnel + filter flask + suction to separate crystals from liquid quickly.' },
      { term: 'Wafting', def: 'Safely sampling an odour by fanning vapour toward your nose.' }
    ],
    laws: [
      { name: 'General esterification', desc: 'R–COOH + R′–OH ⇌(H⁺, heat) R–COO–R′ + H₂O' },
      { name: 'Aspirin synthesis', desc: 'C₇H₆O₃ + C₄H₆O₃ → C₉H₈O₄ + CH₃COOH (1 : 1)' },
      { name: 'Theoretical yield', desc: 'g aspirin = g salicylic acid × (180.16 / 138.12)' },
      { name: 'Percent yield', desc: '% = (actual mass / theoretical mass) × 100 %' },
      { name: 'Purity rule', desc: 'Pure = sharp, narrow mp near literature; impure/damp = lower, broader mp' }
    ],
    methods: [
      { name: 'Ester odours: A-B-C-D', expand: 'Nail · Mint · Banana · Rum', desc: 'A ethyl acetate = nail polish remover; B methyl salicylate = mint; C pentyl acetate = banana; D ethyl benzoate = rum.' },
      { name: 'Naming an ester', desc: 'Alcohol part first as “alkyl” + acid part with “-ate”: ethanol + acetic acid → ethyl acetate.' },
      { name: 'Yield calculation chain', desc: 'g SA → mol SA (÷138.12) → mol aspirin (1 : 1) → g aspirin (×180.16) → % yield.' },
      { name: 'Inducing crystals', desc: 'Scratch the inside of the flask with a glass rod and cool in an ice bath.' },
      { name: '>100 % or <100 %?', desc: '>100 %: wet or impure product. <100 %: incomplete reaction, transfer losses, product dissolved in filtrate, decomposition.' }
    ],
    diagrams: [
      { title: 'Melting point and purity', visual: <MeltingRange maxWidth={380} />, caption: 'Damp/impure crystals melt lower and over a wider range.' },
      { title: 'Vacuum filtration', visual: <VacuumFiltration maxWidth={300} />, caption: 'Pre-weigh filter paper; use ice-cold water to transfer.' }
    ]
  },
  questions: [
    {
      q: 'What is the purpose of the concentrated sulfuric acid in the aspirin synthesis?',
      type: 'mcq',
      choices: ['It is the limiting reagent', 'It acts as a catalyst', 'It neutralises excess acetic anhydride', 'It dries the crystals'],
      correct: 1,
      difficulty: 'E',
      explanation: 'H₂SO₄ is an acid catalyst — it speeds esterification and is not consumed, so it is written above the arrow, not in the equation.'
    },
    {
      q: 'Aspirin is best classified as which type of organic compound (the type formed in this reaction)?',
      type: 'mcq',
      choices: ['Amide', 'Alcohol', 'Ketone', 'Ester'],
      correct: 3,
      difficulty: 'E',
      explanation: 'The phenolic –OH of salicylic acid is acetylated, forming an ester (aspirin also retains a –COOH group).'
    },
    {
      q: 'Why is acetic anhydride used instead of acetic acid to make aspirin?',
      type: 'mcq',
      choices: [
        'Acetic acid is too expensive',
        'Acetic anhydride is more reactive and gives acetic acid (not water) as by-product, so the reaction goes nearly to completion',
        'Acetic anhydride is the catalyst',
        'Acetic acid would produce methyl salicylate instead'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'With acetic acid, the water produced drives the reverse (hydrolysis) reaction, leaving unreacted salicylic acid at equilibrium.'
    },
    {
      q: 'Crystals do not form when the reaction flask cools. What should you do first?',
      type: 'mcq',
      choices: [
        'Heat the flask on the hot plate until it boils',
        'Add more concentrated sulfuric acid',
        'Scratch the inside bottom of the flask with a glass stirring rod and cool it in an ice bath',
        'Pour the mixture down the sink and start over'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Scratching creates nucleation sites; cooling lowers solubility. Both induce crystallisation.'
    },
    {
      q: 'Why must the aspirin be dried in an oven no hotter than 50 °C?',
      type: 'mcq',
      choices: [
        'Higher temperatures make aspirin decompose/degrade, lowering yield and purity',
        'The filter paper ignites above 50 °C',
        'Aspirin melts at 50 °C',
        'Above 50 °C the sulfuric acid evaporates onto the crystals'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'The manual warns that above 50 °C the aspirin will degrade (it hydrolyses/decomposes). Its melting point is ~135–140 °C, so melting is not the issue.'
    },
    {
      q: 'Your aspirin crystals were still slightly damp when you measured the melting point. Compared with pure aspirin, the observed melting range will be:',
      type: 'mcq',
      choices: [
        'Higher and narrower',
        'Lower and broader',
        'Exactly the same, since water evaporates first',
        'Higher and broader'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Water (or any impurity) disrupts the crystal lattice → melting-point depression and a wider range, below the literature value.'
    },
    {
      q: 'Test tube C contains 1-pentanol, acetic acid and H₂SO₄. Which ester and odour should form?',
      type: 'mcq',
      choices: ['Ethyl acetate — nail polish remover', 'Methyl salicylate — mint', 'Ethyl benzoate — rum', 'Pentyl acetate — banana'],
      correct: 3,
      difficulty: 'M',
      explanation: 'Alcohol part (pentyl) + acid part (acetate) = pentyl (amyl) acetate, which smells like banana.'
    },
    {
      q: 'What is the safe way to identify the odour of the esters?',
      type: 'mcq',
      choices: [
        'Hold the open test tube directly under your nose and inhale deeply',
        'Waft the vapour toward your nose with your hand',
        'Taste a drop on a glass rod',
        'Seal the tube tightly and heat until the cork pops'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Wafting is the only safe method (safety rule 11). Never taste chemicals, and never heat a sealed container (rule 13).'
    },
    {
      q: 'Why are the test tubes in Part II corked only loosely while heating?',
      type: 'mcq',
      choices: [
        'So vapour pressure can escape — heating a sealed container can make it explode',
        'To let oxygen in to react with the alcohol',
        'So the ester can evaporate completely',
        'Loose corks act as the catalyst'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Heating builds vapour pressure; a tight seal can shatter the tube. Loose corks also limit loss of the volatile ester so you can still smell it.'
    },
    {
      q: 'Calculate the theoretical yield of aspirin (g) from 2.00 g of salicylic acid (138.12 g/mol). Aspirin = 180.16 g/mol; the reaction is 1 : 1.',
      type: 'math',
      correct: 2.609,
      unit: 'g',
      tolerance: 0.02,
      hint: 'g → mol salicylic acid → mol aspirin (1 : 1) → g aspirin.',
      difficulty: 'E',
      explanation: 'mol SA = 2.00 g ÷ 138.12 g/mol = 0.01448 mol\nmol aspirin = 0.01448 mol (1 : 1)\nmass = 0.01448 × 180.16 = 2.609 g ≈ 2.61 g'
    },
    {
      q: 'A student recovers 1.95 g of dry aspirin from 2.00 g salicylic acid. What is the percent yield?',
      type: 'math',
      correct: 74.7,
      unit: '%',
      tolerance: 0.02,
      hint: 'Theoretical yield from 2.00 g SA is 2.609 g.',
      difficulty: 'E',
      explanation: '% yield = actual ÷ theoretical × 100 %\n= 1.95 g ÷ 2.609 g × 100 %\n= 74.7 %'
    },
    {
      q: 'How many moles of acetic anhydride are in 5.00 mL (density 1.08 g/mL, 102.09 g/mol)? (This shows it is in excess.)',
      type: 'math',
      correct: 0.0529,
      unit: 'mol',
      tolerance: 0.03,
      hint: 'Volume × density = mass; mass ÷ molar mass = moles.',
      difficulty: 'M',
      explanation: 'mass = 5.00 mL × 1.08 g/mL = 5.40 g\nmol = 5.40 g ÷ 102.09 g/mol = 0.0529 mol\nCompare with 0.01448 mol salicylic acid → anhydride is ~3.7× in excess; salicylic acid is limiting.'
    },
    {
      q: 'A student uses 2.50 g salicylic acid and obtains 3.40 g of product. Calculate the percent yield and decide what it suggests.',
      type: 'math',
      correct: 104.3,
      unit: '%',
      tolerance: 0.02,
      hint: 'Theoretical = 2.50 × 180.16/138.12. A result over 100 % is a clue about the product.',
      difficulty: 'H',
      explanation: 'mol SA = 2.50 ÷ 138.12 = 0.01810 mol\ntheoretical = 0.01810 × 180.16 = 3.261 g\n% yield = 3.40 ÷ 3.261 × 100 % = 104.3 %\nOver 100 % → product is wet or contains impurities (unreacted salicylic acid, acetic acid).'
    },
    {
      q: 'The ester formed from salicylic acid and methanol (tube B), which smells like mint/wintergreen, is called methyl ________.',
      type: 'fillblank',
      correct: ['salicylate'],
      difficulty: 'E',
      explanation: 'Alcohol part “methyl” + acid part “salicylate” = methyl salicylate (oil of wintergreen).'
    },
    {
      q: 'Explain why 50 mL of distilled water is added and the flask is placed in an ice bath after crystallisation begins, and why only ice-cold water is used to transfer the crystals.',
      type: 'short',
      answer:
        'The water reacts with (hydrolyses) the leftover acetic anhydride, converting it to acetic acid, and aspirin is only slightly soluble in cold water, so adding water and cooling in ice makes more aspirin crystallise out, increasing the yield. Ice-cold water is used for the transfer because aspirin is more soluble in warm water; cold water rinses away soluble acids without redissolving much product.',
      keyPoints: [
        'Water destroys excess acetic anhydride (→ acetic acid)',
        'Aspirin has low solubility in cold water → more crystals',
        'Ice bath lowers solubility further → higher yield',
        'Ice-cold wash minimises product loss'
      ],
      difficulty: 'M',
      explanation: 'Solubility decreases with temperature — the same principle as the crystallisation steps in Exp 1.'
    },
    {
      q: 'Give two reasons the percent yield of aspirin could be less than 100 % and two reasons it could be more than 100 %.',
      type: 'short',
      answer:
        'Less than 100 %: incomplete reaction (too little heating); product lost during transfer or left on the filter/flask; some aspirin remained dissolved in the filtrate; decomposition from drying above 50 °C. More than 100 %: crystals still wet with water or acetic acid; impurities such as unreacted salicylic acid or sulfuric acid trapped in the solid; weighing error (e.g., filter paper mass not subtracted correctly).',
      keyPoints: [
        'Two specific causes of low yield',
        'Two specific causes of high yield (water/impurities)',
        'Explains how each changes the measured mass'
      ],
      difficulty: 'M',
      explanation: 'Mirrors the report question on sources of error.'
    },
    {
      q: 'Identify the ester and its expected odour in each test tube: A (ethanol + acetic acid), B (methanol + salicylic acid), C (pentanol + acetic acid), D (ethanol + benzoic acid).',
      type: 'short',
      answer:
        'A: ethyl acetate — nail-polish remover. B: methyl salicylate — mint (wintergreen). C: pentyl (amyl) acetate — banana. D: ethyl benzoate — rum (sweet/fruity).',
      keyPoints: [
        'Correct ester names (alkyl from alcohol + “-ate” from acid)',
        'A = nail polish remover',
        'B = mint, C = banana',
        'D = rum'
      ],
      difficulty: 'E',
      explanation: 'The manual lists the odours as mint, rum, banana and nail polish remover.'
    },
    {
      q: 'ESSAY: You are scaling up the aspirin synthesis for a pharmaceutical plant. Describe the reaction (including the role of each reagent), how you would maximise yield, how you would check and improve purity, and the trade-offs between yield and purity. Support your answer with your lab’s calculations and observations.',
      type: 'essay',
      answer:
        'Aspirin forms when salicylic acid’s phenolic –OH is acetylated by acetic anhydride, giving acetylsalicylic acid (an ester) and acetic acid; concentrated H₂SO₄ is a catalyst. Salicylic acid is the limiting reagent (2.00 g = 0.01448 mol vs 0.0529 mol anhydride), so the theoretical yield is 2.61 g. Using acetic anhydride (not acetic acid) avoids producing water and the reverse hydrolysis, and an excess of anhydride plus adequate heating drives the reaction to completion. To maximise recovered product: cool thoroughly (ice bath), add water to destroy excess anhydride and reduce aspirin’s solubility, induce crystallisation by scratching/seeding, wash with minimal ice-cold water, and avoid transfer losses. Purity is checked by melting point — pure aspirin melts sharply near 135–140 °C, while damp or impure product melts lower and over a broad range — and could also be checked with a FeCl₃ test for leftover salicylic acid. Recrystallisation and careful drying at ≤ 50 °C (to prevent decomposition) improve purity. The trade-off: steps that force more solid out (longer, colder crystallisation) can trap impurities and raise apparent yield (even above 100 % if wet), while purification steps lower the yield. A plant must balance a high percent yield with a product that meets purity standards.',
      keyPoints: [
        'Correct reaction, reagent roles (limiting SA, excess anhydride, H₂SO₄ catalyst)',
        'Theoretical yield 2.61 g / percent yield concept',
        'Yield-raising steps (excess anhydride, cooling, water, cold wash, scratching)',
        'Purity checks (mp lower/broader if impure) and improvements (recrystallise, dry ≤ 50 °C)',
        'Explicit yield-vs-purity trade-off'
      ],
      difficulty: 'H',
      explanation: 'This is the report’s objective question expanded into an essay.'
    }
  ]
};
