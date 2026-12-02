import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip } from '../components/Visual.jsx';
import { BufferBars } from '../components/Diagrams.jsx';

// Degree of ionization of acetic acid vs. dilution (and the common-ion case)
function IonizationBars({ maxWidth = 480 }) {
  const rows = [
    { l: 'Sol 1 · 0.10 M', v: 1.34, c: '#0284c7' },
    { l: 'Sol 2 · 0.050 M', v: 1.90, c: '#0284c7' },
    { l: 'Sol 3 · 0.010 M', v: 4.15, c: '#0284c7' },
    { l: 'Sol 4 · + HCl', v: 0.036, c: '#e11d48' }
  ];
  return (
    <svg viewBox="0 0 480 210" width="100%" style={{ maxWidth }} role="img" aria-label="Degree of ionization of acetic acid">
      <text x="10" y="16" fontSize="12" fontWeight="700" fill="#334155">% ionization of acetic acid (Kₐ = 1.8 × 10⁻⁵)</text>
      {rows.map((r, i) => (
        <g key={i} transform={`translate(0,${32 + i * 42})`}>
          <text x="120" y="18" fontSize="11" textAnchor="end" fill="#334155">{r.l}</text>
          <rect x="130" y="4" width={Math.max(3, r.v * 70)} height="20" rx="3" fill={r.c} />
          <text x={136 + Math.max(3, r.v * 70)} y="18" fontSize="11" fill="#334155">{r.v}%</text>
        </g>
      ))}
      <text x="10" y="204" fontSize="10" fill="#64748b">Dilution ↑ % ionization (but pH still rises); a common ion (H₃O⁺ from HCl) suppresses it.</text>
    </svg>
  );
}

