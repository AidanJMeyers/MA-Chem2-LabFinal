import React from 'react';
import { Callout, Table, Pill, Eq, Worked, Figure, ExamTip } from '../components/Visual.jsx';

// Approximate pH of the 0.10 M test solutions (textbook Ka values) on a pH ladder
function PhLadder({ maxWidth = 620 }) {
  const items = [
    { l: 'HCl', pH: 1.0, c: '#b91c1c' },
    { l: 'H₃PO₄', pH: 1.6, c: '#dc2626' },
    { l: 'HC₂H₃O₂', pH: 2.9, c: '#ea580c' },
    { l: 'Al(NO₃)₃', pH: 3.0, c: '#f97316', dy: 16 },
    { l: 'NaH₂PO₄', pH: 4.7, c: '#ca8a04' },
    { l: 'Zn(NO₃)₂', pH: 5.0, c: '#65a30d', dy: 16 },
    { l: 'NH₄NO₃', pH: 5.1, c: '#16a34a', dy: 32 }
  ];
  const X = (p) => 40 + (p / 14) * 560;
  return (
    <svg viewBox="0 0 640 150" width="100%" style={{ maxWidth }} role="img" aria-label="pH ladder of the acids tested">
      <defs>
        <linearGradient id="phg" x1="0" x2="1">
          <stop offset="0" stopColor="#dc2626" />
          <stop offset="0.5" stopColor="#22c55e" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <rect x="40" y="30" width="560" height="14" rx="7" fill="url(#phg)" />
      {[0, 2, 4, 6, 7, 8, 10, 12, 14].map((p) => (
        <g key={p}>
          <line x1={X(p)} x2={X(p)} y1="44" y2="50" stroke="#334155" />
          <text x={X(p)} y="22" fontSize="10" textAnchor="middle" fill="#334155">{p}</text>
        </g>
      ))}
      <text x={X(7)} y="12" fontSize="9" textAnchor="middle" fill="#334155">neutral</text>
      {items.map((it) => (
        <g key={it.l}>
          <line x1={X(it.pH)} x2={X(it.pH)} y1="50" y2={70 + (it.dy || 0)} stroke={it.c} />
          <circle cx={X(it.pH)} cy="37" r="4" fill="white" stroke={it.c} strokeWidth="2" />
          <text x={X(it.pH) + 3} y={82 + (it.dy || 0)} fontSize="11" fill={it.c} fontWeight="600">{it.l}</text>
        </g>
      ))}
      <text x="40" y="142" fontSize="10" fill="#64748b">← stronger acid (lower pH)                     approximate pH of 0.10 M solutions</text>
    </svg>
  );
}

