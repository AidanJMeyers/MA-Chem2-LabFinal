import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip } from '../components/Visual.jsx';
import { TitrationCurve } from '../components/Diagrams.jsx';

// Indicator ranges vs. the KHP equivalence-point pH (~9)
function IndicatorRanges({ maxWidth = 560 }) {
  const X = (p) => 120 + (p / 14) * 420;
  const inds = [
    { n: 'Methyl orange', a: 3.1, b: 4.4, c1: '#ef4444', c2: '#facc15' },
    { n: 'Methyl red', a: 4.4, b: 6.2, c1: '#ef4444', c2: '#facc15' },
    { n: 'Bromothymol blue', a: 6.0, b: 7.6, c1: '#facc15', c2: '#3b82f6' },
    { n: 'Phenolphthalein', a: 8.2, b: 10.0, c1: '#f8fafc', c2: '#ec4899' }
  ];
  return (
    <svg viewBox="0 0 560 190" width="100%" style={{ maxWidth }} role="img" aria-label="Indicator color-change ranges compared with the equivalence point">
      {[0, 2, 4, 6, 8, 10, 12, 14].map((p) => (
        <g key={p}>
          <line x1={X(p)} x2={X(p)} y1="20" y2="150" stroke="#e2e8f0" />
          <text x={X(p)} y="166" fontSize="10" textAnchor="middle" fill="#334155">{p}</text>
        </g>
      ))}
      <text x={X(7)} y="182" fontSize="10" textAnchor="middle" fill="#334155">pH</text>
      {inds.map((d, i) => (
        <g key={d.n}>
          <text x="112" y={40 + i * 30} fontSize="11" textAnchor="end" fill="#334155">{d.n}</text>
          <defs>
            <linearGradient id={`ig${i}`} x1="0" x2="1">
              <stop offset="0" stopColor={d.c1} />
              <stop offset="1" stopColor={d.c2} />
            </linearGradient>
          </defs>
          <rect x={X(d.a)} y={28 + i * 30} width={X(d.b) - X(d.a)} height="16" rx="4" fill={`url(#ig${i})`} stroke="#94a3b8" />
        </g>
      ))}
      <rect x={X(8.6)} y="18" width={X(9.3) - X(8.6)} height="136" fill="#e11d48" opacity="0.15" />
      <line x1={X(8.96)} x2={X(8.96)} y1="18" y2="154" stroke="#e11d48" strokeWidth="2" strokeDasharray="5 3" />
      <text x={X(8.96) + 4} y="152" fontSize="10" fill="#e11d48" fontWeight="700">equivalence pH ≈ 9</text>
    </svg>
  );
}