export default {
  id: 8,
  label: 'Exp 8',
  longLabel: 'Experiment 8',
  pages: '58–65',
  title: 'Equilibria with Weak Acids, Weak Bases & Buffers',
  subtitle: 'Degree of ionization and dilution, the common-ion effect, acetate and ammonia buffers, buffer capacity, Henderson–Hasselbalch.',
  objective:
    'To measure the pH of weak-acid, weak-base, salt and buffer solutions and compare them with calculated values, in order to see how dilution affects the degree of ionization of a weak acid, how a common ion suppresses ionization, and how a buffer resists pH change until its capacity is exceeded.',
  blocks: [
    {
      id: 'degree-ionization',
      title: 'Degree of ionization & the effect of dilution (Solutions 1–3)',
      subtitle: 'Degree of ionization = [H₃O⁺]eq / [HA]initial',
      images: [
        { src: 'ch08_buffers/08a_table61_solutions_p60.png', alt: 'Table of the 14 solutions prepared in Experiment 8, manual p. 60', caption: 'The 14 solutions (manual p. 60 — printed as "Table 6.1")' }
      ],
      content: (
        <>
          <p>
            The <b>degree of ionization</b> is the fraction of weak-acid molecules that actually react with water. You get [H₃O⁺] from the
            measured pH and divide by the <i>initial (diluted)</i> acid concentration. Le Chatelier explains the dilution trend: in
            HA + H₂O ⇌ H₃O⁺ + A⁻ there is one dissolved particle on the left and two on the right, so diluting shifts the equilibrium
            toward more ions. The <b>fraction</b> ionized goes up, even though [H₃O⁺] itself goes down and the pH rises.
          </p>
          <Eq>Degree of ionization = [H₃O⁺] / [HA]₀     (× 100% for percent ionization)</Eq>
          <Eq>Dilution: M₁V₁ = M₂V₂   (Sol 2: 0.10 M × 10.0 mL / 20.0 mL = 0.050 M · Sol 3: 0.10 M × 10.0 mL / 100.0 mL = 0.010 M)</Eq>
          <Table
            headers={['Solution', '[HC₂H₃O₂]₀', 'Calc. [H₃O⁺] (Kₐ = 1.8 × 10⁻⁵)', 'Calc. pH', 'Degree of ionization']}
            rows={[
              ['1 · 20.0 mL 0.10 M', '0.10 M', '1.34 × 10⁻³ M', '2.87', '0.0134 (1.3%)'],
              ['2 · 10.0 mL + 10.0 mL H₂O', '0.050 M', '9.49 × 10⁻⁴ M', '3.02', '0.0190 (1.9%)'],
              ['3 · 10.0 mL + 90.0 mL H₂O', '0.010 M', '4.15 × 10⁻⁴ M', '3.38', '0.0415 (4.2%)']
            ]}
          />
          <Worked
            title="Report Q1 with a measured pH — Solution 2 reads pH 3.05"
            steps={[
              'Diluted concentration: [HA]₀ = (0.10 M)(10.0 mL)/(20.0 mL) = 0.050 M',
              '[H₃O⁺] = 10⁻³·⁰⁵ = 8.91 × 10⁻⁴ M',
              'Degree of ionization = 8.91 × 10⁻⁴ / 0.050 = 0.0178 → 1.8%'
            ]}
            answer="Degree of ionization ≈ 0.018 (1.8%)"
          />
          <Figure caption="Percent ionization rises with dilution; a common ion collapses it.">
            <IonizationBars />
          </Figure>
          <Callout kind="tip" title="Answer to 'How does dilution affect degree of ionization?'">
            Dilution <b>increases</b> the degree (percent) of ionization of a weak acid, because the equilibrium shifts toward the side with
            more dissolved particles (ions). The pH still goes up because the total [H₃O⁺] decreases.
          </Callout>
        </>
      )
    },
    {
      id: 'common-ion',
      title: 'The common-ion effect (Solution 4: acetic acid + HCl)',
      subtitle: 'Adding H₃O⁺ suppresses acetic acid ionization',
      images: [],
      content: (
        <>
          <p>
            The <b>common-ion effect</b> is the shift of an equilibrium caused by adding an ion that is already part of it. Solution 4 mixes
            10.0 mL of 0.10 M acetic acid with 10.0 mL of 0.10 M HCl — both are diluted to 0.050 M. HCl is a strong acid, so it supplies
            0.050 M H₃O⁺ by itself. That H₃O⁺ is a product of the acetic acid equilibrium, so the equilibrium shifts <b>left</b> and acetic acid
            barely ionizes at all. The pH is set by HCl.
          </p>
          <Eq>CH₃COOH + H₂O ⇌ H₃O⁺ + CH₃COO⁻     ← shift left (H₃O⁺ added by HCl)</Eq>
          <Worked
            title="Report Q2 — expected pH of Solution 4"
            steps={[
              'After mixing (20.0 mL total): [HCl] = [HC₂H₃O₂] = 0.10 × 10.0/20.0 = 0.050 M',
              'HCl ionizes completely → [H₃O⁺] ≈ 0.050 M (acetic acid adds a negligible amount)',
              'pH = −log(0.050) = 1.30',
              'Acetic acid ionization: x = Kₐ[HA]/[H₃O⁺] = (1.8 × 10⁻⁵)(0.050)/(0.050) = 1.8 × 10⁻⁵ M → only 0.036% ionized (vs 1.9% in Solution 2)'
            ]}
            answer="pH ≈ 1.30 — hydrochloric acid determines the pH"
          />
          <Callout kind="info" title="Where else the common-ion effect appears">
            The manual also writes the cobalt equilibrium 4 Cl⁻ + [Co(H₂O)₆]²⁺ ⇌ [CoCl₄]²⁻ + 6 H₂O (blue with excess Cl⁻) — the same
            idea from Experiment 6. In Experiment 8 the common ion you actually test is H₃O⁺ (Solution 4) and, in a buffer, the conjugate
            base CH₃COO⁻ (Solution 5 has pH 4.74 instead of 2.87 because acetate suppresses the ionization).
          </Callout>
        </>
      )
    },
    {
      id: 'buffers-hh',
      title: 'How buffers work + the Henderson–Hasselbalch equation',
      subtitle: 'Weak acid + conjugate base (or weak base + conjugate acid)',
      images: [
        { src: 'ch08_buffers/08b_hh_equation_p59.png', alt: 'Henderson-Hasselbalch equation section, manual p. 59', caption: 'Henderson–Hasselbalch equation, manual p. 59' }
      ],
      content: (
        <>
          <p>
            A buffer resists pH change because it contains <b>both</b> a component that consumes added acid and a component that consumes
            added base. In the acetate buffer, acetate (CH₃COO⁻) reacts with any added H₃O⁺, and acetic acid reacts with any added OH⁻. Each
            reaction goes essentially to completion, so the added strong acid/base is converted into the buffer's own weak partner — and the
            pH depends only on the <i>ratio</i> of base to acid, which changes only a little.
          </p>
          <Eq label="add OH⁻">CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O    (acid ↓, base ↑ by moles of OH⁻ added)</Eq>
          <Eq label="add H₃O⁺">CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O    (base ↓, acid ↑ by moles of H₃O⁺ added)</Eq>
          <Eq note="pKₐ(acetic) = −log(1.8 × 10⁻⁵) = 4.74 · pKₐ(NH₄⁺) = 14.00 − 4.74 = 9.26">pH = pKₐ + log ( [base] / [acid] )</Eq>
          <Callout kind="tip" title="Use moles, not molarity, in the ratio">
            Both buffer components are in the same final volume, so the volume cancels: [base]/[acid] = mol base / mol acid. That is why
            diluting a buffer does not change its pH.
          </Callout>
          <Figure caption="A buffer barely moves; unbuffered water swings by several pH units (adding 0.01 mol HCl to 1 L water: pH 7 → 2).">
            <BufferBars />
          </Figure>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Best buffering when [base] ≈ [acid] (pH ≈ pKₐ); useful range ≈ pKₐ ± 1.</li>
            <li><b>Buffer capacity</b> = how much strong acid/base it can absorb before one component is used up.</li>
            <li>Blood is a buffer (H₂CO₃/HCO₃⁻) — small pH shifts impair its ability to carry O₂.</li>
          </ul>
        </>
      )
    },
    {
      id: 'acid-buffer',
      title: 'Acid buffer calculations (Solutions 5–8)',
      subtitle: 'HC₂H₃O₂ / NaC₂H₃O₂ — dilution, small base addition, capacity exceeded',
      images: [],
      content: (
        <>
          <p>
            Solution 5 is 50.0 mL of 0.10 M acetic acid + 50.0 mL of 0.10 M sodium acetate. A 10.0 mL portion of it contains
            <b> 0.50 mmol HC₂H₃O₂ and 0.50 mmol C₂H₃O₂⁻</b> (0.050 M × 10.0 mL each). Work every "addition" problem in millimoles: do the
            stoichiometry (limiting reagent) first, then Henderson–Hasselbalch — or, if a strong reagent is left over, calculate pH from the excess.
          </p>
          <Table
            headers={['Solution', 'What happens', 'mmol acid / base after', 'Calculated pH']}
            rows={[
              ['5 · buffer', 'equal moles acid & base', '0.50 / 0.50', '4.74 (= pKₐ)'],
              ['6 · +6 mL H₂O', 'both diluted equally — ratio unchanged', '0.50 / 0.50', '4.74'],
              ['7 · +1 mL 0.10 M NaOH (0.10 mmol)', 'OH⁻ converts 0.10 mmol acid → base', '0.40 / 0.60', '4.92'],
              ['8 · +6 mL 0.10 M NaOH (0.60 mmol)', 'OH⁻ exceeds the 0.50 mmol acid → capacity exceeded', '0 / 1.10, excess OH⁻ 0.10', '11.80']
            ]}
          />
          <Worked
            title="Solution 7 — small amount of base"
            steps={[
              'mmol OH⁻ added = 1.0 mL × 0.10 M = 0.10 mmol',
              'HC₂H₃O₂ + OH⁻ → C₂H₃O₂⁻ + H₂O: acid 0.50 − 0.10 = 0.40 mmol; base 0.50 + 0.10 = 0.60 mmol',
              'pH = 4.74 + log(0.60/0.40) = 4.74 + 0.18 = 4.92'
            ]}
            answer="pH ≈ 4.92 (changed only 0.18 units)"
          />
          <Worked
            title="Solution 8 — large amount of base (hint: limiting reagent)"
            steps={[
              'mmol OH⁻ = 6.0 mL × 0.10 M = 0.60 mmol; mmol HC₂H₃O₂ = 0.50 mmol → acetic acid is limiting',
              'All 0.50 mmol acid is consumed; excess OH⁻ = 0.60 − 0.50 = 0.10 mmol',
              'Total volume = 10.0 + 6.0 = 16.0 mL → [OH⁻] = 0.10 mmol / 16.0 mL = 6.25 × 10⁻³ M',
              'pOH = −log(6.25 × 10⁻³) = 2.20 → pH = 14.00 − 2.20 = 11.80 (acetate’s own basicity is negligible next to excess OH⁻)'
            ]}
            answer="pH ≈ 11.8 — the buffer capacity was exceeded"
          />
          <Callout kind="info" title="Report answers">
            <b>Should a buffer's pH change when diluted?</b> No (only very slightly) — both components dilute by the same factor, so the
            ratio [base]/[acid] and therefore the pH stay the same. <b>When a large quantity of base is added?</b> Yes — once the added
            OH⁻ exceeds the moles of weak acid, nothing is left to neutralize it, and the pH jumps (buffer capacity exceeded).
          </Callout>
        </>
      )
    },
    {
      id: 'weak-base',
      title: 'Weak base, its salt, and the base buffer (Solutions 9–14)',
      subtitle: 'NH₃ / NH₄NO₃ — Kₐ × Kb = Kw',
      images: [],
      content: (
        <>
          <p>
            Ammonia is a weak base (Kb = 1.8 × 10⁻⁵): NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. Its salt NH₄NO₃ (weak base + strong acid) gives an
            acidic solution because NH₄⁺ is a weak acid with Kₐ = Kw/Kb. Mixing equal moles of NH₃ and NH₄⁺ gives a <b>base buffer</b>
            whose pH equals pKₐ of NH₄⁺ = 9.26.
          </p>
          <Worked
            title="Solution 9 — 0.10 M NH₃"
            steps={[
              'x²/(0.10 − x) = 1.8 × 10⁻⁵ → x = [OH⁻] ≈ √(1.8 × 10⁻⁶) = 1.34 × 10⁻³ M',
              'pOH = 2.87 → pH = 14.00 − 2.87 = 11.13'
            ]}
            answer="pH ≈ 11.13"
          />
          <Worked
            title="Solution 10 — 0.10 M NH₄NO₃"
            steps={[
              'Kₐ(NH₄⁺) = Kw/Kb = 1.0 × 10⁻¹⁴ / 1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰',
              'NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ → [H₃O⁺] = √(5.6 × 10⁻¹⁰ × 0.10) = 7.5 × 10⁻⁶ M',
              'pH = −log(7.5 × 10⁻⁶) = 5.13'
            ]}
            answer="pH ≈ 5.13 (acidic salt)"
          />
          <Table
            headers={['Solution', 'What happens', 'mmol NH₄⁺ / NH₃ after', 'Calculated pH']}
            rows={[
              ['11 · base buffer', '50.0 mL 0.10 M NH₃ + 50.0 mL 0.10 M NH₄NO₃', '0.50 / 0.50 (per 10 mL)', '9.26'],
              ['12 · +6 mL H₂O', 'ratio unchanged', '0.50 / 0.50', '9.26'],
              ['13 · +1 mL 0.10 M HCl (0.10 mmol)', 'H₃O⁺ converts NH₃ → NH₄⁺', '0.60 / 0.40', '9.26 + log(0.40/0.60) = 9.08'],
              ['14 · +6 mL 0.10 M HCl (0.60 mmol)', '0.60 mmol H⁺ > 0.50 mmol NH₃ → capacity exceeded', 'excess H₃O⁺ = 0.10 mmol in 16.0 mL', '−log(6.25 × 10⁻³) = 2.20']
            ]}
          />
          <Callout kind="warn" title="Manual typos to ignore">
            The Exp 8 solution table is labeled "Table 6.1" (it is this experiment's table); "20 mL of 0.10 NH₃" means 0.10 <b>M</b>;
            "[COCl₄]²⁻" should read [CoCl₄]²⁻; and on the report sheet Solution 13 (small acid addition) is labeled "buffer capacity" —
            only Solutions 8 and 14 actually exceed the capacity.
          </Callout>
        </>
      )
    },
    {
      id: 'procedure-exam',
      title: 'Procedure, measured vs. calculated pH, and exam focus',
      subtitle: 'pH meter on every solution; clean, dry glassware',
      images: [],
      content: (
        <>
          <p>
            Each solution is prepared one at a time in clean, dry glassware with distilled water (tap-water ions or leftover drops would
            change the pH), mixed thoroughly, and measured with a calibrated pH meter. You then compare each measured pH with the value
            calculated from Kₐ, Kb, M₁V₁ = M₂V₂, ICE tables and Henderson–Hasselbalch.
          </p>
          <Table
            headers={['Why measured ≠ calculated', 'Effect']}
            rows={[
              ['Pipetting / volume errors, or wet glassware diluting solutions', 'Wrong concentrations and mole ratios'],
              ['Stock solutions not exactly 0.10 M; NaOH absorbs CO₂ from air', 'Shifts all calculated values'],
              ['pH meter calibration drift or electrode not rinsed between samples', 'Systematic or carry-over errors'],
              ['Activity effects (ions do not behave ideally at these concentrations)', 'Small deviations even with perfect technique'],
              ['Unbuffered solutions (water, salts) absorb CO₂', 'Readings drift toward lower pH']
            ]}
          />
          <ExamTip>
            The single most-tested skill: <b>"stoichiometry first, then Henderson–Hasselbalch."</b> Expect a buffer + small strong acid/base
            problem (Solutions 7/13), a capacity-exceeded problem (8/14), a weak acid or weak base pH (1, 9), a salt pH using Kₐ = Kw/Kb (10),
            percent ionization vs. dilution (1–3), and conceptual questions: what makes a buffer, why dilution doesn't change buffer pH,
            and the common-ion effect.
          </ExamTip>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Weak acid alone: [H₃O⁺] = √(Kₐ·C). Weak base alone: [OH⁻] = √(Kb·C).</li>
            <li>Buffer: pH = pKₐ + log(mol base / mol acid) — use pKₐ of the <i>acid</i> form (NH₄⁺ for the ammonia buffer).</li>
            <li>Excess strong acid/base: pH from the leftover moles ÷ total volume.</li>
          </ul>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Degree of ionization', def: '[H₃O⁺]eq / [HA]initial — fraction of a weak acid that ionizes; increases on dilution.', tag: 'calc', tagColor: 'sky' },
      { term: 'Weak acid', def: 'Partially ionized acid with an equilibrium constant Kₐ (acetic acid Kₐ = 1.8 × 10⁻⁵).' },
      { term: 'Weak base', def: 'Partially reacts with water to make OH⁻ (NH₃, Kb = 1.8 × 10⁻⁵).' },
      { term: 'Common-ion effect', def: 'Suppression of an equilibrium by adding an ion already in it (HCl’s H₃O⁺ suppresses acetic acid ionization).', tag: 'Le Chatelier', tagColor: 'violet' },
      { term: 'Buffer', def: 'Weak acid + its conjugate base (or weak base + conjugate acid) that resists pH change.', tag: 'key', tagColor: 'green' },
      { term: 'Buffer capacity', def: 'Amount of strong acid/base a buffer can neutralize before one component is used up.' },
      { term: 'Henderson–Hasselbalch', def: 'pH = pKₐ + log([base]/[acid]).' },
      { term: 'pKₐ', def: '−log Kₐ; acetic acid 4.74, NH₄⁺ 9.26.' },
      { term: 'Salt hydrolysis', def: 'NH₄NO₃ (weak base + strong acid) → acidic; NaC₂H₃O₂ (weak acid + strong base) → basic.' },
      { term: 'Kₐ × Kb = Kw', def: 'Relationship for any conjugate acid–base pair; Kw = 1.0 × 10⁻¹⁴.' }
    ],
    laws: [
      { name: 'Weak acid pH', desc: 'Kₐ = x²/(C − x); if x ≪ C, [H₃O⁺] = √(Kₐ·C). Check x/C < 5%.' },
      { name: 'Henderson–Hasselbalch', desc: 'pH = pKₐ + log([A⁻]/[HA]) = pKₐ + log(mol A⁻ / mol HA); pH = pKₐ when equal.' },
      { name: 'Conjugate constants', desc: 'Kₐ·Kb = Kw = 1.0 × 10⁻¹⁴;  pKₐ + pKb = 14.00' },
      { name: 'Dilution', desc: 'M₁V₁ = M₂V₂ — use the diluted concentration in every calculation.' },
      { name: 'Le Chatelier & dilution', desc: 'Dilution shifts HA ⇌ H⁺ + A⁻ to the side with more particles → % ionization increases.' }
    ],
    methods: [
      { name: 'Buffer + strong acid/base', expand: 'stoichiometry THEN H–H', desc: '1) mmol of each species. 2) Strong reagent reacts completely with the opposite buffer component. 3) If both components remain → H–H with mmol. 4) If strong reagent is left over → pH from excess ÷ total volume.' },
      { name: 'Salt pH', expand: 'Kₐ = Kw/Kb', desc: 'For NH₄⁺: Kₐ = 1.0 × 10⁻¹⁴ / 1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰, then treat as weak acid.' },
      { name: 'Degree of ionization', expand: '10⁻ᵖᴴ ÷ C₀', desc: 'Convert measured pH to [H₃O⁺], divide by the diluted initial acid concentration.' },
      { name: 'Base buffer pH', expand: 'use pKₐ of NH₄⁺ = 9.26', desc: 'pH = 9.26 + log(mol NH₃ / mol NH₄⁺).' }
    ],
    diagrams: [
      { title: 'Buffered vs. unbuffered ΔpH', visual: <BufferBars maxWidth={420} />, caption: 'Buffers change ~0.1–0.2 units; water changes by several.' },
      { title: '% ionization of acetic acid', visual: <IonizationBars maxWidth={420} />, caption: 'Solutions 1–4' }
    ]
  },
  questions: [
    {
      q: 'As a 0.10 M acetic acid solution is diluted to 0.010 M, what happens to its percent ionization and its pH?',
      type: 'mcq',
      choices: [
        'Percent ionization decreases; pH decreases',
        'Percent ionization increases; pH decreases',
        'Percent ionization increases; pH increases',
        'Both stay the same'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Dilution shifts HA ⇌ H₃O⁺ + A⁻ to the right (more particles), so a larger fraction ionizes (1.3% → 4.2%). But total [H₃O⁺] still falls (1.3 × 10⁻³ → 4.2 × 10⁻⁴ M), so pH rises (2.87 → 3.38).'
    },
    {
      q: 'In Solution 4 (10.0 mL 0.10 M acetic acid + 10.0 mL 0.10 M HCl), which acid determines the pH?',
      type: 'mcq',
      choices: [
        'Hydrochloric acid, because it ionizes completely and its H₃O⁺ suppresses acetic acid ionization',
        'Acetic acid, because it has more hydrogen atoms',
        'Both contribute equally',
        'Neither — the solution is a buffer'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'HCl gives 0.050 M H₃O⁺; this common ion pushes the acetic acid equilibrium left so it ionizes only ~0.04%. pH ≈ −log(0.050) = 1.30.'
    },
    {
      q: 'Which pair of solutions, when mixed in equal moles, forms a buffer?',
      type: 'mcq',
      choices: ['HCl and NaCl', 'NaOH and NaCl', 'HNO₃ and NH₄NO₃', 'NH₃ and NH₄NO₃'],
      correct: 3,
      difficulty: 'E',
      explanation: 'A buffer needs a weak acid/conjugate base or weak base/conjugate acid pair. NH₃ (weak base) + NH₄⁺ (its conjugate acid) is Solution 11. HCl/NaCl and HNO₃/NH₄NO₃ contain a strong acid.'
    },
    {
      q: 'When a small amount of NaOH is added to the acetic acid/acetate buffer, what happens?',
      type: 'mcq',
      choices: [
        'OH⁻ reacts with CH₃COO⁻, increasing the acetic acid',
        'OH⁻ reacts with CH₃COOH, converting it to CH₃COO⁻; the ratio changes slightly so the pH rises only a little',
        'OH⁻ stays in solution and the pH rises sharply',
        'The buffer’s pKₐ changes'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O. Moles of acid decrease and moles of base increase by the moles of OH⁻ added; pKₐ is a constant.'
    },
    {
      q: 'Why does diluting a buffer (Solutions 6 and 12) leave its pH essentially unchanged?',
      type: 'mcq',
      choices: [
        'Water is a buffer',
        'Dilution changes the pKₐ to compensate',
        'Both components are diluted by the same factor, so the [base]/[acid] ratio — and pH — stay the same',
        'The added water reacts with the weak acid'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'In pH = pKₐ + log([base]/[acid]), the volume cancels in the ratio. (Very large dilutions eventually do change the pH and lower the capacity.)'
    },
    {
      q: 'Solution 8 (10.0 mL of the acetate buffer + 6.0 mL of 0.10 M NaOH) has a much higher pH than Solution 7. Why?',
      type: 'mcq',
      choices: [
        'The 0.60 mmol OH⁻ exceeds the 0.50 mmol acetic acid, so the buffer capacity is exceeded and excess OH⁻ remains',
        'Acetate is a strong base',
        'The added water diluted the buffer',
        'NaOH lowers the pKₐ of acetic acid'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Once all the acetic acid is consumed, nothing is left to neutralize OH⁻. Excess 0.10 mmol OH⁻ in 16.0 mL → [OH⁻] = 6.25 × 10⁻³ M → pH 11.8.'
    },
    {
      q: 'A 0.10 M NH₄NO₃ solution is:',
      type: 'mcq',
      choices: [
        'Basic, because NH₄⁺ produces OH⁻',
        'Neutral, because it is a salt',
        'Basic, because NO₃⁻ hydrolyzes',
        'Acidic, because NH₄⁺ (conjugate acid of a weak base) donates H⁺ to water'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ with Kₐ = Kw/Kb = 5.6 × 10⁻¹⁰; calculated pH ≈ 5.13. Nitrate is a spectator.'
    },
    {
      q: 'Which component of the ammonia buffer neutralizes added HCl?',
      type: 'mcq',
      choices: ['NH₄⁺', 'NH₃', 'NO₃⁻', 'H₂O'],
      correct: 1,
      difficulty: 'M',
      explanation: 'The basic component reacts with added acid: NH₃ + H₃O⁺ → NH₄⁺ + H₂O. NH₄⁺ (the acidic component) neutralizes added OH⁻.'
    },
    {
      q: 'For the NH₃/NH₄⁺ buffer, which pKₐ value goes into the Henderson–Hasselbalch equation?',
      type: 'mcq',
      choices: ['4.74', '9.26', '7.00', '14.00'],
      correct: 1,
      difficulty: 'H',
      explanation: 'H–H uses the pKₐ of the acid form, NH₄⁺: pKₐ = 14.00 − pKb = 14.00 − 4.74 = 9.26. Using 4.74 (the pKb) is the classic mistake.'
    },
    {
      q: 'The measured pH of Solution 1 (0.10 M acetic acid) is 2.90. Calculate the degree of ionization (as a decimal fraction).',
      type: 'math',
      correct: 0.0126,
      tolerance: 0.03,
      unit: '(fraction, no units)',
      hint: 'Degree of ionization = [H₃O⁺] / [HA]₀; [H₃O⁺] = 10⁻ᵖᴴ.',
      difficulty: 'E',
      explanation: '[H₃O⁺] = 10⁻²·⁹⁰ = 1.26 × 10⁻³ M\nDegree = 1.26 × 10⁻³ / 0.10 = 0.0126 (1.26%).'
    },
    {
      q: 'Calculate the pH of Solution 7: 10.0 mL of buffer (0.050 M acetic acid + 0.050 M sodium acetate) + 1.0 mL of 0.10 M NaOH. pKₐ = 4.74.',
      type: 'math',
      correct: 4.92,
      tolerance: 0.01,
      unit: 'pH units',
      hint: 'Find mmol of acid, base and OH⁻; let OH⁻ react with the acid; then H–H with mmol.',
      difficulty: 'M',
      explanation: 'mmol HA = mmol A⁻ = 0.050 M × 10.0 mL = 0.50 mmol\nmmol OH⁻ = 0.10 M × 1.0 mL = 0.10 mmol\nAfter reaction: HA = 0.40 mmol, A⁻ = 0.60 mmol\npH = 4.74 + log(0.60/0.40) = 4.74 + 0.176 = 4.92'
    },
    {
      q: 'Calculate the pH of Solution 14: 10.0 mL of the ammonia buffer (0.050 M NH₃ + 0.050 M NH₄⁺) + 6.0 mL of 0.10 M HCl.',
      type: 'math',
      correct: 2.20,
      tolerance: 0.01,
      unit: 'pH units',
      hint: 'Compare mmol H₃O⁺ added with mmol NH₃ available. Which is limiting?',
      difficulty: 'H',
      explanation: 'mmol NH₃ = 0.050 × 10.0 = 0.50 mmol; mmol H₃O⁺ = 0.10 × 6.0 = 0.60 mmol\nNH₃ + H₃O⁺ → NH₄⁺: NH₃ is limiting, all consumed\nExcess H₃O⁺ = 0.60 − 0.50 = 0.10 mmol in 16.0 mL → 6.25 × 10⁻³ M\npH = −log(6.25 × 10⁻³) = 2.20 (buffer capacity exceeded; NH₄⁺ contributes negligibly)'
    },
    {
      q: 'Calculate the pH of 0.10 M NH₃ (Solution 9). Kb = 1.8 × 10⁻⁵.',
      type: 'math',
      correct: 11.13,
      tolerance: 0.005,
      unit: 'pH units',
      hint: '[OH⁻] = √(Kb·C), then pOH and pH = 14 − pOH.',
      difficulty: 'M',
      explanation: '[OH⁻] = √(1.8 × 10⁻⁵ × 0.10) = √(1.8 × 10⁻⁶) = 1.34 × 10⁻³ M\npOH = −log(1.34 × 10⁻³) = 2.87\npH = 14.00 − 2.87 = 11.13'
    },
    {
      q: 'Fill in the blank: Adding an ion that is already part of an equilibrium (such as H₃O⁺ from HCl to an acetic acid solution) and shifting that equilibrium is called the ________ effect.',
      type: 'fillblank',
      correct: ['common-ion', 'common ion', 'common'],
      difficulty: 'E',
      explanation: 'The common-ion effect — an application of Le Chatelier’s principle.'
    },
    {
      q: 'What is a buffer, what two components must it contain, and why does each one matter?',
      type: 'short',
      answer:
        'A buffer is a solution that resists changes in pH when small amounts of strong acid or base are added. It must contain a weak acid and its conjugate base (e.g., CH₃COOH/CH₃COO⁻) or a weak base and its conjugate acid (NH₃/NH₄⁺). The basic component consumes added H₃O⁺ (CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O) and the acidic component consumes added OH⁻ (CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O), converting the strong acid/base into the buffer’s weak partner so the pH changes only slightly.',
      keyPoints: [
        'Definition: resists pH change on adding small amounts of acid/base',
        'Weak acid + conjugate base (or weak base + conjugate acid)',
        'Base component neutralizes added acid — with an equation',
        'Acid component neutralizes added base — with an equation'
      ],
      difficulty: 'E',
      explanation: 'A favorite free-response question on both the quiz and the final.'
    },
    {
      q: 'Should the pH of a buffer change when a large quantity of acid is added (Solution 14)? Explain using buffer capacity.',
      type: 'short',
      answer:
        'Yes. A buffer can only neutralize as much strong acid as it has basic component. In Solution 14, 0.60 mmol HCl is added to a portion containing only 0.50 mmol NH₃. All of the NH₃ is converted to NH₄⁺ and 0.10 mmol of H₃O⁺ is left over in 16.0 mL (6.25 × 10⁻³ M), so the pH drops from 9.26 to about 2.2. The buffer capacity has been exceeded.',
      keyPoints: [
        'Yes — pH changes drastically',
        'Moles of acid added exceed moles of NH₃ (0.60 vs 0.50 mmol)',
        'Excess strong acid sets the pH (~2.2)',
        'Uses the term buffer capacity'
      ],
      difficulty: 'M',
      explanation: 'Same logic applies to Solution 8 with excess NaOH (pH ≈ 11.8).'
    },
    {
      q: 'List three reasons your measured pH values in Experiment 8 might differ from the calculated values.',
      type: 'short',
      answer:
        '(1) Concentration/volume errors — stock solutions not exactly 0.10 M, inaccurate pipetting, or wet glassware diluting the sample. (2) pH meter error — poor calibration, drift, or not rinsing the electrode between solutions (carry-over). (3) The calculations assume ideal behavior and approximations (x ≪ C, activity = concentration); unbuffered solutions also absorb CO₂ from the air, lowering the pH.',
      keyPoints: [
        'Solution preparation / volume / concentration error',
        'Instrument calibration or contamination',
        'Approximations / non-ideal (activity) behavior or CO₂ absorption'
      ],
      difficulty: 'E',
      explanation: 'Any three well-explained, specific sources earn credit — avoid vague "human error."'
    },
    {
      q: 'ESSAY: Using Solutions 1–8 of Experiment 8, explain how weak-acid equilibria respond to (a) dilution, (b) a common ion, and (c) added strong base, both within and beyond a buffer’s capacity. Support your discussion with Le Chatelier’s principle, at least one equation, and representative calculated pH values.',
      type: 'essay',
      answer:
        '(a) Dilution: For HC₂H₃O₂ + H₂O ⇌ H₃O⁺ + C₂H₃O₂⁻, diluting from 0.10 M (Sol 1) to 0.050 M (Sol 2) and 0.010 M (Sol 3) shifts the equilibrium toward the side with more dissolved particles, so the degree of ionization rises from about 1.3% to 1.9% to 4.2%; however [H₃O⁺] still falls, so the pH rises (2.87 → 3.02 → 3.38).\n(b) Common ion: In Solution 4, HCl supplies 0.050 M H₃O⁺, a product of the acetic acid equilibrium. By Le Chatelier the equilibrium shifts left, so acetic acid ionizes only ~0.04% and the pH (~1.30) is determined by HCl.\n(c) Added base: Solution 5 contains equal moles of acetic acid and acetate, so pH = pKₐ = 4.74; diluting it (Sol 6) leaves the ratio and the pH unchanged. Adding 0.10 mmol OH⁻ (Sol 7) converts acid to acetate (CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O), giving 0.40/0.60 mmol and pH = 4.74 + log(1.5) = 4.92 — only a 0.18-unit change. In Solution 8, 0.60 mmol OH⁻ exceeds the 0.50 mmol acetic acid; the buffer capacity is exceeded, excess OH⁻ (6.25 × 10⁻³ M) remains, and the pH jumps to about 11.8. Together these show that weak-acid equilibria shift predictably with Le Chatelier’s principle and that a buffer resists pH change only until one of its components is used up.',
      keyPoints: [
        'Dilution increases % ionization (with numbers) while pH rises',
        'Common ion (H₃O⁺ from HCl) shifts equilibrium left; HCl controls pH',
        'Buffer reaction with OH⁻ written as an equation; H–H gives small change (4.74 → 4.92)',
        'Capacity exceeded when OH⁻ > weak acid moles → large pH jump (~11.8)',
        'Le Chatelier’s principle used explicitly to explain the shifts'
      ],
      difficulty: 'H',
      explanation: 'Mirror of the final’s essay format: claim, evidence (equations + values), reasoning (Le Chatelier / stoichiometry).'
    }
  ]
};
