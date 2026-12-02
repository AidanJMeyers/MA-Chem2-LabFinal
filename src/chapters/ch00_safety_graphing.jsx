import React from 'react';
import { Callout, Table, Pill, Figure, ExamTip, Worked } from '../components/Visual.jsx';
import { VacuumFiltration } from '../components/Diagrams.jsx';
import { balanceChoices } from '../data/balance.js';

/** Good graph vs bad graph, per the manual's "Graphing Basics" rules. */
function GoodBadGraph() {
  const pts = [[60, 200], [110, 170], [160, 148], [210, 115], [260, 92]];
  return (
    <svg viewBox="0 0 640 260" width="100%" style={{ maxWidth: 640 }} role="img" aria-label="Good versus bad graph">
      {/* BAD */}
      <g>
        <text x="150" y="18" textAnchor="middle" fontSize="13" fontWeight="700" fill="#e11d48">✗ Not acceptable</text>
        <line x1="40" y1="220" x2="290" y2="220" stroke="#334155" />
        <line x1="40" y1="220" x2="40" y2="35" stroke="#334155" />
        <polyline points={pts.map((p) => p.join(',')).join(' ')} transform="translate(-10,0)" fill="none" stroke="#e11d48" strokeWidth="2" />
        <polyline points="50,200 100,178 150,140 200,121 250,92" fill="none" stroke="#e11d48" strokeWidth="2" />
        {[[50, 200], [100, 178], [150, 140], [200, 121], [250, 92]].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="3.5" fill="#e11d48" />)}
        <text x="165" y="245" textAnchor="middle" fontSize="10" fill="#64748b">no axis labels · no units · dot-to-dot · no title</text>
      </g>
      {/* GOOD */}
      <g transform="translate(330,0)">
        <text x="150" y="18" textAnchor="middle" fontSize="13" fontWeight="700" fill="#059669">✓ Acceptable</text>
        <text x="165" y="34" textAnchor="middle" fontSize="10" fontWeight="600" fill="#334155">Absorbance vs. [FeNCS²⁺]</text>
        <line x1="50" y1="210" x2="290" y2="210" stroke="#334155" />
        <line x1="50" y1="210" x2="50" y2="45" stroke="#334155" />
        {[0, 1, 2, 3, 4].map((i) => <text key={i} x={50 + i * 55} y="222" fontSize="9" textAnchor="middle" fill="#334155">{(i * 0.5).toFixed(1)}</text>)}
        {[0, 1, 2, 3].map((i) => <text key={i} x="44" y={213 - i * 50} fontSize="9" textAnchor="end" fill="#334155">{(i * 0.2).toFixed(1)}</text>)}
        <line x1="50" y1="210" x2="280" y2="62" stroke="#059669" strokeWidth="2" />
        {[[50, 210], [100, 177], [155, 144], [210, 106], [265, 72]].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="4" fill="white" stroke="#059669" strokeWidth="2" />)}
        <text x="170" y="240" textAnchor="middle" fontSize="10" fill="#334155">[FeNCS²⁺] (×10⁻⁴ M)</text>
        <text x="16" y="130" textAnchor="middle" fontSize="10" fill="#334155" transform="rotate(-90 16 130)">Absorbance (no units)</text>
        <text x="165" y="256" textAnchor="middle" fontSize="10" fill="#64748b">title · labels + units · even scale · trend line · ≥ 5 pts</text>
      </g>
    </svg>
  );
}

