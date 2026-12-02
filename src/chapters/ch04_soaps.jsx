import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ObsTable, ExamTip } from '../components/Visual.jsx';
import { Micelle } from '../components/Diagrams.jsx';

/** Simple schematic: ester bond being cut by hydroxide */
function EsterHydrolysisSketch() {
  return (
    <svg viewBox="0 0 520 150" width="100%" style={{ maxWidth: 520 }} role="img" aria-label="Hydroxide attacking an ester bond">
      <text x="10" y="20" fontSize="12" fontWeight="700" fill="#334155">One ester linkage of the fat, cut by OH⁻</text>
      <text x="20" y="80" fontSize="16" fill="#334155" fontFamily="monospace">R–C(=O)–O–CH₂(glycerol)</text>
      <text x="20" y="120" fontSize="14" fill="#0369a1" fontFamily="monospace">+ OH⁻</text>
      <line x1="300" y1="75" x2="360" y2="75" stroke="#334155" strokeWidth="2" markerEnd="url(#sap)" />
      <text x="370" y="62" fontSize="14" fill="#a16207" fontFamily="monospace">R–COO⁻ Na⁺</text>
      <text x="370" y="80" fontSize="11" fill="#a16207">soap (carboxylate salt)</text>
      <text x="370" y="108" fontSize="14" fill="#059669" fontFamily="monospace">HO–CH₂(glycerol)</text>
      <text x="370" y="126" fontSize="11" fill="#059669">alcohol released</text>
      <line x1="150" y1="58" x2="150" y2="98" stroke="#e11d48" strokeWidth="2" strokeDasharray="4 3" />
      <text x="112" y="50" fontSize="10" fill="#e11d48">bond broken</text>
      <defs>
        <marker id="sap" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155" /></marker>
      </defs>
    </svg>
  );
}