export default {
  id: 7,
  label: 'Exp 7',
  longLabel: 'Experiment 7',
  pages: '53–57',
  title: 'Relative Strengths of Some Acids',
  subtitle: 'Ranking isomolar acids by the pH they produce — pH paper (wide & narrow range) vs. a pH meter, hydrated metal ions and NH₄⁺ as acids.',
  objective:
    'To compare the strengths of several acids by measuring the pH of isomolar (equal-concentration) solutions: the stronger the acid, the more it ionizes, the larger its [H₃O⁺] and the lower its pH. Three pH methods (wide-range paper, narrow-range paper, pH meter) are compared to show how measurement precision affects how finely acids can be ranked.',
  blocks: [
    {
      id: 'strength-concept',
      title: 'What "acid strength" means — a competition for protons',
      subtitle: 'Isomolar solutions + extent of ionization',
      images: [
        { src: 'ch07_acids/07a_acid_strength_table_p53.png', alt: 'Table 7.1 relative strengths of acids and conjugate bases, lab manual p. 53', caption: 'Table 7.1 (top half), manual p. 53' }
      ],
      content: (
        <>
          <p>
            An acid–base reaction is a <b>competition for a proton (H⁺)</b>. When an acid HA is put in water, water acts as the base and
            the acid donates its proton to make hydronium. The more completely this happens, the stronger the acid. Strength is about
            the <i>fraction</i> of molecules that ionize — not how much acid is in the bottle. That is why the experiment uses
            <b> isomolar</b> solutions (all the same molarity): with concentration held constant, any difference in pH can only come from
            a difference in how far each acid ionizes.
          </p>
          <Eq label="HF vs HCN example">HF(aq) + H₂O(l) ⇌ F⁻(aq) + H₃O⁺(aq)      HCN(aq) + H₂O(l) ⇌ CN⁻(aq) + H₃O⁺(aq)</Eq>
          <p>
            At equal concentration, the HF solution has the larger [H₃O⁺] (lower pH), so HF is the stronger acid. This "measure the pH
            of isomolar solutions" method is exactly how Table 7.1 was built, and it is exactly what you do in lab.
          </p>
          <Table
            headers={['Category (Table 7.1)', 'Examples', 'Behavior in water']}
            rows={[
              ['Very strong acids', 'HClO₄, H₂SO₄, HI, HBr, HCl, HNO₃', 'Essentially 100% ionized; conjugate bases (Cl⁻, NO₃⁻…) are very weak/negligible bases'],
              ['Moderate acids', 'HSO₄⁻, H₂SO₃, H₃PO₄, HNO₂, HF', 'Partially ionized; Kₐ roughly 10⁻² – 10⁻⁴'],
              ['Moderate/weak acids', 'CH₃COOH, Al(H₂O)₆³⁺, H₂CO₃, H₂S, NH₄⁺, HCN, HCO₃⁻', 'Only a few % (or less) ionized'],
              ['Weakest acids', 'H₂O, NH₃, OH⁻', 'Conjugate bases (OH⁻, NH₂⁻, O²⁻) are the strongest bases']
            ]}
          />
          <Callout kind="info" title="The inverse rule">
            The stronger the acid, the <b>weaker</b> its conjugate base (and vice versa). HCl is a very strong acid → Cl⁻ is a negligible
            base. HCN is weak → CN⁻ is a fairly strong base. The table runs strongest acid at top left, strongest base at bottom right.
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li><b>Stronger acid → more ionization → larger [H₃O⁺] → lower pH</b> (at the same concentration).</li>
            <li>Compare acids only at equal concentration — a dilute strong acid can have a higher pH than a concentrated weak acid.</li>
            <li>Every acid has a conjugate base that differs by exactly one H⁺.</li>
          </ul>
        </>
      )
    },
    {
      id: 'ph-math',
      title: 'pH, [H₃O⁺] and [OH⁻] — the report-sheet calculations',
      subtitle: 'pH = −log[H₃O⁺], Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴',
      images: [
        { src: 'ch07_acids/07c_report_table_p56.png', alt: 'Experiment 7 report data table with pH paper, pH meter, calculated [H+] and [OH-] columns, manual p. 56', caption: 'Report table: three pH readings + calculated [H⁺] and [OH⁻], p. 56' }
      ],
      content: (
        <>
          <p>
            The report table asks for the calculated [H⁺] and [OH⁻] of every solution from your best (pH-meter) value. Two equations do all
            the work. Because pH is a log scale, every 1-unit change in pH is a <b>10-fold</b> change in [H₃O⁺] — so a solution at pH 2 is
            100× more acidic than one at pH 4.
          </p>
          <Eq>pH = −log[H₃O⁺]   ⟺   [H₃O⁺] = 10⁻ᵖᴴ</Eq>
          <Eq>Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ (25 °C)   ⟹   [OH⁻] = 1.0 × 10⁻¹⁴ / [H₃O⁺]   ·   pH + pOH = 14.00</Eq>
          <Worked
            title="Worked example — acetic acid, pH meter reads 2.87"
            steps={[
              '[H₃O⁺] = 10⁻²·⁸⁷ = 1.35 × 10⁻³ M',
              '[OH⁻] = (1.0 × 10⁻¹⁴) / (1.35 × 10⁻³) = 7.4 × 10⁻¹² M',
              'Check: pOH = 14.00 − 2.87 = 11.13 → [OH⁻] = 10⁻¹¹·¹³ = 7.4 × 10⁻¹² M ✓'
            ]}
            answer="[H⁺] = 1.35 × 10⁻³ M, [OH⁻] = 7.4 × 10⁻¹² M"
          />
          <Worked
            title="Worked example — NH₄NO₃, pH meter reads 5.13"
            steps={[
              '[H₃O⁺] = 10⁻⁵·¹³ = 7.4 × 10⁻⁶ M',
              '[OH⁻] = 1.0 × 10⁻¹⁴ / 7.4 × 10⁻⁶ = 1.3 × 10⁻⁹ M'
            ]}
            answer="[H⁺] = 7.4 × 10⁻⁶ M, [OH⁻] = 1.3 × 10⁻⁹ M"
          />
          <Callout kind="tip" title="Sig figs with logs">
            The number of <b>decimal places</b> in a pH equals the number of significant figures in [H₃O⁺]. pH 2.87 (2 decimals) → 1.3 × 10⁻³ or 1.35 × 10⁻³ (report 2 sig figs to be strict).
          </Callout>
        </>
      )
    },
    {
      id: 'three-methods',
      title: 'Procedure: wide-range paper → narrow-range paper → pH meter',
      subtitle: 'Why three methods? Precision.',
      images: [],
      content: (
        <>
          <p>
            Eleven test tubes are numbered 1–11 and filled with ~10 mL of each solution: HCl, H₃PO₄, HC₂H₃O₂, NaH₂PO₄, Al(NO₃)₃,
            Zn(NO₃)₂, NH₄NO₃ (all isomolar), plus vinegar, carbonated water, tap water and distilled water. A clean, dry stirring rod
            transfers <b>one drop</b> onto a small strip of pH paper — you never dip the paper into the tube (it contaminates the sample with
            indicator dye) and you handle the strips as little as possible (skin oils/acids give false readings).
          </p>
          <Table
            headers={['Method', 'What it gives', 'Precision', 'Role']}
            rows={[
              ['Wide-range pH paper', 'Rough color match over pH 1–14', '± ~1 pH unit', 'Tells you which narrow-range paper to use'],
              ['Narrow-range pH paper', 'Color match over a small window (e.g., 3.0–5.5)', '± ~0.3–0.5 unit', 'Refines the estimate; separates acids that looked the same on wide paper'],
              ['pH meter (glass electrode)', 'Digital reading', '± 0.01–0.05 unit', 'Most precise — use these values to rank acids and to calculate [H⁺]/[OH⁻]']
            ]}
          />
          <p>
            The lesson of comparing methods: acids such as acetic acid and Al(NO₃)₃, or Zn(NO₃)₂ and NH₄NO₃, can give the <i>same</i>
            color on wide-range paper but different readings on the meter. Finer measurement = finer ranking. The meter must be
            calibrated with buffer standards and the electrode rinsed with distilled water between samples.
          </p>
          <Callout kind="warn" title="Safety & waste">
            Goggles on — HCl and H₃PO₄ are corrosive. Never return unused solution to the stock bottle; dispose of solutions as your
            instructor directs (metal-ion solutions do not go down the drain unless told). Rinse the pH electrode between every sample
            and store it wet.
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Wide → narrow → meter is a "coarse then fine" strategy, like focusing a microscope.</li>
            <li>One drop on the strip, clean rod each time, strips laid on a clean paper towel.</li>
            <li>Rank the acids with the <b>most precise</b> data (meter), as the report asks.</li>
          </ul>
        </>
      )
    },
    {
      id: 'hydrated-ions',
      title: 'Hidden acids: hydrated metal ions and the ammonium ion',
      subtitle: 'Why Al(NO₃)₃, Zn(NO₃)₂ and NH₄NO₃ solutions are acidic',
      images: [
        { src: 'ch07_acids/07b_acid_strength_table_p54.png', alt: 'Table 7.1 continued with Al(H2O)6 3+ explanation and NH4+ equation, manual p. 54', caption: 'Table 7.1 continued + the hydrated-ion explanation, p. 54' }
      ],
      content: (
        <>
          <p>
            None of these salts "contains H⁺" in its formula, yet all three give acidic solutions. In water, a small, highly charged metal
            cation is surrounded by water molecules bonded through oxygen lone pairs (a complex ion). The positive metal pulls electron
            density from O, which pulls density from the O–H bonds, weakening them — so a coordinated water molecule can lose H⁺ to
            bulk water. Higher charge and smaller size = stronger pull = more acidic: Al³⁺ (3+) is a much stronger acid than Zn²⁺ (2+).
            The nitrate ion is the conjugate base of a strong acid, so it is a spectator and does not affect pH.
          </p>
          <Eq label="dissolving">Al(NO₃)₃(s) + 6 H₂O(l) → Al(H₂O)₆³⁺(aq) + 3 NO₃⁻(aq)</Eq>
          <Eq label="Al³⁺ hydrolysis">Al(H₂O)₆³⁺(aq) + H₂O(l) ⇌ Al(H₂O)₅OH²⁺(aq) + H₃O⁺(aq)   (Kₐ ≈ 1 × 10⁻⁵)</Eq>
          <Eq label="Zn²⁺ hydrolysis">Zn(H₂O)₄²⁺(aq) + H₂O(l) ⇌ Zn(H₂O)₃OH⁺(aq) + H₃O⁺(aq)   (Kₐ ≈ 10⁻⁹)</Eq>
          <Eq label="NH₄⁺ hydrolysis">NH₄⁺(aq) + H₂O(l) ⇌ NH₃(aq) + H₃O⁺(aq)   (Kₐ = Kw/Kb = 5.6 × 10⁻¹⁰)</Eq>
          <Callout kind="warn" title="Errors in the manual (p. 53–54) — know the correct versions">
            <ul className="list-disc ml-5 space-y-0.5">
              <li>"Al(H₃O)₆³⁺" should be <b>Al(H₂O)₆³⁺</b> (hexaaquaaluminum ion — water, not hydronium, is the ligand).</li>
              <li>"Al(NO₃)₂ + 6 H₂O → Al(H₂O)₆³⁺ + 2 NO₃²⁻" should be <b>Al(NO₃)₃ → Al(H₂O)₆³⁺ + 3 NO₃⁻</b> (nitrate is NO₃⁻, and Al³⁺ needs three of them).</li>
              <li>"Table 5.1 shows this ion is an acid" refers to <b>Table 7.1</b>; complex ions were introduced in Experiment 6 (Le Chatelier), not Experiment 4.</li>
              <li>Table 7.1 prints "NO3" — it is the nitrate ion, <b>NO₃⁻</b>.</li>
            </ul>
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Salt of a <b>weak base + strong acid</b> (NH₄NO₃) → acidic solution.</li>
            <li>Small, highly charged metal cations (Al³⁺, Fe³⁺, Zn²⁺) → acidic solutions; charge matters most.</li>
            <li>Anions of strong acids (Cl⁻, NO₃⁻) are spectators.</li>
          </ul>
        </>
      )
    },
    {
      id: 'polyprotic',
      title: 'Polyprotic acid: H₃PO₄ vs. H₂PO₄⁻',
      subtitle: 'Each successive proton is harder to remove',
      images: [],
      content: (
        <>
          <p>
            Phosphoric acid has three ionizable protons, removed one at a time. The first ionization (Kₐ₁ = 7.5 × 10⁻³) is far more extensive
            than the second (Kₐ₂ = 6.2 × 10⁻⁸) — about 100,000× larger. Pulling a positive H⁺ off a <i>neutral</i> molecule is easier than
            pulling it off an ion that is <i>already negative</i>, because the negative ion holds the proton electrostatically. So the
            0.10 M H₃PO₄ solution (pH ≈ 1.6) is far more acidic than the 0.10 M NaH₂PO₄ solution (pH ≈ 4.7).
          </p>
          <Eq label="Kₐ₁ = 7.5 × 10⁻³">H₃PO₄(aq) + H₂O(l) ⇌ H₂PO₄⁻(aq) + H₃O⁺(aq)</Eq>
          <Eq label="Kₐ₂ = 6.2 × 10⁻⁸">H₂PO₄⁻(aq) + H₂O(l) ⇌ HPO₄²⁻(aq) + H₃O⁺(aq)</Eq>
          <p className="text-sm">
            H₂PO₄⁻ is <b>amphiprotic</b> — it can also accept a proton (back to H₃PO₄). Because its Kₐ₂ (6.2 × 10⁻⁸) is larger than its
            Kb (Kw/Kₐ₁ = 1.3 × 10⁻¹²), a NaH₂PO₄ solution is slightly acidic: pH ≈ ½(pKₐ₁ + pKₐ₂) = ½(2.12 + 7.21) ≈ 4.7.
          </p>
          <Callout kind="tip" title="Report question 5 in one sentence">
            H₃PO₄ is a much stronger acid than H₂PO₄⁻ (Kₐ₁ ≫ Kₐ₂) because removing H⁺ from a neutral molecule is easier than removing it
            from an anion that already carries a negative charge.
          </Callout>
        </>
      )
    },
    {
      id: 'ranking',
      title: 'Expected results & ranking the acids',
      subtitle: 'Report questions 1–4 and 7',
      images: [],
      content: (
        <>
          <p>
            With ~0.10 M solutions, textbook Kₐ values predict the pH values below. Your measured values may differ by a few tenths, but
            the <b>order</b> should match Table 7.1.
          </p>
          <Figure caption="Predicted pH of 0.10 M solutions — lower pH = stronger acid">
            <PhLadder />
          </Figure>
          <Table
            headers={['Solution', 'Acidic species', 'Kₐ (approx.)', 'Predicted pH (0.10 M)']}
            rows={[
              ['HCl', 'HCl (strong, 100%)', 'very large', '1.0'],
              ['H₃PO₄', 'H₃PO₄', '7.5 × 10⁻³', '1.6'],
              ['HC₂H₃O₂', 'CH₃COOH', '1.8 × 10⁻⁵', '2.9'],
              ['Al(NO₃)₃', 'Al(H₂O)₆³⁺', '~1 × 10⁻⁵', '~3.0'],
              ['NaH₂PO₄', 'H₂PO₄⁻', '6.2 × 10⁻⁸', '~4.7'],
              ['Zn(NO₃)₂', 'Zn(H₂O)₄²⁺', '~10⁻⁹', '~5.0'],
              ['NH₄NO₃', 'NH₄⁺', '5.6 × 10⁻¹⁰', '5.1']
            ]}
          />
          <p className="text-sm">
            <b>Strongest:</b> HCl — it is a strong acid that ionizes completely, so it gives the lowest pH (the determining factor is the
            extent of ionization at equal concentration). <b>Weakest:</b> NH₄NO₃ (or Zn(NO₃)₂ — they are close) — highest pH of the acids,
            i.e., smallest [H₃O⁺]. Order of decreasing acidity: <b>HCl &gt; H₃PO₄ &gt; HC₂H₃O₂ ≥ Al(NO₃)₃ &gt; NaH₂PO₄ &gt; Zn(NO₃)₂ ≈ NH₄NO₃</b>,
            which agrees with Table 7.1 (HCl very strong; H₃PO₄ moderate; CH₃COOH just above Al(H₂O)₆³⁺; NH₄⁺ far down).
          </p>
          <Table
            headers={['Household sample', 'Typical pH', 'Why']}
            rows={[
              ['Vinegar', '~2.4–3', '~5% acetic acid (≈0.8 M) — more concentrated than the 0.10 M lab acetic acid, so lower pH'],
              ['Carbonated water', '~3.5–4', 'CO₂ + H₂O ⇌ H₂CO₃ (weak acid)'],
              ['Distilled water', '~5.5–6', 'Absorbs CO₂ from air → slightly acidic, not exactly 7'],
              ['Tap water', '~7–8', 'Dissolved carbonates/minerals make it neutral to slightly basic']
            ]}
          />
          <p className="text-sm">Household order (decreasing acidity): vinegar &gt; carbonated water &gt; distilled water &gt; tap water.</p>
          <ExamTip>
            Expect: "Which acid is strongest and why?" (complete ionization → lowest pH at equal concentration); "Write the reaction
            that makes Al(NO₃)₃ / NH₄NO₃ acidic"; "Given pH = x, calculate [H⁺] and [OH⁻]"; "Why is distilled water's pH below 7?";
            ranking questions using Table 7.1 and the conjugate-base rule.
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Isomolar', def: 'Having the same molar concentration — needed so pH differences reflect acid strength only.', tag: 'design', tagColor: 'sky' },
      { term: 'Strong acid', def: 'Ionizes ~100% in water (HCl, HNO₃, H₂SO₄, HBr, HI, HClO₄).', tag: 'acid', tagColor: 'red' },
      { term: 'Weak acid', def: 'Only partially ionizes; establishes an equilibrium with small Kₐ (CH₃COOH, HF, NH₄⁺).', tag: 'acid', tagColor: 'amber' },
      { term: 'Conjugate base', def: 'What remains after an acid loses H⁺. Stronger acid → weaker conjugate base.' },
      { term: 'Hydronium ion', def: 'H₃O⁺ — the form H⁺ takes in water; pH = −log[H₃O⁺].' },
      { term: 'pH', def: '−log[H₃O⁺]; lower pH = more acidic. Each unit = 10× change in [H₃O⁺].' },
      { term: 'Kw', def: 'Ion product of water: [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25 °C.' },
      { term: 'Hydrated metal ion', def: 'Metal cation surrounded by water ligands, e.g., Al(H₂O)₆³⁺; acts as a weak acid.', tag: 'complex', tagColor: 'violet' },
      { term: 'Hydrolysis', def: 'Reaction of an ion with water that produces H₃O⁺ or OH⁻ (e.g., NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺).' },
      { term: 'Polyprotic acid', def: 'Acid with more than one ionizable H (H₃PO₄); Kₐ₁ ≫ Kₐ₂ ≫ Kₐ₃.' },
      { term: 'Amphiprotic', def: 'Can donate or accept H⁺ (H₂PO₄⁻, HCO₃⁻, H₂O).' },
      { term: 'Wide- vs narrow-range pH paper', def: 'Wide: rough estimate over 1–14; narrow: finer reading over a small window chosen from the wide result.' }
    ],
    laws: [
      { name: 'pH definition', desc: 'pH = −log[H₃O⁺];  [H₃O⁺] = 10⁻ᵖᴴ' },
      { name: 'Ion product of water', desc: '[H₃O⁺][OH⁻] = Kw = 1.0 × 10⁻¹⁴;  pH + pOH = 14.00' },
      { name: 'Acid strength rule', desc: 'At equal concentration, the stronger acid ionizes more, gives larger [H₃O⁺] and lower pH.' },
      { name: 'Conjugate pair rule', desc: 'Kₐ × Kb = Kw for a conjugate pair — strong acid ↔ weak conjugate base.' },
      { name: 'Polyprotic rule', desc: 'Kₐ₁ ≫ Kₐ₂: removing H⁺ from an anion is harder than from a neutral molecule.' }
    ],
    methods: [
      { name: 'pH → [H⁺] → [OH⁻]', expand: '10⁻ᵖᴴ then Kw ÷', desc: '[H⁺] = 10⁻ᵖᴴ; [OH⁻] = 1.0 × 10⁻¹⁴ / [H⁺]. Check with pOH = 14 − pH.' },
      { name: 'Coarse-to-fine pH', expand: 'wide → narrow → meter', desc: 'One drop on wide-range paper picks the narrow-range paper; meter gives the final value used for ranking.' },
      { name: 'Is a salt acidic?', expand: 'look at each ion', desc: 'Cation from a weak base (NH₄⁺) or small highly charged metal (Al³⁺, Zn²⁺) → acidic. Anion of strong acid (Cl⁻, NO₃⁻) → neutral spectator.' },
      { name: 'Ranking acids', expand: 'lowest pH first', desc: 'Use pH-meter values; equal concentration; lowest pH = strongest. Compare with Table 7.1.' }
    ],
    diagrams: [
      { title: 'Predicted pH of the 0.10 M acids', visual: <PhLadder maxWidth={460} />, caption: 'HCl < H₃PO₄ < HC₂H₃O₂ ≈ Al(NO₃)₃ < NaH₂PO₄ < Zn(NO₃)₂ ≈ NH₄NO₃ (pH)' }
    ]
  },
  questions: [
    {
      q: 'Why must the acid solutions tested in Experiment 7 all have the same molar concentration?',
      type: 'mcq',
      choices: [
        'So that any difference in pH reflects differences in the extent of ionization (acid strength), not differences in amount of acid',
        'So that the pH paper colors are easier to read',
        'Because the pH meter can only read solutions of one concentration',
        'So that all the solutions have the same Kₐ'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Holding concentration constant isolates the one variable of interest — how completely each acid ionizes. A more concentrated weak acid could otherwise look "stronger" than a dilute strong acid.'
    },
    {
      q: 'At equal concentrations, the strongest acid is the one whose solution has the:',
      type: 'mcq',
      choices: ['Highest pH', 'Largest [OH⁻]', 'Lowest pH', 'pH closest to 7'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Stronger acid → more ionization → larger [H₃O⁺] → lower pH (pH = −log[H₃O⁺]).'
    },
    {
      q: 'According to Table 7.1, which statement about conjugate pairs is correct?',
      type: 'mcq',
      choices: [
        'Cl⁻ is a strong base because HCl is a strong acid',
        'The stronger the acid, the weaker its conjugate base',
        'Conjugate bases always have the same strength as their acids',
        'CN⁻ is a weaker base than Cl⁻'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Acid strength and conjugate-base strength are inversely related (Kₐ·Kb = Kw). HCl is very strong so Cl⁻ is negligible; HCN is weak so CN⁻ is a much stronger base than Cl⁻.'
    },
    {
      q: 'Why does a solution of Al(NO₃)₃ have a pH well below 7?',
      type: 'mcq',
      choices: [
        'The nitrate ion reacts with water to produce H₃O⁺',
        'Al(NO₃)₃ contains ionizable hydrogen atoms',
        'The hydrated ion Al(H₂O)₆³⁺ donates a proton from a coordinated water molecule to bulk water',
        'Aluminum metal reacts with water to release H₂ gas'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'The small, highly charged Al³⁺ withdraws electron density from its bound water molecules, weakening their O–H bonds: Al(H₂O)₆³⁺ + H₂O ⇌ Al(H₂O)₅OH²⁺ + H₃O⁺. NO₃⁻ is the conjugate base of a strong acid and is a spectator.'
    },
    {
      q: 'Which equation correctly explains why an NH₄NO₃ solution is acidic?',
      type: 'mcq',
      choices: [
        'NO₃⁻ + H₂O ⇌ HNO₃ + OH⁻',
        'NH₄NO₃ → NH₃ + HNO₃',
        'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻',
        'NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'NH₄⁺ is the conjugate acid of the weak base NH₃, so it donates a proton to water (Kₐ = Kw/Kb = 5.6 × 10⁻¹⁰). Nitrate does not hydrolyze.'
    },
    {
      q: 'Why is a 0.10 M H₃PO₄ solution much more acidic than a 0.10 M NaH₂PO₄ solution?',
      type: 'mcq',
      choices: [
        'H₂PO₄⁻ is a strong base',
        'Na⁺ neutralizes the acid',
        'Removing H⁺ from the neutral H₃PO₄ molecule is much easier than removing H⁺ from the negatively charged H₂PO₄⁻ ion (Kₐ₁ ≫ Kₐ₂)',
        'H₃PO₄ is a strong acid that ionizes completely'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'Kₐ₁ = 7.5 × 10⁻³ vs Kₐ₂ = 6.2 × 10⁻⁸. The negative charge on H₂PO₄⁻ holds the remaining protons more tightly. H₃PO₄ is a moderate (not strong) acid.'
    },
    {
      q: 'What is the purpose of testing a solution with wide-range pH paper before narrow-range paper?',
      type: 'mcq',
      choices: [
        'Wide-range paper is more accurate',
        'It gives a rough pH so you know which narrow-range paper (window) to use for a more precise reading',
        'Narrow-range paper only works on strong acids',
        'It calibrates the pH meter'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Narrow-range papers cover only a small pH window. The wide-range result tells you which window applies; the narrow-range paper then refines the estimate.'
    },
    {
      q: 'Distilled water left open to the air usually reads a pH of about 5.5–6 rather than 7.0. The best explanation is:',
      type: 'mcq',
      choices: [
        'Water dissolves CO₂ from the air, forming carbonic acid (H₂CO₃)',
        'Distilled water contains dissolved NaOH',
        'The pH meter is always off by one unit',
        'Pure water is always acidic'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'CO₂(g) + H₂O(l) ⇌ H₂CO₃(aq), a weak acid that lowers the pH of unbuffered pure water. The same equilibrium is why carbonated water is acidic.'
    },
    {
      q: 'Which of these hydrated ions would you expect to be the STRONGEST acid?',
      type: 'mcq',
      choices: ['Na(H₂O)₆⁺', 'Zn(H₂O)₄²⁺', 'Ca(H₂O)₆²⁺', 'Al(H₂O)₆³⁺'],
      correct: 3,
      difficulty: 'H',
      explanation: 'Higher charge (and smaller radius) on the metal pulls more electron density from the O–H bonds of the coordinated waters, making them easier to ionize. Al³⁺ (3+, small) is the most acidic; Na⁺ is essentially neutral.'
    },
    {
      q: 'The pH meter reads 3.40 for a solution. Calculate [H₃O⁺] in mol/L.',
      type: 'math',
      correct: 3.98e-4,
      tolerance: 0.03,
      unit: 'M',
      hint: '[H₃O⁺] = 10⁻ᵖᴴ',
      difficulty: 'E',
      explanation: '[H₃O⁺] = 10⁻³·⁴⁰\n= 3.98 × 10⁻⁴ M (≈ 4.0 × 10⁻⁴ M, 2 sig figs because the pH has 2 decimal places).'
    },
    {
      q: 'The NaH₂PO₄ solution has a measured pH of 4.67. Calculate [OH⁻].',
      type: 'math',
      correct: 4.68e-10,
      tolerance: 0.04,
      unit: 'M',
      hint: 'Find [H₃O⁺] first, then use Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ (or pOH = 14 − pH).',
      difficulty: 'M',
      explanation: '[H₃O⁺] = 10⁻⁴·⁶⁷ = 2.14 × 10⁻⁵ M\n[OH⁻] = 1.0 × 10⁻¹⁴ / 2.14 × 10⁻⁵ = 4.7 × 10⁻¹⁰ M\nCheck: pOH = 14.00 − 4.67 = 9.33 → 10⁻⁹·³³ = 4.7 × 10⁻¹⁰ M.'
    },
    {
      q: 'Acetic acid (Kₐ = 1.8 × 10⁻⁵) is tested at 0.10 M. Predict the pH.',
      type: 'math',
      correct: 2.87,
      tolerance: 0.01,
      unit: 'pH units',
      hint: 'Weak acid: [H₃O⁺] ≈ √(Kₐ × C) when x is small compared with C.',
      difficulty: 'M',
      explanation: 'HA ⇌ H⁺ + A⁻; x²/(0.10 − x) = 1.8 × 10⁻⁵\nAssume x ≪ 0.10: x = √(1.8 × 10⁻⁵ × 0.10) = √(1.8 × 10⁻⁶) = 1.34 × 10⁻³ M\n(1.34 × 10⁻³ / 0.10 = 1.3% < 5%, assumption OK)\npH = −log(1.34 × 10⁻³) = 2.87'
    },
    {
      q: 'Solution A has pH 2.0 and solution B has pH 4.0. How many times greater is [H₃O⁺] in A than in B?',
      type: 'math',
      correct: 100,
      tolerance: 0.01,
      unit: 'times',
      hint: 'Each pH unit is a factor of 10.',
      difficulty: 'E',
      explanation: '[H₃O⁺]A / [H₃O⁺]B = 10⁻²·⁰ / 10⁻⁴·⁰ = 10² = 100 times greater.'
    },
    {
      q: 'True or False: Because Zn(NO₃)₂ and NH₄NO₃ give similar colors on wide-range pH paper, they must be acids of identical strength.',
      type: 'tf',
      correct: 1,
      difficulty: 'M',
      explanation: 'False. Wide-range paper is only good to about ±1 pH unit, so acids that differ by a few tenths of a pH unit look the same. The narrow-range paper and especially the pH meter can distinguish them — that is the point of comparing three methods.'
    },
    {
      q: 'Explain why the experiment uses three different methods to determine pH (wide-range paper, narrow-range paper, pH meter), and what this tells us about determining acid strength.',
      type: 'short',
      answer:
        'The three methods differ in precision. Wide-range paper gives a quick estimate (±1 unit) that tells you which narrow-range paper to use; narrow-range paper refines the value to a few tenths; the pH meter gives the most precise reading (±0.01–0.05). Because acid strength is judged from small pH differences between isomolar solutions, the more precise the measurement, the more reliably acids of similar strength (e.g., acetic acid vs. Al(NO₃)₃, Zn(NO₃)₂ vs. NH₄NO₃) can be ranked. The final ranking should use the pH-meter values.',
      keyPoints: [
        'Wide-range paper = rough estimate; used to pick the narrow-range paper',
        'Narrow-range paper = more precise; pH meter = most precise',
        'Acids of similar strength differ by only small pH amounts',
        'Rank with the most precise (meter) data; compare to Table 7.1'
      ],
      difficulty: 'E',
      explanation: 'This is the Objective question on the Exp 7 report sheet.'
    },
    {
      q: 'Write the chemical equations showing why solutions of Al(NO₃)₃, Zn(NO₃)₂ and NH₄NO₃ are acidic, and explain the common idea.',
      type: 'short',
      answer:
        'Al(H₂O)₆³⁺ + H₂O ⇌ Al(H₂O)₅OH²⁺ + H₃O⁺\nZn(H₂O)₄²⁺ + H₂O ⇌ Zn(H₂O)₃OH⁺ + H₃O⁺\nNH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺\nIn each case a cation donates a proton to water, producing H₃O⁺. The metal cations polarize (pull electron density from) the O–H bonds of their coordinated water molecules; NH₄⁺ is the conjugate acid of the weak base NH₃. Nitrate is the conjugate base of the strong acid HNO₃ and does not react.',
      keyPoints: [
        'Three correct hydrolysis equations producing H₃O⁺',
        'Metal ions are hydrated complex ions; charge weakens O–H bonds',
        'NH₄⁺ is the conjugate acid of a weak base',
        'NO₃⁻ is a spectator (conjugate base of a strong acid)'
      ],
      difficulty: 'M',
      explanation: 'Report question 6. Note the manual misprints Al(NO₃)₃ as "Al(NO₃)₂" and the hydrated ion as "Al(H₃O)₆³⁺".'
    },
    {
      q: 'Arrange the household substances (vinegar, carbonated water, tap water, distilled water) in order of decreasing acidity and justify each placement.',
      type: 'short',
      answer:
        'Vinegar (pH ~2.5–3; ~5% acetic acid) > carbonated water (pH ~3.5–4; dissolved CO₂ forms H₂CO₃) > distilled water (pH ~5.5–6; absorbs CO₂ from the air, unbuffered) > tap water (pH ~7–8; dissolved carbonates/minerals buffer it near neutral or slightly basic).',
      keyPoints: [
        'Correct order: vinegar > carbonated > distilled > tap',
        'Vinegar acidity from acetic acid',
        'Carbonated & distilled water acidity from CO₂/H₂CO₃',
        'Tap water near neutral/basic due to dissolved minerals'
      ],
      difficulty: 'E',
      explanation: 'Report question 7. Your measured values may vary, but the order and reasons should match.'
    },
    {
      q: 'ESSAY: A classmate claims "HCl is a stronger acid than acetic acid because HCl has more hydrogen in it." Using your Experiment 7 data and principles (isomolar solutions, extent of ionization, conjugate bases, the pH scale), write a paragraph that corrects this claim and explains how the experiment actually ranks acid strength.',
      type: 'essay',
      answer:
        'Both HCl and CH₃COOH can donate one acidic proton, so the number of H atoms is not what matters (acetic acid actually has four H atoms, but only the –COOH hydrogen is acidic). Acid strength is the extent to which an acid transfers its proton to water. In Experiment 7, isomolar solutions are prepared so the only difference between them is how completely each ionizes. HCl ionizes essentially 100%, so a 0.10 M solution has [H₃O⁺] ≈ 0.10 M and pH ≈ 1; acetic acid ionizes only ~1.3% (Kₐ = 1.8 × 10⁻⁵), giving [H₃O⁺] ≈ 1.3 × 10⁻³ M and pH ≈ 2.9 — about 75 times less H₃O⁺. The pH meter, the most precise of the three methods, shows this difference clearly. The result is consistent with Table 7.1: HCl is a very strong acid whose conjugate base Cl⁻ is negligible, while CH₃COOH is a weak acid whose conjugate base CH₃COO⁻ is a moderate base. Therefore acids are ranked by the pH (or [H₃O⁺]) of equal-concentration solutions, not by counting hydrogen atoms.',
      keyPoints: [
        'Strength = extent of ionization (proton transfer to water), not number of H atoms',
        'Isomolar solutions isolate the variable',
        'Quantitative comparison: HCl pH ≈ 1 (100%) vs acetic pH ≈ 2.9 (~1%)',
        'Most precise pH method (meter) used for ranking',
        'Conjugate-base argument / agreement with Table 7.1'
      ],
      difficulty: 'H',
      explanation: 'Essay answers on the final are graded on correct concepts, supporting data or equations, and clear complete sentences.'
    }
  ]
};