export default {
  id: 0,
  label: 'Safety',
  longLabel: 'Week 1',
  pages: '3–6',
  title: 'Lab Safety & Graphing Basics',
  subtitle: 'The 30 safety rules, the safety-equipment map, waste handling, and the graphing rules every lab report is graded on.',
  objective:
    'Learn the rules and equipment that keep you safe in the lab, and the graphing conventions (y vs. x, labels, units, trend lines) used on every report sheet that follows.',
  blocks: [
    {
      id: 'ppe',
      title: 'Personal Protective Equipment & Lab Conduct',
      subtitle: 'Rules 1–10: goggles, coat, shoes, conduct, following the procedure',
      images: [
        { src: 'ch00_safety/00a_safety_rules_p3.png', alt: 'Laboratory Safety Rules 1–18, lab manual page 3', caption: 'Manual p. 3 — Laboratory Safety Rules 1–18' }
      ],
      content: (
        <>
          <p>
            The manual opens with a blunt reminder: <em>chemicals are unforgiving</em>. Most lab injuries are not
            explosions — they are splashes to the eye, acid on skin, cuts from broken glass, and burns from hot
            glassware that looks cool. The first ten rules are about putting barriers between you and those hazards
            and about behaving so that you (and your neighbours) are never surprised.
          </p>
          <Table
            headers={['Rule', 'What it requires', 'Why']}
            rows={[
              ['1 · Goggles', 'Worn by EVERYONE whenever ANYONE is working — not on top of the head', 'Eyes are irreplaceable; a neighbour’s splash reaches you too'],
              ['2 · Apron / lab coat', 'Worn whenever working', 'Extra layer between chemicals and skin/clothes'],
              ['3 · Closed shoes', 'Whole foot covered — no sandals, flip-flops, open ballet flats', 'Dropped glass and spilled acid land on feet'],
              ['4 · Contact lenses', 'Strongly discouraged', 'They trap chemicals against the eye and complicate eye-wash'],
              ['5 · Long pants, hair tied back', 'Required', 'Skin coverage; hair near flames/reactions'],
              ['6 · No eating, drinking, smoking', 'Absolute', 'Ingestion / fire hazard'],
              ['7 · Locate safety equipment', 'Extinguishers, eye wash, shower — BEFORE starting', 'You will not have time to look during an emergency'],
              ['8 · No running, pushing, socializing while working', 'Give an unattended reaction your attention', 'Distraction causes most accidents'],
              ['9 · Don’t alter the procedure', 'Follow directions exactly', 'Changed amounts/orders can be dangerous and invalidate data'],
              ['10 · No unauthorized experiments', 'Guarantees an “F”; reporting un-run analyses = zero', 'Safety and academic honesty']
            ]}
          />
          <Callout kind="danger" title="Goggles rule — the most-tested safety fact">
            Goggles must be worn by everyone in the room whenever anyone is working. Goggles pushed up on your
            forehead do <strong>not</strong> count. If they fog, step outside to clear them.
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li><strong>Why it matters:</strong> nearly every lab this term uses concentrated acids or bases (8 M HNO₃ and H₂SO₄ in Exp 1, 6 M HCl in Exp 2, conc. NH₃ in Exp 6/11/12, conc. H₂SO₄ in Exp 13).</li>
            <li>The final lab exam can ask you to “discuss the safety procedures used” — this was also a required section of the Week 11 oral-presentation paper.</li>
          </ul>
        </>
      )
    },
    {
      id: 'handling',
      title: 'Handling Chemicals Safely',
      subtitle: 'Smelling, heating, contamination, dilution — rules 11–18 and 23–30',
      images: [
        { src: 'ch00_safety/00b_safety_rules_p4.png', alt: 'Laboratory Safety Rules 19–30, lab manual page 4', caption: 'Manual p. 4 — Rules 19–30 and the note on hazardous waste' }
      ],
      content: (
        <>
          <p>
            These rules are about the chemicals themselves. The two most commonly asked are <strong>how to smell
            a chemical</strong> (waft with your hand — never sniff directly; you do this in Exp 13 to identify the
            esters) and <strong>how to dilute acid</strong> (always add acid to water — the heat of dilution is
            then absorbed by the large volume of water instead of boiling a small layer and spattering acid).
          </p>
          <Table
            headers={['Situation', 'Correct practice', 'Where you used it']}
            rows={[
              ['Detecting an odour', 'Waft vapours toward your nose with your hand (rule 11)', 'Exp 13 esters (mint, banana, rum, nail-polish remover)'],
              ['Ethanol', 'All lab ethanol is denatured — poisonous, never drink (rule 12)', 'Exp 13 ester test tubes A and D'],
              ['Heating', 'Never heat a sealed container — it explodes (13); heat gradually, never leave unattended (14)', 'Exp 1 boiling HNO₃ solution, Exp 13 steam bath (corks only loosely on)'],
              ['Broken glass', 'Tell the instructor; they clean it up (15)', '—'],
              ['Spills', 'Wipe up immediately; know where acid & caustic spill kits are (16, 22)', '—'],
              ['Balances', 'Re-zero and leave nothing on the pan (17)', 'Every weighing'],
              ['Leaving lab', 'Wash hands (18)', 'Always — and right after touching conc. H₂SO₄ (Exp 13)'],
              ['Stock bottles', 'Take containers TO the stock; never bring stock to your bench (23); read the label (24)', 'All labs'],
              ['Contamination', 'Never put a pipette/dropper into a stock bottle — pour some into a beaker (25); don’t pour excess back (27)', 'All labs'],
              ['Bench setup', 'Keep apparatus away from the front edge (28); leave glassware clean (29)', 'All labs'],
              ['Diluting acid', 'ALWAYS add acid to water, never water to acid (30)', 'Making dilute acids']
            ]}
          />
          <Callout kind="tip" title="Mnemonic">
            “<strong>Do what you oughta, add acid to water.</strong>” And for odours: “<strong>waft, don’t sniff.</strong>”
          </Callout>
          <Callout kind="info" title="SDS / MSDS">
            Material Safety Data Sheets (now called Safety Data Sheets, SDS) are available for every hazardous
            chemical. They list hazards, first aid, PPE, and disposal — read them when you are unsure.
          </Callout>
        </>
      )
    },
    {
      id: 'waste',
      title: 'Waste Disposal & Spills',
      subtitle: 'Rules 19–22: nothing down the drain unless the procedure says so',
      images: [
        { src: 'ch00_safety/00b_safety_rules_p4.png', alt: 'Waste rules 19–22, lab manual page 4', caption: 'Manual p. 4 — rules 19–22 cover drains, labeled waste containers, and not mixing waste categories' }
      ],
      content: (
        <>
          <p>
            Federal and state regulations govern hazardous-waste disposal, so the default answer is: <strong>no
            chemicals go down the drain unless the procedure specifically says so</strong>. Waste goes into the
            labeled container for its category, and categories are never mixed (mixing can cause reactions — and
            it makes the whole container harder to dispose of). Every experiment ends with a waste instruction;
            the table below collects them so you can see the pattern.
          </p>
          <Table
            headers={['Experiment', 'Waste instruction from the manual']}
            rows={[
              ['Exp 1 Copper compound', 'Acetone/acid wash → labeled waste bottle; crystals → “copper sulfate” container'],
              ['Exp 2 Reaction rates', 'Solutions → “Metals Waste”; final tap/distilled rinses may go in the sink'],
              ['Exp 3 Thiosulfate kinetics', 'Exception: dump quickly down the sink with plenty of water (SO₂ would otherwise escape and smell)'],
              ['Exp 5 FeSCN²⁺', 'All thiocyanatoiron(III) solutions → “Waste Salts”'],
              ['Exp 6 Le Chatelier', 'Silver solutions → “waste silver salts”; everything else → “Waste Salt Solutions”'],
              ['Exp 11 Ksp', 'All copper solutions → labeled copper waste'],
              ['Exp 12 Electrochem', 'Zn, Cu, Mg, Fe solutions + first rinses → “Waste Metal Solutions”; metals returned']
            ]}
          />
          <Callout kind="warn" title="Rinse pattern">
            The usual pattern is: first rinses (which still contain the chemical) go into the waste container; the
            final distilled-water rinses can go in the sink. Exp 3 is the notable exception where the reaction
            mixture itself goes down the sink — because the procedure says so.
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Report <strong>all</strong> accidents to the instructor (rule 22).</li>
            <li>Check with the instructor for hazards before cleaning a spill, then clean it immediately.</li>
          </ul>
        </>
      )
    },
    {
      id: 'equipment',
      title: 'Safety Equipment Map',
      subtitle: 'The nine items you must be able to locate',
      images: [
        { src: 'ch00_safety/00c_safety_equipment_map_p5.png', alt: 'Laboratory Safety Procedures equipment list, manual page 5', caption: 'Manual p. 5 — items you mapped in Week 1' }
      ],
      content: (
        <>
          <p>
            In Week 1 you drew a map of the room locating each safety item and marked the fire-escape route with
            an arrow, then signed the safety agreement. Know what each item is <em>for</em>:
          </p>
          <Table
            headers={['Item', 'Use it when…']}
            rows={[
              ['Emergency shower & eye wash', 'Chemical splash on body / in eyes — flush for at least 15 minutes, remove contaminated clothing'],
              ['Fire extinguisher', 'Small fire that is not spreading; pull-aim-squeeze-sweep (PASS)'],
              ['Fire blanket', 'Smother a fire on a person (stop, drop, roll + blanket) or a small bench fire'],
              ['Exits & fire-escape route', 'Evacuation'],
              ['Fire alarm boxes', 'Alert the building'],
              ['Broken-glass container', 'Glass waste only (the instructor handles breakage)'],
              ['Electrical power cut-off', 'Electrical fire/shock, runaway hot plate'],
              ['First-aid box', 'Minor cuts and burns']
            ]}
          />
          <ExamTip>
            Expect MCQs like “A classmate splashes acid in their eye — what first?” (eye wash, ≥15 min, tell the
            instructor) or “which item smothers a clothing fire?” (fire blanket). Also: goggles rule, acid-to-water,
            wafting, no sealed heating, nothing down the drain unless instructed.
          </ExamTip>
        </>
      )
    },
    {
      id: 'graphing',
      title: 'Graphing Basics',
      subtitle: '“A versus B” means A on the y-axis — and other rules graded on every report',
      images: [
        { src: 'ch00_safety/00d_graphing_basics_p6.png', alt: 'Graphing Basics rules 1–10, manual page 6', caption: 'Manual p. 6 — the 10 graphing rules' }
      ],
      content: (
        <>
          <p>
            Nearly every experiment this term ends in a graph: temperature vs. time (Exp 2), 1/t vs. concentration
            and ln(1/t) vs. 1/T (Exp 3), absorbance vs. concentration (Exp 5 and 11), pH vs. volume of NaOH
            (Exp 9), and E<sub>cell</sub> vs. log[Cu²⁺] (Exp 12). The single most important convention: when told to
            plot <strong>“A versus B”</strong>, <strong>A goes on the y-axis</strong> (vertical) and B on the
            x-axis. If no direction is given, the <em>independent</em> variable (what you set) goes on x and the
            <em> dependent</em> variable (what you measure) goes on y.
          </p>
          <Figure caption="Left: dot-to-dot, unlabeled. Right: titled, labeled with units, even scale, a best-fit trend line through ≥ 5 points.">
            <GoodBadGraph />
          </Figure>
          <Table
            headers={['#', 'Rule (manual p. 6)']}
            rows={[
              ['1', 'Collect and pair your data.'],
              ['2', '“A versus B” → A on y, B on x. (Absorbance vs. wavelength → absorbance is y.)'],
              ['3', 'No direction given → independent (set) variable on x, dependent (measured) on y.'],
              ['4', 'Two points make a line mathematically, but chemists need ≥ 3 points; 5 is better.'],
              ['5', 'Don’t assume behaviour beyond your data range (no extrapolating blindly).'],
              ['6', 'Do NOT connect the dots — draw a smooth trend (best-fit) line.'],
              ['7', 'Number and label axes with an even scale; labels include the quantity and units in parentheses.'],
              ['8', 'Don’t graph fractions — use decimals (½ → 0.5; 1/t as 0.0213, not 1/47).'],
              ['9', 'Scientific notation: put everything on one power of ten and put the exponent in the axis label, e.g. “[FeNCS²⁺] (×10⁻⁴ M)”.'],
              ['10', 'Excel is fine, but axes must still be labeled and the line must be a trend line.']
            ]}
          />
          <Worked
            title="Which variable goes where?"
            steps={[
              'Exp 9: “plot pH vs. volume of NaOH added” → pH on y, volume (mL) on x.',
              'Exp 2: “plot temperature (y) versus time (x)” — the manual states it explicitly.',
              'Exp 3: “ln(1/t) on the vertical axis vs. 1/T on the horizontal axis” — slope = −Eₐ/R.',
              'Exp 11: “Absorbance (y-axis) vs. Molarity (x-axis)” — slope = k in A = kM.'
            ]}
            answer="“A vs. B” → A is y. Independent → x."
          />
          <Callout kind="info" title="Reading slopes">
            Slope = Δy/Δx, computed from two points <em>on the best-fit line</em> (not two data points) — the
            manual repeats this in Exp 3 and Exp 11. Use points far apart for better precision.
          </Callout>
        </>
      )
    },
    {
      id: 'techniques',
      title: 'Recurring Lab Techniques',
      subtitle: 'Vacuum filtration, measuring volumes, significant figures, ice/hot baths, hoods',
      images: [
        { src: 'ch00_safety/00a_safety_rules_p3.png', alt: 'Safety rules page 3 (heating and glassware rules apply to these techniques)', caption: 'Rules 13–14 (heating) and 17 (balances) apply to the techniques below' }
      ],
      content: (
        <>
          <p>
            The same handful of techniques shows up in many experiments. On the final you may be asked why a
            technique was used, or what went wrong if it was done badly.
          </p>
          <Figure caption="Vacuum filtration (Exp 1 copper sulfate crystals, Exp 13 aspirin). Clamp the flask; break the suction before adding wash liquid so it soaks through the crystals.">
            <VacuumFiltration />
          </Figure>
          <Table
            headers={['Technique', 'Used in', 'Key points']}
            rows={[
              ['Vacuum (Büchner) filtration', 'Exp 1, Exp 13', 'Fast separation of crystals; clamp the flask; wash with a liquid the product is insoluble in (acetone for CuSO₄·5H₂O; ice-cold water for aspirin).'],
              ['Fume hood', 'Exp 1 (NO₂ gas), conc. acids/NH₃', 'Removes toxic gas from the room — check that it is on and drawing air.'],
              ['Volumetric flask / pipette', 'Exp 5, Exp 11, Exp 12', 'Precise volumes for standard solutions; “dilute to the mark”; rinse a pipette with the solution it will deliver.'],
              ['Graduated cylinder', 'Exp 1, Exp 3', 'Less precise; fine for reagent volumes in excess.'],
              ['Burette', 'Exp 9 (and standards in Exp 11)', 'Read the bottom of the meniscus to ±0.01 mL; record initial and final readings.'],
              ['Ice bath / hot-water bath', 'Exp 1, 2, 3, 6, 13', 'Reach thermal equilibrium (~5 min) before mixing; record bath temperature.'],
              ['Spectrophotometer', 'Exp 5 (447 nm), Exp 11 (580 nm)', 'Warm up, set λ, zero with a blank, wipe cuvette with Kimwipe, notch to the left.'],
              ['pH paper / pH meter', 'Exp 6, 7, 8, 9', 'Wide-range paper first, then narrow-range, then meter for the most precise value.']
            ]}
          />
          <Callout kind="info" title="Significant figures when reading instruments">
            Record all certain digits plus <strong>one estimated digit</strong> between the finest marks (Exp 2
            says this explicitly for thermometers). A thermometer marked every 1 °C is read to 0.1 °C; a balance
            reading to 0.01 g is recorded to 0.01 g.
          </Callout>
          <ExamTip>
            Typical question: “Why are crystals in Exp 1 washed with acetone instead of water?” (product is
            water-soluble but practically insoluble in acetone, and acetone evaporates quickly) or “Why break the
            vacuum before adding wash solvent?” (so the solvent percolates through and washes the crystals instead
            of being sucked straight through).
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'PPE', def: 'Personal protective equipment: goggles, lab coat/apron, closed shoes, gloves where specified.', tag: 'Safety', tagColor: 'red' },
      { term: 'Wafting', def: 'Moving vapours toward your nose with your hand — the only safe way to detect an odour.', tag: 'Safety', tagColor: 'red' },
      { term: 'Denatured ethanol', def: 'Ethanol made toxic with added poisons that cannot be removed by distillation — never drink.', tag: 'Safety', tagColor: 'red' },
      { term: 'SDS (MSDS)', def: 'Safety Data Sheet: hazards, first aid, handling and disposal for a chemical.', tag: 'Safety', tagColor: 'red' },
      { term: 'Fume hood', def: 'Ventilated enclosure that pulls toxic gases (e.g., NO₂, NH₃, SO₂) out of the room.', tag: 'Equip', tagColor: 'amber' },
      { term: 'Eye wash', def: 'Flush eyes ≥ 15 minutes after a splash; contacts make this harder.', tag: 'Equip', tagColor: 'amber' },
      { term: 'Independent variable', def: 'What you set or control — goes on the x-axis.', tag: 'Graph', tagColor: 'sky' },
      { term: 'Dependent variable', def: 'What you measure — goes on the y-axis.', tag: 'Graph', tagColor: 'sky' },
      { term: 'Trend (best-fit) line', def: 'Smooth line through the scatter of points; never dot-to-dot.', tag: 'Graph', tagColor: 'sky' },
      { term: 'Extrapolation', def: 'Extending a graph beyond measured data — unreliable; you don’t know the behaviour outside your range.', tag: 'Graph', tagColor: 'sky' },
      { term: 'Uncertain digit', def: 'The last recorded digit, estimated between the finest calibration marks.', tag: 'Data', tagColor: 'violet' }
    ],
    laws: [
      { name: 'Goggles rule', desc: 'Everyone wears goggles whenever anyone in the lab is working. On the forehead ≠ protection.' },
      { name: 'Acid to water', desc: 'Always add acid to water, never water to acid — prevents violent boiling and spattering.' },
      { name: 'Never heat a sealed container', desc: 'Pressure builds and it explodes (corks in Exp 13 are placed loosely).' },
      { name: 'Drain rule', desc: 'Nothing goes down the drain unless the procedure says so; never mix waste categories.' },
      { name: '“A versus B”', desc: 'A on the y-axis, B on the x-axis.' },
      { name: 'Slope', desc: 'm = Δy/Δx from two well-separated points on the trend line (not raw data points).' }
    ],
    methods: [
      { name: 'Smelling a chemical', expand: '“Waft, don’t sniff”', desc: 'Hold the container away, fan vapours toward your nose with your hand.' },
      { name: 'Diluting an acid', expand: '“Do what you oughta, add acid to water”', desc: 'Pour acid slowly into water while stirring.' },
      { name: 'Taking reagents', expand: 'Protect the stock', desc: 'Go to the stock, read the label, pour a small amount into a beaker, take only what you need, never return excess.' },
      { name: 'Making a graph', expand: 'TALES', desc: 'Title, Axes labeled, Labels with units, Even scale, Smooth trend line (≥ 5 points).' },
      { name: 'Scientific-notation axes', expand: 'Common exponent', desc: 'Put all values on one power of ten; write the exponent in the axis label, e.g. (×10⁻³ M).' }
    ],
    diagrams: [
      { title: 'Good vs. bad graph', visual: <GoodBadGraph />, caption: 'What graders look for on every report sheet.' },
      { title: 'Vacuum filtration', visual: <VacuumFiltration maxWidth={320} />, caption: 'Clamp the flask; break suction before adding wash liquid.' }
    ]
  },
  questions: balanceChoices([
    {
      q: 'When must safety goggles be worn in the lab?',
      type: 'mcq',
      choices: [
        'Only while you are personally handling chemicals',
        'Only when heating or using concentrated acids',
        'By everyone, whenever anyone in the lab is working',
        'Whenever the instructor reminds the class'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Rule 1: when anyone is working, everyone must wear goggles — a neighbour’s splash can reach you. Goggles on top of the head do not count.'
    },
    {
      q: 'What is the correct way to detect the odour of the esters made in Exp 13?',
      type: 'mcq',
      choices: [
        'Hold the test tube directly under your nose and inhale gently',
        'Use your hand to waft the vapours toward your nose',
        'Taste a small drop on a glass rod',
        'Heat the tube with the cork tight, then open it under your nose'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Rule 11: never taste or directly smell a chemical — waft. (Heating a sealed tube also violates rule 13.)'
    },
    {
      q: 'You need to dilute 8 M H₂SO₄. Which procedure is correct?',
      type: 'mcq',
      choices: [
        'Add water quickly to the acid',
        'Add water slowly to the acid while stirring',
        'Add the acid slowly to the water while stirring',
        'It does not matter as long as you wear goggles'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Rule 30: always add acid to water. Dilution is very exothermic; adding water to concentrated acid can boil the small amount of water and spatter acid.'
    },
    {
      q: 'Why should you never heat a stoppered (sealed) test tube?',
      type: 'mcq',
      choices: [
        'The reaction will not reach equilibrium',
        'Gas pressure builds up and the glass can explode',
        'The stopper will contaminate the sample',
        'Heat cannot transfer through a sealed container'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Rule 13: heated gases expand; a sealed vessel can burst and send flying glass. In Exp 13 the corks are placed on only loosely.'
    },
    {
      q: 'A classmate splashes 6 M HCl into their eye. What is the best immediate action?',
      type: 'mcq',
      choices: [
        'Neutralize it with a few drops of dilute NaOH',
        'Flush the eye at the eye-wash station for at least 15 minutes and notify the instructor',
        'Wipe the eye with a dry paper towel and continue working',
        'Use the safety shower for 30 seconds'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Flush with large amounts of water at the eye wash for ≥ 15 minutes and report the accident (rule 22). Never try to neutralize a chemical in the eye.'
    },
    {
      q: 'Which of the following violates the lab’s rules for handling stock reagents?',
      type: 'mcq',
      choices: [
        'Pouring a small amount of reagent into a clean beaker before pipetting',
        'Reading the label twice before taking a reagent',
        'Inserting your medicine dropper directly into the stock bottle',
        'Taking your beaker to where the stock bottle is kept'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Rule 25: never insert a pipette or dropper into a stock bottle — it contaminates the whole supply. Pour a small amount into a beaker instead.'
    },
    {
      q: 'Unless the procedure states otherwise, where do used chemical solutions go?',
      type: 'mcq',
      choices: [
        'Down the sink with plenty of water',
        'Into the appropriately labeled waste container, without mixing categories',
        'Back into the stock bottle if unused',
        'Into the broken-glass container'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Rules 19–21: nothing down the drain unless instructed; use the labeled waste container; never mix wastes; never return excess to stock (rule 27).'
    },
    {
      q: 'The directions say “plot absorbance versus concentration.” Which axis is absorbance on?',
      type: 'mcq',
      choices: ['x-axis', 'y-axis', 'Either axis is acceptable', 'Neither — absorbance is the slope'],
      correct: 1,
      difficulty: 'E',
      explanation: '“A versus B” puts A on the y-axis. Absorbance is y, concentration is x; the slope is k (= εℓ).'
    },
    {
      q: 'Which graph would lose points under the manual’s Graphing Basics?',
      type: 'mcq',
      choices: [
        'Five points with a best-fit straight line and labeled axes with units',
        'Axis labeled “[Cu²⁺] (×10⁻³ M)” with values 1.0, 2.0, 3.0…',
        'Data points connected dot-to-dot with straight segments',
        '1/t values plotted as decimals such as 0.0213 s⁻¹'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Rule 6: do not connect the points — draw a smooth trend line. The others follow rules 7–9.'
    },
    {
      q: 'According to the manual, what is the minimum number of points a chemist should use to define a line?',
      type: 'fillblank',
      correct: ['3', 'three'],
      difficulty: 'E',
      explanation: 'Mathematically 2 points make a line, but the manual says chemists need at least 3 — and 5 is better.'
    },
    {
      q: 'True or false: If no plotting direction is given, the variable you measure (dependent) goes on the x-axis.',
      type: 'tf',
      correct: 1,
      difficulty: 'E',
      explanation: 'False. The independent variable (what you set) goes on x; the dependent variable (what you measure) goes on y.'
    },
    {
      q: 'Two points on a best-fit line are (0.00310 K⁻¹, −3.20) and (0.00340 K⁻¹, −5.00). What is the slope?',
      type: 'math',
      correct: -6000,
      unit: 'K',
      tolerance: 0.02,
      difficulty: 'M',
      hint: 'slope = Δy / Δx = (y₂ − y₁)/(x₂ − x₁).',
      explanation: 'm = Δy/Δx\n= (−5.00 − (−3.20)) / (0.00340 − 0.00310)\n= (−1.80) / (0.000300)\n= −6.00 × 10³ K\n(This is exactly the kind of slope you get from the Exp 3 Arrhenius plot; Eₐ = −slope × R.)'
    },
    {
      q: 'A thermometer is marked every 1 °C and the mercury sits between 24 and 25 °C, a bit closer to 24. How should the temperature be recorded?',
      type: 'mcq',
      choices: ['24 °C', '24.3 °C', '24.33 °C', '25 °C'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Record all certain digits plus one estimated digit between the finest marks: 24.3 °C. (Exp 2, Part B step 2.)'
    },
    {
      q: 'Explain why the steps that generate NO₂ in Exp 1 are performed in a fume hood, and name two other pieces of PPE you must wear during them.',
      type: 'short',
      answer: 'Copper reacting with nitric acid gives off NO₂, a reddish-brown toxic gas. The hood pulls that gas away from the room so it is not inhaled. Because 8 M HNO₃ and 8 M H₂SO₄ are corrosive, you must also wear goggles, a lab coat/apron, closed shoes, and gloves.',
      keyPoints: [
        'NO₂ is a toxic (reddish-brown) gas produced by Cu + HNO₃',
        'The hood ventilates/removes the gas — make sure it is on and drawing',
        'Goggles (everyone, always)',
        'Gloves and lab coat/apron because the acids are concentrated and corrosive'
      ],
      difficulty: 'E',
      explanation: 'This is the exact “Why are most steps done in a hood?” question from the Exp 1 report sheet.'
    },
    {
      q: 'List four safety items you had to locate on your Week-1 lab map and state when you would use each.',
      type: 'short',
      answer: 'Eye wash / safety shower — flush chemicals from eyes or body for ≥15 min. Fire extinguisher — put out a small fire. Fire blanket — smother burning clothing. First-aid box — minor cuts and burns. (Also: exits & fire-escape route, fire alarm boxes, broken-glass container, electrical power cut-off.)',
      keyPoints: [
        'Names at least four of the nine items from p. 5',
        'Gives a correct use for each',
        'Mentions flushing ≥ 15 minutes for eye wash/shower',
        'Knows to report every accident to the instructor'
      ],
      difficulty: 'E',
      explanation: 'The nine items on p. 5: shower & eye wash, extinguisher, fire blanket, exits, fire-escape route, alarm boxes, broken-glass container, power cut-off, first-aid box.'
    },
    {
      q: 'A student’s Exp 9 graph has pH on the x-axis, no units, and a line connecting every data point. Describe three corrections.',
      type: 'short',
      answer: 'The directions say plot pH versus volume of NaOH, so pH goes on the y-axis and volume (mL) on the x-axis. Each axis must be labeled with the quantity and units (Volume of NaOH added (mL); pH), with an even numbered scale. Instead of connecting the dots, draw a smooth curve through the points (a smooth S-shaped titration curve) and give the graph a title.',
      keyPoints: [
        'Swap axes: pH on y, volume of NaOH on x (“A versus B” rule)',
        'Label axes with quantity and units, even scale',
        'Smooth trend curve, not dot-to-dot',
        'Add a title'
      ],
      difficulty: 'M',
      explanation: 'Graphing Basics rules 2, 6 and 7.'
    },
    {
      q: 'Essay: Choose any one experiment from this semester. Describe the specific hazards of its chemicals and procedure, the safety precautions taken to control each hazard, and how its waste was disposed of. (This mirrors the “discuss the safety procedures” section of the Week-11 paper.)',
      type: 'essay',
      answer: 'Example (Exp 1, Synthesis of a Copper Compound): The lab uses 8 M HNO₃ and 8 M H₂SO₄, which are corrosive, and the reaction of copper with nitric acid releases toxic reddish-brown NO₂ gas. Acetone is flammable. Precautions: steps 4–9 are done in a working fume hood while wearing gloves, goggles and a lab coat; nitric acid is added in small 3 mL portions so the NO₂ evolution stays controlled; the hot beaker is moved with beaker tongs and cooled before H₂SO₄ is added slowly with stirring; acetone is added only after the solution is cooled in an ice bath, away from flames; the acidic crystals are not touched with bare hands and are air-dried (not oven-dried). Waste: the acetone/acid wash goes into the labeled waste bottle and the crystals go into the “copper sulfate” container — nothing goes down the drain.',
      keyPoints: [
        'Names the real hazards (corrosive acids/bases, toxic gas, flammable solvent, hot glassware, etc.)',
        'Matches each hazard to a specific precaution (hood, gloves/goggles, slow addition, tongs, ice bath, wafting…)',
        'Correct waste disposal per the manual (labeled container, no drain unless told)',
        'Mentions general rules (goggles for all, acid to water, never heat sealed containers, report accidents)',
        'Written in complete, organized sentences'
      ],
      difficulty: 'M',
      explanation: 'Any experiment works if hazards → precautions → disposal are specific to it. See each experiment’s “Safety & waste” notes in this dashboard.'
    }
  ])
};