export default {
  id: 4,
  label: 'Exp 4',
  longLabel: 'Experiment 4',
  pages: '31–35',
  title: 'Soaps (Saponification)',
  subtitle: 'Base hydrolysis of fats, amphipathic molecules, emulsions, and why stoichiometry makes soap gentle or harsh.',
  objective:
    'To make soap by saponification — hydrolyzing the ester bonds of a fat with NaOH to give glycerol and sodium salts of fatty acids — and to test the product (solubility, foaming, pH, emulsifying ability, reaction with acid). It shows how choosing the limiting reagent (keeping NaOH limiting and fat in excess) controls how harsh or mild the soap is.',
  blocks: [
    {
      id: 'saponification',
      title: 'The saponification reaction',
      subtitle: 'Triglyceride + 3 NaOH → glycerol + 3 soap molecules',
      images: [
        {
          src: 'ch04_soaps/04a_saponification_reaction_p31.png',
          alt: 'Saponification of a triglyceride with 3 NaOH giving glycerol and 3 sodium salts of fatty acids — lab manual p. 31',
          caption: 'Manual p. 31 — the overall saponification equation.'
        }
      ],
      content: (
        <>
          <p>
            Fats and oils are <strong>triglycerides</strong>: one molecule of glycerol (a three-carbon alcohol with three –OH groups)
            joined by <strong>ester bonds</strong> to three long fatty-acid chains (the "R" groups). <strong>Saponification</strong> is the
            hydrolysis of those ester bonds by a strong base. Each hydroxide ion attacks the C=O carbon of one ester, the bond to the
            glycerol oxygen breaks, and you get one carboxylate ion (R–COO⁻) and the –OH back on glycerol. Because each triglyceride
            has three esters, it takes <strong>three NaOH per fat molecule</strong>.
          </p>
          <Eq label="overall">triglyceride + 3 NaOH → glycerol + 3 R–COO⁻Na⁺ (soap)</Eq>
          <Figure caption="What happens at each of the three ester linkages.">
            <EsterHydrolysisSketch />
          </Figure>
          <p>
            The product "soap" is the <strong>sodium salt of a fatty acid</strong> (e.g., sodium stearate, sodium oleate, sodium laurate).
            It is not a single compound — a natural fat contains a mixture of fatty acids, so the soap is a mixture of carboxylate salts.
            Historically, the base came from wood ashes (potash/lye); today it is NaOH ("lye"). Base-promoted hydrolysis is essentially
            irreversible because the carboxylate ion that forms cannot be re-attacked by the alcohol.
          </p>
          <Table
            headers={['Species', 'Role / description']}
            rows={[
              ['Triglyceride (fat / oil)', 'Tri-ester of glycerol and three fatty acids; nonpolar; insoluble in water'],
              ['NaOH (lye)', 'Strong base; supplies OH⁻ that cleaves the ester bonds; caustic'],
              ['Glycerol (glycerin)', 'C₃H₅(OH)₃ — the alcohol released; stays in homemade soap as a moisturizer'],
              ['R–COO⁻Na⁺ (soap)', 'Amphipathic salt: polar ionic head + long nonpolar hydrocarbon tail']
            ]}
          />
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li><strong>Saponification = base hydrolysis of an ester.</strong> "Sapo" is Latin for soap.</li>
            <li>Stoichiometry is 1 fat : 3 NaOH : 1 glycerol : 3 soap.</li>
            <li>The same reaction type (esters) returns in Exp 13 — there you <em>make</em> esters instead of breaking them.</li>
          </ul>
        </>
      )
    },
    {
      id: 'recipe',
      title: 'Choosing a fat & the limiting reagent',
      subtitle: 'Why excess fat (not excess lye) makes a pleasant soap',
      images: [
        {
          src: 'ch04_soaps/04b_fat_naoh_table_p32.png',
          alt: 'Table of fat types (lard, tallow, coconut oil, vegetable oil) with grams of fat, grams of NaOH and temperatures — lab manual p. 32',
          caption: 'Manual p. 32 — choose one fat; each has its own NaOH mass and mixing temperatures.'
        }
      ],
      content: (
        <>
          <p>
            Each group picks one fat from the table. The masses are chosen so that NaOH is (approximately) the <strong>limiting
            reagent</strong> and fat is slightly in <strong>excess</strong>. Homemade soap earned a reputation for being harsh because
            old recipes often left <strong>unreacted NaOH</strong> in the bar — and NaOH is caustic to skin. If instead a little fat is left
            over ("superfatting"), the leftover oil is harmless and even conditions the skin. The manual says it directly: careful attention
            to stoichiometry makes soap "much more pleasant to use."
          </p>
          <Table
            headers={['Fat', 'Fat (g)', 'NaOH (g)', 'Fat temp (°C)', 'NaOH soln temp (°C)', 'Main fatty acids (typical)']}
            rows={[
              ['Lard (pork fat)', '55', '7.5', '29', '24', 'oleic, palmitic, stearic, linoleic'],
              ['Tallow (beef fat)', '55', '7.5', '54', '35', 'oleic, palmitic, stearic'],
              ['Coconut oil', '50', '8', '35', '35', 'lauric (~45–50%), myristic, palmitic'],
              ['Vegetable oil / shortening', '60', '7.5', '35', '35', 'linoleic, oleic, palmitic']
            ]}
          />
          <Worked
            title="Worked example — is NaOH or fat limiting?"
            given="55.0 g lard modeled as pure triolein (glyceryl trioleate, C₅₇H₁₀₄O₆, M = 885.4 g/mol) and 7.5 g NaOH (M = 40.00 g/mol)."
            steps={[
              'mol fat = 55.0 g ÷ 885.4 g/mol = 0.0621 mol triglyceride',
              'NaOH needed = 3 × 0.0621 = 0.1864 mol → × 40.00 g/mol = 7.45 g NaOH',
              'NaOH available = 7.5 g ÷ 40.00 g/mol = 0.1875 mol',
              'The two are almost exactly stoichiometric (7.45 g needed vs 7.5 g used). Real lard is NOT pure triglyceride (it contains water, free fatty acids, other lipids) and fatty acids differ in chain length, so in practice the recipe sits near the balance point and you must test for leftover base.',
              'Coconut oil check: modeled as trilaurin (M ≈ 639.0 g/mol): 50.0 g ÷ 639.0 = 0.0782 mol × 3 = 0.235 mol NaOH = 9.39 g needed, but only 8 g used → NaOH is clearly limiting, fat in excess (≈15% superfat).'
            ]}
            answer="Goal: NaOH limiting, fat in excess → no caustic residue"
          />
          <Callout kind="info" title="Why the fat's molar mass matters">
            Short-chain fats (coconut oil, rich in C₁₂ lauric acid) have a smaller molar mass, so each gram contains <em>more</em> moles of
            ester bonds and needs <em>more</em> NaOH per gram. That is why the coconut-oil recipe uses the most NaOH (8 g) for the least
            fat (50 g).
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Excess <strong>NaOH</strong> → harsh, caustic, strongly pink with phenolphthalein.</li>
            <li>Excess <strong>fat</strong> → mild, slightly oily soap; safe.</li>
            <li>This is the "chemistry and limiting reagents" the report's Objective asks about.</li>
          </ul>
        </>
      )
    },
    {
      id: 'procedure',
      title: 'Procedure — and why each step is done',
      subtitle: 'Dissolve lye, melt fat, match temperatures, pour slowly, stir to "honey"',
      images: [],
      content: (
        <>
          <p>
            The procedure was adapted from the instructions on a hardware-store can of lye. Most steps exist to control two things:
            <strong> safety</strong> (NaOH is caustic and its dissolution is exothermic) and <strong>getting the two immiscible phases to react</strong>
            (melted fat and aqueous NaOH do not mix, so the reaction happens only at their interface until soap forms and acts as an emulsifier).
          </p>
          <Table
            headers={['#', 'Step', 'Why']}
            rows={[
              ['1', 'Weigh 7–8 g NaOH pellets into a 150-mL beaker', 'Exact mass sets the stoichiometry (NaOH should be limiting). Pellets absorb water from air (hygroscopic) — weigh quickly.'],
              ['2', 'Add 25 mL distilled water, stir to dissolve — it gets warm', 'Dissolving NaOH is strongly exothermic. Always add solid NaOH to water. Distilled water avoids Ca²⁺/Mg²⁺ (hard-water ions make insoluble scum).'],
              ['3', 'Weigh 50–60 g fat into a 250-mL beaker, melt gently; adjust both temperatures to the table', 'Fat must be liquid to react; the temperature match is "important!" — too cold and the fat solidifies/reaction is slow, too hot and the mixture can separate or seize.'],
              ['4', 'Pour NaOH solution into fat in a thin stream with slow, even stirring; stir 20–30 min until it is as thick as honey', 'Slow addition keeps the two phases from separating; stirring maximizes contact (surface area). Thickening ("trace") shows soap has formed and is emulsifying the rest.'],
              ['5', 'Optionally add 1–2 drops fragrance / a pinch of botanicals', 'Added at trace so they disperse but are not destroyed by hot concentrated base.'],
              ['6', 'Save a small sample; pour the rest into a labeled mold, cover, let stand 24 h', 'Covering retains heat so saponification continues to completion.'],
              ['7–9', 'Test the sample: water solubility/foam + phenolphthalein; mineral-oil emulsion test; dilute HCl test', 'Characterizes the product (see the "Testing your soap" block).'],
              ['10', 'Cure ≥ 2 weeks (ideally 4) in dry air before use', 'Saponification finishes, leftover NaOH is consumed (and reacts with CO₂ in air), water evaporates → milder, harder bar.']
            ]}
          />
          <Callout kind="danger" title="Safety & waste">
            NaOH (lye) is caustic — goggles, apron, gloves; it causes chemical burns and is especially dangerous to eyes. Fresh soap still
            contains unreacted base: do not use it on your face or sensitive skin, and never before curing. <strong>Mineral oil</strong> is only a
            comparison standard — it is a hydrocarbon, not an ester, so it <strong>cannot</strong> be saponified; never use it to make soap.
            Wash hands before leaving; dispose of excess reagents in labeled containers, not down the drain unless instructed.
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Two immiscible liquids react slowly at first; as soap forms it emulsifies the mixture and the rate increases (autocatalytic-like behavior).</li>
            <li>"Too rapid pouring causes separation" is a favourite quiz item.</li>
          </ul>
        </>
      )
    },
    {
      id: 'how-soap-works',
      title: 'How soap works: amphipathic molecules, micelles & emulsions',
      subtitle: 'Polar head in the water, nonpolar tail in the grease',
      images: [],
      content: (
        <>
          <Figure caption="A soap molecule and a micelle surrounding an oil droplet.">
            <Micelle />
          </Figure>
          <p>
            A soap anion is <strong>amphipathic</strong> (amphiphilic): its –COO⁻Na⁺ head is ionic and <strong>hydrophilic</strong>, while its
            long hydrocarbon tail is nonpolar and <strong>hydrophobic</strong>. In water, soap molecules cluster around a grease droplet with their
            tails dissolved in the grease ("like dissolves like") and their charged heads pointing out into the water. This structure is a
            <strong> micelle</strong>. Because the outside of every micelle is negatively charged, the micelles repel each other and stay
            suspended — the grease is carried away by rinse water. Soap also <strong>lowers the surface tension</strong> of water, letting it
            wet surfaces and form foam.
          </p>
          <p>
            An <strong>emulsion</strong> is a mixture of two normally immiscible liquids in which one is dispersed as tiny droplets in the other
            (whole milk, salad dressing, mayonnaise). Soap is an <strong>emulsifier</strong>. The manual compares this to <strong>bile salts</strong> in
            the small intestine, which emulsify dietary fat; agitation breaks big fat globules into small ones, increasing surface area for
            digestive enzymes (or for your dishwater).
          </p>
          <Table
            headers={['Term', 'Meaning in this lab']}
            rows={[
              ['Hydrophilic', 'Water-loving; the ionic carboxylate head'],
              ['Hydrophobic / lipophilic', 'Water-fearing / fat-loving; the hydrocarbon tail'],
              ['Micelle', 'Sphere of soap molecules, tails inward around oil, heads outward in water'],
              ['Emulsion', 'Stable dispersion of one immiscible liquid in another'],
              ['Surfactant', 'Surface-active agent; lowers surface tension (soap, detergent, bile salts)']
            ]}
          />
        </>
      )
    },
    {
      id: 'tests',
      title: 'Testing your soap',
      subtitle: 'Solubility/foam, phenolphthalein, emulsion, and HCl tests',
      images: [],
      content: (
        <>
          <p>
            The report sheet asks for observations right after synthesis and again after one week of curing. Each test probes a different
            property, and together they tell you about the <strong>purity</strong> of your soap — especially whether there is excess NaOH or
            unreacted fat.
          </p>
          <ObsTable
            rows={[
              ['Shake a bit of soap with a few mL distilled water', 'Dissolves / disperses; forms lasting suds (foam)', 'Soap is an ionic salt with a polar head → water-soluble surfactant. Poor solubility or an oily layer → unreacted fat.'],
              ['Add 1 drop phenolphthalein', 'Faint pink is normal; deep magenta = too basic. Less pink after curing.', 'Phenolphthalein turns pink above pH ≈ 8.2. Soap is the salt of a weak acid (RCOOH) and strong base, so RCOO⁻ + H₂O ⇌ RCOOH + OH⁻ makes it mildly basic (pH ~9–10). Intense pink means leftover NaOH.'],
              ['2 drops mineral oil + 10 mL water, shake', 'Two layers; oil droplets quickly rise and separate', 'Oil and water are immiscible — no emulsifier (the control).'],
              ['Same, with a little soap added', 'Cloudy, milky mixture that stays mixed much longer', 'Soap forms micelles around the oil → emulsion. Evidence the product works as an emulsifier.'],
              ['Dissolve soap in water, add dilute HCl dropwise', 'Solution turns cloudy; white curds / oily layer form; foaming stops', 'H⁺ protonates the carboxylate: R–COO⁻ + H⁺ → R–COOH(s). The free fatty acid has no charged head, so it is insoluble and no longer a surfactant.']
            ]}
          />
          <Eq label="HCl test (net ionic)">R–COO⁻(aq) + H⁺(aq) → R–COOH(s or l)</Eq>
          <Eq label="why soap is basic">R–COO⁻(aq) + H₂O(l) ⇌ R–COOH(aq) + OH⁻(aq)</Eq>
          <Callout kind="tip" title="Report Q3 — what do the tests say about purity?">
            A strongly pink phenolphthalein test means <strong>excess (unreacted) NaOH</strong> — the fat was limiting or saponification was
            incomplete; this soap would be harsh. Poor solubility or an oily film means <strong>unreacted fat</strong> (or unsaponifiable
            material, since natural fat is not pure triglyceride). After curing, the pink usually fades because leftover NaOH finishes reacting
            with fat and with CO₂ from air (2 NaOH + CO₂ → Na₂CO₃ + H₂O).
          </Callout>
          <ExamTip>
            Expect "what does a pink colour with phenolphthalein indicate?", "write the reaction of soap with HCl", and "compare the
            mineral-oil/water and soap/oil/water mixtures — what is an emulsion?" Also be ready to explain why soap does not work well
            in acidic or hard water (fatty acid or Ca²⁺/Mg²⁺ salts precipitate).
          </ExamTip>
        </>
      )
    },
    {
      id: 'report-errors',
      title: 'Report questions, fat composition, errors & group exercise',
      images: [],
      content: (
        <>
          <p>
            Report Q8 asks you to look up the composition of your fat. Different fats give soaps with different properties: saturated,
            long-chain acids (stearic C₁₈:0, palmitic C₁₆:0) make hard, long-lasting bars; short-chain lauric acid (coconut) makes a bar
            that lathers quickly and is very soluble; unsaturated acids (oleic C₁₈:1, linoleic C₁₈:2) make softer, milder soap.
          </p>
          <Table
            headers={['Fat', 'Approximate fatty-acid composition (typical literature values)']}
            rows={[
              ['Lard', 'oleic ~44%, palmitic ~26%, stearic ~13%, linoleic ~10%'],
              ['Tallow', 'oleic ~45%, palmitic ~25%, stearic ~20%, myristic ~3%'],
              ['Coconut oil', 'lauric ~48%, myristic ~18%, palmitic ~9%, caprylic ~8%, capric ~7%, oleic ~6%'],
              ['Soybean (vegetable) oil', 'linoleic ~53%, oleic ~23%, palmitic ~11%, linolenic ~8%, stearic ~4%']
            ]}
          />
          <Callout kind="info" title="Group exercise talking points">
            Compare colour (white lard/tallow soaps vs off-white vegetable oil), consistency (tallow and coconut give harder bars;
            vegetable oil softer), emulsifying ability, phenolphthalein colour (pH), and the HCl test. Differences come from the fatty-acid
            composition, the exact NaOH:fat ratio, the temperatures used, and how long/thoroughly each group stirred.
          </Callout>
          <Table
            headers={['Source of error', 'Effect']}
            rows={[
              ['NaOH absorbed water/CO₂ before weighing (hygroscopic)', 'Less real NaOH than weighed → more unreacted fat'],
              ['Temperatures not matched / poured too fast', 'Phases separate; incomplete saponification'],
              ['Stopped stirring before "honey" thickness', 'Unreacted NaOH and fat remain → harsh, oily soap'],
              ['Fat is not pure triglyceride (water, free fatty acids)', 'Actual moles of ester differ from the calculation'],
              ['Mold not covered', 'Heat lost; reaction slows and may not finish']
            ]}
          />
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Objective answer: soap-making shows ester hydrolysis by a strong base and the importance of the <strong>limiting reagent</strong> — the reagent in excess is still present in the product.</li>
            <li>Curing for 2–4 weeks lowers pH and hardens the bar.</li>
          </ul>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Saponification', def: 'Hydrolysis of ester bonds in a fat by a strong base (NaOH/KOH), producing glycerol and fatty-acid salts (soap).', tag: 'core', tagColor: 'sky' },
      { term: 'Triglyceride', def: 'Fat/oil molecule: glycerol esterified to three fatty acids.' },
      { term: 'Ester', def: 'R–COO–R′ functional group; the bond broken in saponification (and formed in Exp 13).' },
      { term: 'Glycerol', def: 'C₃H₅(OH)₃, the triol released by saponification.' },
      { term: 'Lye', def: 'NaOH (or KOH); strong, caustic base; hygroscopic; dissolves exothermically.' },
      { term: 'Amphipathic', def: 'Having both a polar (hydrophilic) and a nonpolar (hydrophobic) end.', tag: 'core', tagColor: 'sky' },
      { term: 'Micelle', def: 'Cluster of soap molecules with tails around an oil droplet and ionic heads facing water.' },
      { term: 'Emulsion', def: 'Mixture of two immiscible liquids, one dispersed as droplets in the other (milk, salad dressing).' },
      { term: 'Emulsifier / surfactant', def: 'Substance that stabilizes an emulsion and lowers surface tension (soap, bile salts).' },
      { term: 'Superfatting', def: 'Leaving fat slightly in excess so no caustic NaOH remains.' },
      { term: 'Curing', def: 'Letting soap stand 2–4 weeks so saponification finishes and excess base is consumed.' },
      { term: 'Phenolphthalein', def: 'Indicator: colourless in acid, pink above pH ≈ 8.2.' }
    ],
    laws: [
      { name: 'Saponification stoichiometry', desc: '1 triglyceride + 3 NaOH → 1 glycerol + 3 RCOO⁻Na⁺' },
      { name: 'HCl test', desc: 'RCOO⁻ + H⁺ → RCOOH (insoluble fatty acid; foaming lost)' },
      { name: 'Soap is basic', desc: 'RCOO⁻ + H₂O ⇌ RCOOH + OH⁻ (salt of weak acid + strong base)' },
      { name: 'Like dissolves like', desc: 'Nonpolar tail dissolves grease; polar head dissolves in water.' }
    ],
    methods: [
      { name: 'Limiting reagent for soap', expand: 'g fat → mol fat → ×3 → mol NaOH needed', desc: 'Compare NaOH needed with NaOH available. Want NaOH ≤ needed (fat in excess).' },
      { name: 'Reading the tests', expand: 'pink · foam · milky · curds', desc: 'Deep pink = excess base; good foam/solubility = soap formed; milky stable mixture = emulsifier; curds with HCl = fatty acid.' },
      { name: 'Safe mixing', desc: 'Add NaOH to water (exothermic); match temperatures; pour NaOH into fat in a thin stream with slow, even stirring.' }
    ],
    diagrams: [
      { title: 'Micelle around oil', visual: <Micelle maxWidth={380} />, caption: 'Tails in the grease, heads in the water.' }
    ]
  },
  questions: [
    {
      q: 'Saponification is best described as:',
      type: 'mcq',
      choices: [
        'The acid-catalyzed formation of an ester from an alcohol and a carboxylic acid',
        'The base-promoted hydrolysis of the ester bonds in a triglyceride',
        'The neutralization of a fatty acid by hydrochloric acid',
        'The oxidation of glycerol to a carboxylic acid'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Saponification breaks (hydrolyzes) the three ester linkages of a fat using a strong base such as NaOH, giving glycerol and three fatty-acid salts (soap). Ester formation (choice A) is Exp 13.'
    },
    {
      q: 'What are the products when one mole of a triglyceride reacts completely with NaOH?',
      type: 'mcq',
      choices: [
        '1 mol glycerol and 1 mol sodium fatty-acid salt',
        '3 mol glycerol and 1 mol sodium fatty-acid salt',
        '1 mol glycerol and 3 mol sodium fatty-acid salt',
        '1 mol glycerol, 3 mol fatty acid and 3 mol water'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Each triglyceride has three ester bonds. Hydrolyzing all three with 3 NaOH releases one glycerol backbone and three R–COO⁻Na⁺ soap molecules.'
    },
    {
      q: 'Why are the recipes designed so that the fat, not the NaOH, is in slight excess?',
      type: 'mcq',
      choices: [
        'Excess fat makes the soap foam more in hard water',
        'Unreacted NaOH left in the bar is caustic and irritates skin; leftover fat is harmless',
        'NaOH is more expensive than fat',
        'Excess NaOH would turn the soap acidic'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Whichever reagent is in excess remains in the product. Leftover NaOH makes a harsh, caustic soap (strongly pink with phenolphthalein). Leftover fat ("superfatting") is mild, so NaOH should be the limiting reagent.'
    },
    {
      q: 'A soap sample turns deep magenta when a drop of phenolphthalein is added. The best conclusion is:',
      type: 'mcq',
      choices: [
        'The soap contains excess unreacted NaOH',
        'The soap contains excess unreacted fat',
        'The soap has been converted to free fatty acids',
        'The soap is neutral and pure'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Phenolphthalein is pink above pH ≈ 8.2. Soap itself is only mildly basic (faint pink), so an intense colour indicates leftover strong base — NaOH was in excess or saponification was incomplete.'
    },
    {
      q: 'When dilute HCl is added dropwise to a soap solution, the solution turns cloudy and stops foaming. Which equation explains this?',
      type: 'mcq',
      choices: [
        'Na⁺ + Cl⁻ → NaCl(s)',
        'RCOOH + OH⁻ → RCOO⁻ + H₂O',
        'Glycerol + 3 HCl → triglyceride + 3 H₂O',
        'RCOO⁻ + H⁺ → RCOOH (insoluble fatty acid)'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'H⁺ protonates the carboxylate head. The neutral fatty acid has no ionic head, so it is insoluble in water (cloudy/curds) and is no longer a surfactant (no foam). NaCl is soluble, so A is wrong.'
    },
    {
      q: 'In the emulsion test, mineral oil and water are shaken with and without soap. What observation shows the soap is working as an emulsifier?',
      type: 'mcq',
      choices: [
        'Without soap the mixture stays milky; with soap it separates into two layers',
        'With soap the oil and water form a cloudy mixture that stays dispersed much longer than without soap',
        'With soap the oil dissolves completely to give a clear, colourless solution',
        'With soap the mixture turns pink'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Without an emulsifier, oil droplets quickly coalesce and float. Soap forms micelles around the droplets so a cloudy emulsion persists. It is a dispersion, not a true solution, so it is not clear.'
    },
    {
      q: 'Which part of a soap molecule interacts with grease?',
      type: 'mcq',
      choices: [
        'The Na⁺ counter-ion',
        'The ionic carboxylate (–COO⁻) head',
        'The long nonpolar hydrocarbon tail',
        'The glycerol backbone'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: '"Like dissolves like": the nonpolar hydrocarbon tail dissolves in nonpolar grease while the polar head stays in water. Glycerol is not part of the soap molecule after saponification.'
    },
    {
      q: 'Why does the procedure say to pour the NaOH solution into the melted fat in a thin stream with slow, even stirring?',
      type: 'mcq',
      choices: [
        'Rapid pouring causes the two phases to separate and the reaction to be incomplete',
        'NaOH decomposes if poured quickly',
        'Slow pouring prevents the formation of glycerol',
        'It keeps the mixture from becoming basic'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Fat and aqueous NaOH are immiscible; reaction occurs at the interface. Slow addition with steady stirring keeps them mixed until enough soap forms to emulsify the system. The manual states that too-rapid pouring causes separation.'
    },
    {
      q: 'Mineral oil can be used to make soap if no other fat is available.',
      type: 'tf',
      correct: 1,
      difficulty: 'E',
      explanation: 'False. Mineral oil is a mixture of hydrocarbons with no ester bonds, so it cannot be saponified. The manual uses it only as a comparison standard in the emulsion test.'
    },
    {
      q: 'How many moles of NaOH are in 7.5 g of NaOH (M = 40.00 g/mol)?',
      type: 'math',
      correct: 0.1875,
      unit: 'mol',
      tolerance: 0.02,
      difficulty: 'E',
      hint: 'moles = mass ÷ molar mass',
      explanation: 'n = 7.5 g ÷ 40.00 g/mol\nn = 0.1875 mol ≈ 0.19 mol NaOH'
    },
    {
      q: 'Coconut oil is modeled as pure trilaurin (glyceryl trilaurate, M = 639.0 g/mol). What mass of NaOH (M = 40.00 g/mol) is needed to completely saponify 50.0 g of it?',
      type: 'math',
      correct: 9.39,
      unit: 'g NaOH',
      tolerance: 0.03,
      difficulty: 'M',
      hint: 'mol fat → ×3 mol NaOH per mol fat → grams',
      explanation: 'mol trilaurin = 50.0 g ÷ 639.0 g/mol = 0.07825 mol\nmol NaOH = 3 × 0.07825 = 0.2347 mol\nmass NaOH = 0.2347 mol × 40.00 g/mol = 9.39 g\nThe recipe uses only 8 g, so NaOH is limiting and the coconut oil is in excess — exactly what you want for a mild soap.'
    },
    {
      q: '55.0 g of lard (modeled as triolein, M = 885.4 g/mol) is completely saponified. What is the theoretical mass of glycerol (M = 92.09 g/mol) produced?',
      type: 'math',
      correct: 5.72,
      unit: 'g glycerol',
      tolerance: 0.03,
      difficulty: 'M',
      hint: '1 mol triglyceride gives 1 mol glycerol.',
      explanation: 'mol triolein = 55.0 g ÷ 885.4 g/mol = 0.06212 mol\nmol glycerol = 0.06212 mol (1 : 1)\nmass glycerol = 0.06212 × 92.09 = 5.72 g'
    },
    {
      q: 'For the same 55.0 g of triolein (0.06212 mol), what is the theoretical mass of sodium oleate soap, C₁₇H₃₃COONa (M = 304.4 g/mol)?',
      type: 'math',
      correct: 56.7,
      unit: 'g',
      tolerance: 0.03,
      difficulty: 'H',
      hint: '1 mol triglyceride gives 3 mol soap.',
      explanation: 'mol soap = 3 × 0.06212 = 0.1864 mol\nmass = 0.1864 mol × 304.4 g/mol = 56.7 g sodium oleate\n(This assumes NaOH is not limiting — 7.5 g = 0.1875 mol NaOH ≥ 0.1864 mol needed.)'
    },
    {
      q: 'Soap is an amphipathic molecule. Explain what "amphipathic" means and how this structure allows soap to remove grease from a surface.',
      type: 'short',
      answer:
        'Amphipathic means the molecule has a polar (hydrophilic) part and a nonpolar (hydrophobic) part. In soap the ionic –COO⁻Na⁺ head is hydrophilic and the long hydrocarbon tail is hydrophobic. In water, soap molecules surround a grease droplet with their tails dissolved in the grease and their charged heads facing the water, forming a micelle. The negatively charged micelles stay suspended (they repel each other) and are rinsed away, carrying the grease with them.',
      keyPoints: [
        'Defines amphipathic: both polar and nonpolar regions',
        'Identifies the carboxylate head as hydrophilic and the hydrocarbon tail as hydrophobic',
        'Tails dissolve in grease ("like dissolves like"), heads face water',
        'Describes the micelle / emulsion that is rinsed away'
      ],
      difficulty: 'M',
      explanation: 'This is the same mechanism the manual compares to bile salts emulsifying fat in the small intestine.'
    },
    {
      q: 'Your soap gave a deep pink colour with phenolphthalein right after synthesis but only a faint pink after one week of curing. Explain both observations.',
      type: 'short',
      answer:
        'Right after synthesis the bar still contains unreacted NaOH (saponification is not finished and/or NaOH was slightly in excess), so the pH is high and phenolphthalein is deep pink. During curing, the remaining NaOH continues to react with the excess fat and with CO₂ from the air (forming Na₂CO₃), so free hydroxide decreases. The faint pink that remains is normal: soap is the salt of a weak acid and a strong base, so RCOO⁻ + H₂O ⇌ RCOOH + OH⁻ makes it mildly basic.',
      keyPoints: [
        'Deep pink = high pH from unreacted/excess NaOH',
        'Curing lets saponification finish and consumes leftover base (also CO₂ from air)',
        'Faint pink is expected because soap (RCOO⁻) is a weak base',
        'Phenolphthalein turns pink above pH ≈ 8.2'
      ],
      difficulty: 'M',
      explanation: 'This combines report questions 2 and 3: purity and the meaning of the phenolphthalein probe.'
    },
    {
      q: 'Describe the HCl test on a soap solution: what do you observe, what is the net ionic equation, and why does the soap lose its cleaning ability?',
      type: 'short',
      answer:
        'When dilute HCl is added dropwise to a clear soap solution, it turns cloudy and white curds or an oily layer separate; the solution no longer foams. The net ionic reaction is R–COO⁻(aq) + H⁺(aq) → R–COOH(s). The fatty acid formed is neutral — it has no ionic head — so it is insoluble in water and cannot act as a surfactant/emulsifier. This is why soap does not work in acidic water.',
      keyPoints: [
        'Observation: cloudiness / precipitate / oily layer, foaming stops',
        'Net ionic equation RCOO⁻ + H⁺ → RCOOH',
        'Fatty acid is uncharged and insoluble',
        'Loss of the hydrophilic ionic head = no longer a surfactant'
      ],
      difficulty: 'M'
    },
    {
      q: 'ESSAY: Using soap-making as your example, explain how the choice of limiting reagent determines the quality and safety of a product. Include the balanced saponification equation, a calculation showing how you would decide which reagent is limiting for one of the recipes, how the phenolphthalein and solubility tests reveal which reagent was in excess, and at least two sources of error.',
      type: 'essay',
      answer:
        'Saponification: triglyceride + 3 NaOH → glycerol + 3 RCOO⁻Na⁺. Whatever reagent is in excess remains in the finished soap. If NaOH is in excess, the bar contains caustic hydroxide and is harsh on skin; if fat is in excess, the leftover oil is harmless and moisturizing. Recipes therefore keep NaOH limiting. Example: 55.0 g lard ≈ triolein (885.4 g/mol) = 0.0621 mol; it needs 3 × 0.0621 = 0.186 mol NaOH = 7.45 g. The recipe uses 7.5 g (0.1875 mol), essentially stoichiometric, so the product must be checked. For coconut oil (≈ trilaurin, 639 g/mol), 50.0 g needs 9.39 g NaOH but only 8 g is used, so NaOH is clearly limiting. Tests: a deep pink phenolphthalein colour shows excess base (normal soap is only faintly pink, being a weak-acid salt); poor solubility, an oily film, or weak foaming suggests unreacted fat. Errors: hygroscopic NaOH absorbing water so less base is actually weighed; fat not being pure triglyceride; temperatures not matched or NaOH poured too fast so the phases separate; stirring stopped before trace so the reaction is incomplete. Curing for 2–4 weeks lets the reaction finish and lowers the pH.',
      keyPoints: [
        'Correct balanced equation with 1 : 3 stoichiometry',
        'States that the excess reagent ends up in the product (NaOH → harsh; fat → mild)',
        'A correct limiting-reagent calculation (mass → mol fat → ×3 → mol/g NaOH, compared with amount used)',
        'Interprets phenolphthalein (excess base) and solubility/oily film (excess fat) tests',
        'At least two specific sources of error, plus curing'
      ],
      difficulty: 'H',
      explanation: 'Essay prompts on the final reward connecting the equation, the calculation and the observations in complete sentences.'
    }
  ]
};