export default {
  id: 9,
  label: 'Exp 9',
  longLabel: 'Experiment 9',
  pages: '66–74',
  title: 'An Acid–Base Titration Curve (KHP + NaOH)',
  subtitle: 'Standardizing NaOH with KHP, reading the equivalence and half-equivalence points, pKₐ and Kₐ from the curve, indicator choice.',
  objective:
    'To titrate a weighed sample of the weak monoprotic acid potassium hydrogen phthalate (KHP) with NaOH while recording pH, and use the titration curve to (1) standardize the NaOH (find its exact molarity from the equivalence point), (2) choose a suitable indicator, and (3) determine pKₐ and Kₐ of KHP from the half-equivalence point.',
  blocks: [
    {
      id: 'why-standardize',
      title: 'Why NaOH must be standardized — and why KHP',
      subtitle: 'Standardization with a primary standard',
      images: [],
      content: (
        <>
          <p>
            You cannot make an accurately known NaOH solution by weighing NaOH pellets. Solid NaOH is <b>hygroscopic</b> — it pulls water
            out of the air — so part of the mass you weigh is unknown water. (NaOH solutions also absorb CO₂, which converts some OH⁻ to
            carbonate.) Instead, you determine the NaOH concentration by titrating it against an exactly known number of moles of an acid.
            This process is called <b>standardization</b>.
          </p>
          <p>
            <b>Potassium hydrogen phthalate</b> (KHC₈H₄O₄, "KHP", M = 204.22 g/mol) is the classic primary standard: it is a stable,
            non-hygroscopic solid of high purity and high molar mass (so weighing errors are small), and it is <b>monoprotic</b> — each
            HC₈H₄O₄⁻ ion reacts with exactly one OH⁻. In solution it exists as K⁺ and HC₈H₄O₄⁻; K⁺ is a spectator.
          </p>
          <Eq label="ionization">HC₈H₄O₄⁻(aq) + H₂O(l) ⇌ H₃O⁺(aq) + C₈H₄O₄²⁻(aq)</Eq>
          <Eq label="titration reaction">KHC₈H₄O₄(aq) + NaOH(aq) → KNaC₈H₄O₄(aq) + H₂O(l)</Eq>
          <Eq label="net ionic">HC₈H₄O₄⁻(aq) + OH⁻(aq) → C₈H₄O₄²⁻(aq) + H₂O(l)    (1 : 1)</Eq>
          <Worked
            title="Report Q2 — mass of KHP that needs 25 mL of 0.10 M NaOH"
            steps={[
              'mol NaOH = 0.025 L × 0.10 mol/L = 2.5 × 10⁻³ mol',
              'mol KHP = mol NaOH (1 : 1) = 2.5 × 10⁻³ mol',
              'g KHP = 2.5 × 10⁻³ mol × 204.22 g/mol = 0.51 g'
            ]}
            answer="≈ 0.51 g KHP"
          />
          <Callout kind="warn" title="Manual wording to correct">
            The manual says "hydroscopic" — the correct term is <b>hygroscopic</b>. The report objective says "titrating a strong base … with a
            weak acid"; in the procedure the NaOH is actually added from the burette <i>to</i> the KHP (the acid is the titrated analyte).
          </Callout>
        </>
      )
    },
    {
      id: 'procedure',
      title: 'Procedure & technique: building the curve point by point',
      subtitle: 'Burette, stir bar, pH electrode, 1 mL → 0.2 mL → 1 mL',
      images: [],
      content: (
        <>
          <p>
            A 50-mL burette is filled with ~0.1 M NaOH. KHP is weighed by difference on weighing paper, poured into a clean 150-mL beaker,
            dissolved in ~50 mL distilled water, and stirred with a stir bar. The pH electrodes are immersed (clamped so they don't touch
            the beaker or the stir bar), the initial burette reading and initial pH are recorded, and NaOH is added in portions, recording
            the burette reading and pH after each one.
          </p>
          <Table
            headers={['Step', 'Why']}
            rows={[
              ['Record the initial pH before any NaOH', 'Gives the starting point of the curve, which you later compare with the pH calculated from Kₐ'],
              ['~1 mL portions at first', 'pH changes slowly in the buffer region; big steps are fine'],
              ['Switch to ~0.2 mL when pH jumps > 0.3 units per addition', 'Near the equivalence point the pH rises steeply; small increments are needed to locate the steep center accurately'],
              ['Back to ~1 mL once the change is again ~0.3 units', 'Past equivalence the curve flattens again'],
              ['Continue until pH levels off at ~11.5–12', 'Captures the whole curve so the equivalence point is clearly bracketed'],
              ['Keep stirring', 'pH drifts until the solution is homogeneous'],
              ['Repeat with a second KHP sample', 'Two trials give a mean NaOH molarity and mean pKₐ (check precision)']
            ]}
          />
          <Callout kind="tip" title="Why the volume of water doesn't need to be exact (report question)">
            The titration counts <b>moles</b> of KHP, which are fixed by the mass you weighed. Adding more or less water changes the
            concentration but not the number of moles, so the volume of NaOH needed to reach equivalence is the same.
          </Callout>
          <Callout kind="warn" title="Safety & waste">
            NaOH is caustic — goggles, rinse spills with water. Rinse and fill the burette with NaOH (not water) so the titrant isn't diluted,
            and remove the air bubble from the tip. Dispose of solutions as instructed; rinse the electrode with distilled water and store it wet.
          </Callout>
        </>
      )
    },
    {
      id: 'curve-anatomy',
      title: 'Anatomy of a weak acid – strong base titration curve',
      subtitle: 'Initial pH, buffer region, equivalence point, excess base',
      images: [],
      content: (
        <>
          <Figure caption="KHP titrated with 0.10 M NaOH (pKₐ ≈ 5.4, equivalence ≈ 25 mL). Equivalence pH > 7 because the product phthalate is a weak base.">
            <TitrationCurve pKa={5.4} veq={25} />
          </Figure>
          <Table
            headers={['Region', 'What is in the beaker', 'How to calculate pH']}
            rows={[
              ['Start (0 mL)', 'Weak acid HP⁻ only', '[H₃O⁺] = √(Kₐ·C)'],
              ['Buffer region (before equivalence)', 'HP⁻ + P²⁻ (a buffer!)', 'Henderson–Hasselbalch: pH = pKₐ + log(P²⁻/HP⁻)'],
              ['Half-equivalence (½ Vₑq)', 'HP⁻ = P²⁻', 'pH = pKₐ'],
              ['Equivalence point', 'P²⁻ only (all acid converted)', 'Weak base: [OH⁻] = √(Kb·C); pH ≈ 9 (> 7)'],
              ['After equivalence', 'P²⁻ + excess OH⁻', 'pH from excess OH⁻; levels off near 12']
            ]}
          />
          <p className="text-sm">
            <b>Locating the equivalence point</b>: it is the center (inflection point) of the steep vertical section — where ΔpH/ΔV is
            largest. Draw the curve smoothly through the points, find the midpoint of the vertical rise, and drop a line to the volume axis.
          </p>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Weak acid + strong base → equivalence pH <b>above 7</b>; strong acid + strong base → exactly 7.</li>
            <li>The flat buffer region is why the curve can give pKₐ.</li>
            <li>Plot pH (y-axis) vs. volume of NaOH added (x-axis) with appropriately scaled axes.</li>
          </ul>
        </>
      )
    },
    {
      id: 'half-equivalence',
      title: 'Half-equivalence point: pH = pKₐ',
      subtitle: 'The Henderson–Hasselbalch shortcut',
      images: [
        { src: 'ch09_titration/09a_halfway_point_p67.png', alt: 'Explanation that [acid] equals [base] halfway to the equivalence point so pH equals pKa, manual p. 67', caption: 'Halfway point derivation, manual p. 67' }
      ],
      content: (
        <>
          <p>
            Between the start and the equivalence point, every portion of NaOH converts some weak acid (HP⁻) into its conjugate base (P²⁻),
            so the beaker is a buffer and Henderson–Hasselbalch applies. Halfway to equivalence, exactly half the acid has been converted,
            so moles of acid = moles of conjugate base. The log term becomes log 1 = 0.
          </p>
          <Eq>pH = pKₐ + log([base]/[acid])   →   at ½ Vₑq: [base] = [acid], log 1 = 0   →   pH = pKₐ</Eq>
          <Eq>Kₐ = 10⁻ᵖᴷᵃ        Kb (of P²⁻) = Kw / Kₐ</Eq>
          <Worked
            title="Reading pKₐ from the graph"
            steps={[
              'Equivalence volume from the curve: Vₑq = 25.40 mL',
              'Half-equivalence volume: 25.40 / 2 = 12.70 mL',
              'Read the pH on the curve at 12.70 mL: pH = 5.40 → pKₐ = 5.40',
              'Kₐ = 10⁻⁵·⁴⁰ = 4.0 × 10⁻⁶  (literature pKₐ₂ of phthalic acid ≈ 5.4, Kₐ ≈ 3.9 × 10⁻⁶)'
            ]}
            answer="pKₐ = 5.40, Kₐ = 4.0 × 10⁻⁶"
          />
          <Callout kind="info" title="Why this point works even if you don't know the concentration">
            Only the <i>ratio</i> of base to acid matters, and that ratio is exactly 1 at half-equivalence no matter how much KHP you weighed
            or how much water you added.
          </Callout>
        </>
      )
    },
    {
      id: 'calculations',
      title: 'All the report calculations — one complete worked data set',
      subtitle: 'Molarity of NaOH, pKₐ, Kₐ, initial pH, Kb',
      images: [
        { src: 'ch09_titration/09b_results_tables_p71.png', alt: 'Report tables for equivalence point volume and pH, NaOH molarity, half-way point and pKa, manual p. 71', caption: 'Result tables, manual p. 71' }
      ],
      content: (
        <>
          <p>Sample data: 0.5210 g KHP dissolved in ~50 mL water; equivalence at 25.40 mL NaOH; pH 5.40 at 12.70 mL.</p>
          <Worked
            title="Q3 — molarity of NaOH"
            steps={[
              'mol KHP = 0.5210 g ÷ 204.22 g/mol = 2.551 × 10⁻³ mol',
              'mol NaOH at equivalence = mol KHP = 2.551 × 10⁻³ mol',
              'M(NaOH) = 2.551 × 10⁻³ mol ÷ 0.02540 L = 0.1004 M',
              'Repeat for sample 2 and average the two molarities'
            ]}
            answer="M(NaOH) = 0.1004 M"
          />
          <Worked
            title="Q4 — mean pKₐ and Kₐ"
            steps={[
              'Sample 1 pKₐ = 5.38, sample 2 pKₐ = 5.42 → mean = 5.40',
              'Kₐ = 10⁻⁵·⁴⁰ = 3.98 × 10⁻⁶'
            ]}
            answer="Kₐ ≈ 4.0 × 10⁻⁶"
          />
          <Worked
            title="Q5 — calculated initial pH (compare with measured)"
            steps={[
              '[HP⁻]₀ = 2.551 × 10⁻³ mol ÷ 0.0500 L = 0.0510 M',
              'x = [H₃O⁺] = √(Kₐ·C) = √(3.98 × 10⁻⁶ × 0.0510) = √(2.03 × 10⁻⁷) = 4.51 × 10⁻⁴ M',
              'pH = −log(4.51 × 10⁻⁴) = 3.35'
            ]}
            answer="Calculated initial pH ≈ 3.35"
          />
          <Callout kind="info" title="Why the measured initial pH is usually higher (~4.0)">
            The calculation treats HP⁻ as a simple weak acid, but hydrogen phthalate is <b>amphiprotic</b> — it can also accept a proton
            to re-form phthalic acid (H₂P, pKₐ₁ ≈ 2.9). That competing reaction consumes some H₃O⁺, so a ~0.05 M KHP solution actually reads
            about pH 4.0 (it is used as a pH 4.00 calibration buffer). Expect your measured value to be above the simple calculation.
          </Callout>
          <Worked
            title="Q6 — Kb of the phthalate ion C₈H₄O₄²⁻"
            steps={['Kb = Kw / Kₐ = 1.0 × 10⁻¹⁴ / 3.98 × 10⁻⁶ = 2.5 × 10⁻⁹']}
            answer="Kb ≈ 2.5 × 10⁻⁹"
          />
          <Worked
            title="Bonus — expected pH at the equivalence point"
            steps={[
              'At equivalence all KHP → P²⁻: 2.551 × 10⁻³ mol in (50.0 + 25.4) mL = 0.0754 L → [P²⁻] = 0.0338 M',
              '[OH⁻] = √(Kb·C) = √(2.5 × 10⁻⁹ × 0.0338) = 9.2 × 10⁻⁶ M → pOH = 5.04',
              'pH = 14.00 − 5.04 = 8.96'
            ]}
            answer="pH at equivalence ≈ 9.0 (basic)"
          />
        </>
      )
    },
    {
      id: 'indicator-errors',
      title: 'Choosing an indicator, sources of error & improvements',
      subtitle: 'Phenolphthalein matches a pH ≈ 9 equivalence point',
      images: [],
      content: (
        <>
          <p>
            One goal of the curve is to choose an indicator for future (faster) titrations of the same kind. An indicator works when its
            color-change range falls on the <b>steep vertical part</b> of the curve, around the equivalence pH. For KHP + NaOH the equivalence
            pH is ≈ 9, so <b>phenolphthalein</b> (colorless → pink, pH 8.2–10.0) is the right choice. Methyl orange or methyl red would change
            color far too early, in the buffer region.
          </p>
          <Figure caption="Only phenolphthalein's range overlaps the equivalence pH of this titration.">
            <IndicatorRanges />
          </Figure>
          <Table
            headers={['Source of error', 'Effect on results']}
            rows={[
              ['Burette not rinsed with NaOH (water left inside)', 'NaOH diluted → larger Vₑq → calculated M(NaOH) too low'],
              ['Air bubble in burette tip that dislodges', 'Recorded volume too large'],
              ['KHP spilled during transfer / not all dissolved', 'Fewer moles than weighed → M(NaOH) too high'],
              ['pH meter not calibrated / electrode touching stir bar', 'Wrong pH values, wrong pKₐ'],
              ['Additions too large near equivalence', 'Steep region poorly defined → Vₑq and therefore pKₐ uncertain'],
              ['Not waiting for pH to stabilize (poor stirring)', 'Readings lag behind the true pH']
            ]}
          />
          <Callout kind="tip" title="Improvement question — a thoughtful answer">
            Use smaller increments (0.05–0.10 mL) in the steep region, calibrate the meter with pH 4, 7 and 10 buffers, run a third trial,
            and locate the equivalence point mathematically (first-derivative plot of ΔpH/ΔV vs. V) instead of by eye.
          </Callout>
          <ExamTip>
            Expect to: label a titration curve (initial pH, buffer region, half-equivalence = pKₐ, equivalence, excess base); explain why the
            equivalence pH is above 7; calculate NaOH molarity from grams of KHP and Vₑq; get Kₐ from the half-equivalence pH; compute
            Kb = Kw/Kₐ; pick an indicator; and explain why NaOH must be standardized (hygroscopic) and why the water volume needn't be exact.
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Titration curve', def: 'Graph of pH (y) vs. volume of titrant added (x).' },
      { term: 'Standardization', def: 'Finding the exact molarity of a solution by titrating it against an accurately known amount of another substance.', tag: 'key', tagColor: 'green' },
      { term: 'Primary standard', def: 'Pure, stable, non-hygroscopic solid of high molar mass used to standardize (KHP).' },
      { term: 'KHP', def: 'Potassium hydrogen phthalate, KHC₈H₄O₄, 204.22 g/mol, weak monoprotic acid (HP⁻, pKₐ ≈ 5.4).' },
      { term: 'Hygroscopic', def: 'Absorbs water from the air — why solid NaOH cannot be weighed accurately.', tag: 'why', tagColor: 'amber' },
      { term: 'Equivalence point', def: 'Moles of OH⁻ added = moles of acid originally present; center of the steep rise.' },
      { term: 'Endpoint', def: 'Where an indicator changes color; should match the equivalence point.' },
      { term: 'Half-equivalence point', def: 'Half the acid neutralized; [acid] = [conj. base] so pH = pKₐ.', tag: 'key', tagColor: 'green' },
      { term: 'Buffer region', def: 'Flat part of the curve before equivalence where HP⁻ and P²⁻ coexist.' },
      { term: 'Monoprotic', def: 'Donates one H⁺ per formula unit → 1 : 1 with NaOH.' },
      { term: 'Indicator', def: 'Weak acid dye whose color changes over ~2 pH units; choose one whose range brackets the equivalence pH.' }
    ],
    laws: [
      { name: 'Titration stoichiometry', desc: 'mol NaOH at equivalence = mol KHP = mass ÷ 204.22 g/mol; M(NaOH) = mol ÷ Vₑq(L).' },
      { name: 'Henderson–Hasselbalch', desc: 'pH = pKₐ + log([base]/[acid]); at ½Vₑq, pH = pKₐ.' },
      { name: 'Conjugate constants', desc: 'Kₐ·Kb = Kw = 1.0 × 10⁻¹⁴ → Kb(P²⁻) = Kw/Kₐ.' },
      { name: 'Weak acid initial pH', desc: '[H₃O⁺] = √(Kₐ·C).' },
      { name: 'Equivalence pH', desc: 'Weak acid + strong base → conjugate base present → pH > 7.' }
    ],
    methods: [
      { name: 'Grams KHP needed', expand: 'V × M → mol → × 204.22', desc: '0.025 L × 0.10 M = 2.5 × 10⁻³ mol → 0.51 g.' },
      { name: 'Find Vₑq', expand: 'steepest point', desc: 'Midpoint of the vertical rise (or max ΔpH/ΔV).' },
      { name: 'Find pKₐ', expand: 'halve Vₑq, read pH', desc: 'Go to Vₑq/2 on the x-axis, read pH on the curve = pKₐ; Kₐ = 10⁻ᵖᴷᵃ.' },
      { name: 'Add NaOH smartly', expand: '1 → 0.2 → 1 mL', desc: 'Switch to small increments when ΔpH > 0.3 per addition; titrate to pH ≈ 11.5–12.' }
    ],
    diagrams: [
      { title: 'KHP titration curve', visual: <TitrationCurve pKa={5.4} veq={25} maxWidth={440} />, caption: 'Half-equivalence pH = pKₐ; equivalence pH ≈ 9.' },
      { title: 'Indicator selection', visual: <IndicatorRanges maxWidth={440} />, caption: 'Phenolphthalein (8.2–10) brackets the equivalence pH.' }
    ]
  },
  questions: [
    {
      q: 'Why can’t an NaOH solution of accurately known concentration be prepared simply by weighing solid NaOH?',
      type: 'mcq',
      choices: [
        'NaOH is too expensive to weigh accurately',
        'Solid NaOH is hygroscopic — it absorbs water (and CO₂) from the air, so the weighed mass is not all NaOH',
        'NaOH does not dissolve completely in water',
        'NaOH reacts with the balance pan'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Part of the measured mass is absorbed water, so the moles of NaOH are unknown. The solution must be standardized against a primary standard such as KHP.'
    },
    {
      q: 'At the half-equivalence point of the KHP titration:',
      type: 'mcq',
      choices: [
        'pH = 7.00',
        'All of the KHP has reacted',
        'pH = pKₐ because [HC₈H₄O₄⁻] = [C₈H₄O₄²⁻]',
        'pH = pKb'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Half the acid has been converted to its conjugate base, so the ratio is 1 and log 1 = 0 in Henderson–Hasselbalch → pH = pKₐ.'
    },
    {
      q: 'Why is the pH at the equivalence point of the KHP–NaOH titration greater than 7?',
      type: 'mcq',
      choices: [
        'Excess NaOH is present at the equivalence point',
        'K⁺ ions are basic',
        'KHP is a strong acid',
        'All the acid has been converted to phthalate (C₈H₄O₄²⁻), a weak base that hydrolyzes to produce OH⁻'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'C₈H₄O₄²⁻ + H₂O ⇌ HC₈H₄O₄⁻ + OH⁻ (Kb = Kw/Kₐ ≈ 2.5 × 10⁻⁹) gives pH ≈ 9. There is no excess NaOH exactly at equivalence.'
    },
    {
      q: 'Which indicator would be best for future titrations of KHP with NaOH?',
      type: 'mcq',
      choices: ['Phenolphthalein (pH 8.2–10.0)', 'Methyl orange (pH 3.1–4.4)', 'Methyl red (pH 4.4–6.2)', 'Bromothymol blue (pH 6.0–7.6)'],
      correct: 0,
      difficulty: 'M',
      explanation: 'The indicator’s color-change range must fall on the steep part of the curve around the equivalence pH (~9). Only phenolphthalein does.'
    },
    {
      q: 'Why does the volume of distilled water used to dissolve the KHP not need to be measured exactly?',
      type: 'mcq',
      choices: [
        'Water does not affect pH',
        'The titration depends on the moles of KHP (fixed by its mass), not its concentration',
        'The pH meter corrects for volume automatically',
        'Excess water evaporates during the titration'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Moles of KHP = mass/molar mass regardless of the water volume, so the moles of NaOH needed (and Vₑq) are unchanged.'
    },
    {
      q: 'Why are NaOH additions reduced to about 0.2 mL when the pH begins changing by more than 0.3 units per addition?',
      type: 'mcq',
      choices: [
        'To save NaOH',
        'Because the burette cannot deliver more near the end',
        'To prevent the solution from overheating',
        'The pH changes steeply near equivalence, so small increments are needed to define the steep region and locate the equivalence point precisely'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Large additions would jump over the vertical section, leaving the equivalence volume (and therefore the half-equivalence volume and pKₐ) poorly determined.'
    },
    {
      q: 'The region of the titration curve before the equivalence point where the pH changes slowly is called the buffer region because:',
      type: 'mcq',
      choices: [
        'Both the weak acid (HP⁻) and its conjugate base (P²⁻) are present',
        'Only NaOH is present',
        'The solution is neutral',
        'The indicator changes color there'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Each portion of OH⁻ converts HP⁻ to P²⁻, creating a weak acid/conjugate base mixture that resists pH change.'
    },
    {
      q: 'A student forgets to rinse the burette with NaOH, leaving water inside. How does this affect the calculated molarity of NaOH?',
      type: 'mcq',
      choices: [
        'No effect',
        'Too high, because less NaOH volume is needed',
        'Too low, because the diluted NaOH requires a larger volume to reach equivalence',
        'Too high, because the KHP is diluted'
      ],
      correct: 2,
      difficulty: 'H',
      explanation: 'Water dilutes the titrant, so more mL are needed. M = mol KHP ÷ Vₑq; a larger Vₑq gives a lower calculated molarity.'
    },
    {
      q: 'Which property makes KHP a good primary standard?',
      type: 'mcq',
      choices: [
        'It is a strong acid',
        'It is a stable, non-hygroscopic, high-purity solid with a high molar mass and one acidic proton',
        'It is colored, so no indicator is needed',
        'It is very soluble in oil'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'An accurately weighable, pure, monoprotic solid with a high molar mass minimizes weighing error and has simple 1 : 1 stoichiometry.'
    },
    {
      q: 'What mass of KHP (204.22 g/mol) will require 25.00 mL of 0.100 M NaOH to reach the equivalence point?',
      type: 'math',
      correct: 0.511,
      tolerance: 0.02,
      unit: 'g',
      hint: 'mol NaOH = V × M; KHP reacts 1 : 1; multiply by molar mass.',
      difficulty: 'E',
      explanation: 'mol NaOH = 0.02500 L × 0.100 mol/L = 2.500 × 10⁻³ mol\nmol KHP = 2.500 × 10⁻³ mol (1 : 1)\nmass = 2.500 × 10⁻³ mol × 204.22 g/mol = 0.511 g'
    },
    {
      q: 'A 0.4950 g sample of KHP requires 23.85 mL of NaOH to reach the equivalence point. What is the molarity of the NaOH?',
      type: 'math',
      correct: 0.1016,
      tolerance: 0.01,
      unit: 'M',
      hint: 'mol KHP = mass ÷ 204.22; that equals mol NaOH; divide by Vₑq in liters.',
      difficulty: 'M',
      explanation: 'mol KHP = 0.4950 g ÷ 204.22 g/mol = 2.424 × 10⁻³ mol\nmol NaOH = 2.424 × 10⁻³ mol\nM = 2.424 × 10⁻³ mol ÷ 0.02385 L = 0.1016 M'
    },
    {
      q: 'The equivalence point of a KHP titration is at 24.60 mL. The pH at 12.30 mL is 5.38. Calculate Kₐ of KHP.',
      type: 'math',
      correct: 4.17e-6,
      tolerance: 0.03,
      unit: '(unitless)',
      hint: '12.30 mL is half of 24.60 mL — so the pH there equals pKₐ.',
      difficulty: 'M',
      explanation: '12.30 mL = ½ × 24.60 mL → half-equivalence point → pKₐ = pH = 5.38\nKₐ = 10⁻⁵·³⁸ = 4.17 × 10⁻⁶'
    },
    {
      q: 'Using Kₐ = 3.9 × 10⁻⁶ for KHP, calculate Kb for the phthalate ion, C₈H₄O₄²⁻.',
      type: 'math',
      correct: 2.56e-9,
      tolerance: 0.03,
      unit: '(unitless)',
      hint: 'Kₐ × Kb = Kw = 1.0 × 10⁻¹⁴',
      difficulty: 'E',
      explanation: 'Kb = Kw / Kₐ = 1.0 × 10⁻¹⁴ / 3.9 × 10⁻⁶ = 2.6 × 10⁻⁹'
    },
    {
      q: 'A KHP solution is 0.050 M. Using Kₐ = 3.9 × 10⁻⁶ and treating HP⁻ as a simple weak acid, calculate the initial pH (before any NaOH is added).',
      type: 'math',
      correct: 3.35,
      tolerance: 0.01,
      unit: 'pH units',
      hint: '[H₃O⁺] = √(Kₐ × C)',
      difficulty: 'M',
      explanation: '[H₃O⁺] = √(3.9 × 10⁻⁶ × 0.050) = √(1.95 × 10⁻⁷) = 4.42 × 10⁻⁴ M\npH = −log(4.42 × 10⁻⁴) = 3.35\n(Measured values are usually ~4.0 because HP⁻ is amphiprotic.)'
    },
    {
      q: 'True or False: Halfway to the equivalence point, half of the NaOH in the burette has been used.',
      type: 'tf',
      correct: 1,
      difficulty: 'M',
      explanation: 'False. "Halfway" means half of the NaOH needed to reach equivalence (½ Vₑq) has been added — so half the weak acid has been converted to its conjugate base. It has nothing to do with how much is in the burette.'
    },
    {
      q: 'What three goals does the titration curve in Experiment 9 accomplish? Briefly explain how each is obtained from the graph.',
      type: 'short',
      answer:
        '(1) Standardize the NaOH: read the equivalence volume (center of the steep rise); mol NaOH = mol KHP (mass ÷ 204.22 g/mol), so M = mol ÷ Vₑq. (2) Choose an indicator: read the pH at the equivalence point (~9) and pick an indicator whose color-change range brackets it — phenolphthalein. (3) Determine Kₐ: at half the equivalence volume, [acid] = [conjugate base], so pH = pKₐ; Kₐ = 10⁻ᵖᴷᵃ.',
      keyPoints: [
        'Standardize NaOH from Vₑq and moles of KHP',
        'Pick indicator matching the equivalence pH (phenolphthalein)',
        'pKₐ = pH at half-equivalence; Kₐ = 10⁻ᵖᴷᵃ'
      ],
      difficulty: 'M',
      explanation: 'This is the Objective of the Exp 9 report: "What type of information do we expect to get…?"'
    },
    {
      q: 'Sketch (describe) the titration curve of KHP with NaOH and identify its key regions and points.',
      type: 'short',
      answer:
        'The curve starts at a low pH (~3.3–4) — weak acid only. It rises gently through a fairly flat buffer region where HP⁻ and P²⁻ coexist; halfway to equivalence the pH equals pKₐ (~5.4). Near the equivalence point the pH rises steeply (vertical section); the equivalence point is the center of that rise, at pH ≈ 9 (above 7 because phthalate is a weak base). After equivalence the curve levels off near pH 12 as excess OH⁻ accumulates.',
      keyPoints: [
        'Low initial pH (weak acid)',
        'Buffer region; half-equivalence pH = pKₐ ≈ 5.4',
        'Steep rise; equivalence point at its center, pH ≈ 9 (> 7)',
        'Plateau near pH 12 from excess OH⁻'
      ],
      difficulty: 'E',
      explanation: 'Being able to label a curve is a near-certain final-exam item.'
    },
    {
      q: 'Your calculated initial pH (from Kₐ) is 3.35 but your measured initial pH is 4.0. Give two possible reasons and one change to the procedure that would improve the results.',
      type: 'short',
      answer:
        'Reasons: (1) The calculation treats hydrogen phthalate as a simple weak acid, but HP⁻ is amphiprotic and also accepts protons (re-forming H₂P), consuming H₃O⁺ and raising the pH (0.05 M KHP is actually a pH 4.00 standard buffer). (2) The pH meter may be miscalibrated or the Kₐ used (from your graph) may be off because the equivalence/half-equivalence point was poorly defined. Improvement: calibrate the meter with several buffer standards and add NaOH in smaller (0.05–0.1 mL) increments near equivalence, then use a ΔpH/ΔV plot to locate Vₑq.',
      keyPoints: [
        'Amphiprotic HP⁻ / simplified model',
        'Instrument calibration or graph-reading error',
        'A specific, sensible procedural improvement'
      ],
      difficulty: 'H',
      explanation: 'Mirrors report Q5 and the "What would you change to improve your results?" question.'
    },
    {
      q: 'ESSAY: Explain how a single pH titration curve of KHP with NaOH can be used to find both the concentration of the NaOH and the acid-dissociation constant of KHP. Include the balanced net ionic equation, why NaOH must be standardized, how the equivalence and half-equivalence points are located, the Henderson–Hasselbalch reasoning, and how you would choose an indicator.',
      type: 'essay',
      answer:
        'NaOH cannot be prepared at an exactly known concentration because the solid is hygroscopic and absorbs CO₂, so it is standardized against a weighed primary standard, KHP (KHC₈H₄O₄, 204.22 g/mol). The 1 : 1 reaction is HC₈H₄O₄⁻ + OH⁻ → C₈H₄O₄²⁻ + H₂O. NaOH is added from a burette while the pH is recorded, in 1-mL portions and then ~0.2 mL portions through the steep region, until the pH levels off near 12. Plotting pH vs. volume gives an S-shaped curve. The equivalence point is the center of the steep vertical section; there, moles of NaOH equal moles of KHP (mass ÷ 204.22), so M(NaOH) = mol KHP ÷ Vₑq. Because the product phthalate is a weak base, the equivalence pH is about 9, so an indicator such as phenolphthalein (8.2–10) is appropriate for future titrations. Before equivalence the solution contains both HP⁻ and P²⁻ — a buffer — so Henderson–Hasselbalch applies: pH = pKₐ + log([P²⁻]/[HP⁻]). At half the equivalence volume the two concentrations are equal, the log term is zero, and pH = pKₐ (≈ 5.4); Kₐ = 10⁻ᵖᴷᵃ ≈ 4 × 10⁻⁶. Thus one curve standardizes the base, identifies a suitable indicator, and yields the ionization constant of the weak acid.',
      keyPoints: [
        'Why standardize (hygroscopic NaOH) and why KHP (primary standard)',
        'Net ionic equation, 1 : 1 stoichiometry, M = mol KHP / Vₑq',
        'Equivalence point = center of steep rise; pH ≈ 9 > 7 because phthalate is basic',
        'Half-equivalence: H–H → pH = pKₐ; Kₐ = 10⁻ᵖᴷᵃ',
        'Indicator choice (phenolphthalein) matched to equivalence pH'
      ],
      difficulty: 'H',
      explanation: 'A complete essay connects procedure → graph → calculations → chemical reasoning, in complete sentences.'
    }
  ]
};
