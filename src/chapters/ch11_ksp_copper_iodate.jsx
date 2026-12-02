import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip } from '../components/Visual.jsx';
import { BeerLawPlot, VacuumFiltration } from '../components/Diagrams.jsx';

// Visible spectrum bar: shows that 580 nm (yellow-orange) light is what a blue solution absorbs.
function SpectrumBar({ maxWidth = 520 }) {
  const stops = [
    ['0%', '#7c3aed'], ['17%', '#2563eb'], ['33%', '#06b6d4'], ['45%', '#22c55e'],
    ['60%', '#eab308'], ['75%', '#f97316'], ['100%', '#dc2626']
  ];
  const x = (nm) => 20 + ((nm - 400) / 300) * 480;
  return (
    <svg viewBox="0 0 520 130" width="100%" style={{ maxWidth }} role="img" aria-label="Visible spectrum with 580 nm marked">
      <defs>
        <linearGradient id="vis11" x1="0" x2="1" y1="0" y2="0">
          {stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
        </linearGradient>
      </defs>
      <rect x="20" y="40" width="480" height="30" fill="url(#vis11)" rx="4" />
      {[400, 450, 500, 550, 600, 650, 700].map((nm) => (
        <text key={nm} x={x(nm)} y="86" fontSize="10" textAnchor="middle" fill="#334155">{nm}</text>
      ))}
      <text x="260" y="102" fontSize="11" textAnchor="middle" fill="#334155">wavelength (nm)</text>
      <line x1={x(580)} y1="30" x2={x(580)} y2="74" stroke="#0f172a" strokeWidth="2.5" />
      <text x={x(580)} y="24" fontSize="11" textAnchor="middle" fontWeight="700" fill="#0f172a">580 nm set on SPEC 200</text>
      <text x="20" y="122" fontSize="11" fill="#1d4ed8">[Cu(NH₃)₄]²⁺ absorbs yellow-orange light → the light that passes through looks deep blue (the complementary colour)</text>
    </svg>
  );
}

export default {
  id: 11,
  label: 'Exp 11',
  longLabel: 'Experiment 11',
  pages: '76–81, 95',
  title: 'Ksp of Copper(II) Iodate (Spectrophotometry)',
  subtitle: 'Beer’s-law calibration curve → [Cu²⁺] in a saturated Cu(IO₃)₂ solution → Ksp',
  objective:
    'To determine the solubility-product constant (Ksp) of the slightly soluble salt copper(II) iodate by measuring [Cu²⁺] in its saturated solution with a spectrophotometer and a Beer’s-law calibration curve. Ksp is simply the equilibrium constant (Keq) written for a solid dissolving into its ions — the solid is left out of the expression.',
  blocks: [
    {
      id: 'ksp-concept',
      title: 'What Ksp Means (and how it relates to Keq)',
      subtitle: 'Dissolution equilibrium of a slightly soluble salt',
      images: [
        { src: 'ch11_ksp/11b_ksp_questions_p79.png', alt: 'Lab manual p.79 — report questions 9–10: iodate concentration and the Ksp expression for Cu(IO₃)₂', caption: 'Report sheet p.79: iodate concentration and Ksp expression' }
      ],
      content: (
        <>
          <p>
            Copper(II) iodate is only slightly soluble. When excess solid sits in water, a <strong>dynamic equilibrium</strong> forms between
            the undissolved solid and its dissolved ions. The equilibrium constant for this dissolution is called the
            <strong> solubility-product constant, Ksp</strong>. Like every K, it is products over reactants with coefficients as exponents —
            but the pure solid has an activity of 1, so it drops out. That is the entire answer to the report question
            “How are Ksp and Keq related?”: <em>Ksp is a Keq for a dissolution reaction.</em>
          </p>
          <Eq label="dissolution">Cu(IO₃)₂(s) ⇌ Cu²⁺(aq) + 2 IO₃⁻(aq)</Eq>
          <Eq label="Ksp expression">Ksp = [Cu²⁺][IO₃⁻]²</Eq>
          <p>
            The stoichiometry is what lets you get away with measuring only <em>one</em> ion. Every formula unit that dissolves releases
            one Cu²⁺ and two IO₃⁻, so in a solution made only from the solid (no common ion), [IO₃⁻] = 2[Cu²⁺]. If the molar solubility is <em>s</em>:
          </p>
          <Table
            headers={['ICE row', 'Cu(IO₃)₂(s)', 'Cu²⁺', 'IO₃⁻']}
            rows={[
              ['Initial', 'solid', '0', '0'],
              ['Change', '−s', '+s', '+2s'],
              ['Equilibrium', 'solid', 's', '2s']
            ]}
          />
          <Eq note="so Ksp can be written entirely in terms of the measured [Cu²⁺] = s">Ksp = (s)(2s)² = 4s³</Eq>
          <Callout kind="info" title="Why we only measure copper">
            Cu²⁺ (especially as the ammonia complex) is coloured and absorbs visible light, so a spectrophotometer can “see” it. Iodate and
            sulfate ions are colourless — their extinction coefficient in the visible range is zero — so they are invisible to the instrument.
            We measure the coloured ion and use the 1 : 2 ratio to get the other.
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Ksp is constant at a given temperature; solubility (s) is the concentration that actually dissolves.</li>
            <li>Smaller Ksp → less soluble (only compare directly for salts with the same ion ratio).</li>
            <li>Literature Ksp for Cu(IO₃)₂ at 25 °C ≈ 6.9 × 10⁻⁸ to 7.4 × 10⁻⁸ (s ≈ 2.6 × 10⁻³ M).</li>
          </ul>
        </>
      )
    },
    {
      id: 'beers-law',
      title: 'Beer’s Law & the Spectrophotometer',
      subtitle: 'A = εℓc reduces to A = kM',
      images: [
        { src: 'ch11_ksp/11a_beers_law_p76.png', alt: 'Lab manual p.76 — Beer’s law A = c·ℓ·ε and its simplification to A = kM', caption: 'Manual p.76: Beer’s law' },
        { src: 'appendix/A1_spectrophotometer_diagram_p95.png', alt: 'Lab manual p.95 Appendix A, Figure 1 — internal diagram of a spectrometer: lamp, lens, monochromator, sample cuvette, detector, amplifier, readout', caption: 'Appendix A (p.95): light path inside the spectrophotometer' }
      ],
      content: (
        <>
          <p>
            A spectrophotometer sends light of a single selected wavelength (chosen by the <strong>monochromator</strong>) through the sample in
            a <strong>cuvette</strong> and compares how much reaches the <strong>detector</strong>. The more absorbing species in the path, the
            less light gets through and the higher the <strong>absorbance, A</strong>. Beer’s law says absorbance is directly proportional to
            concentration:
          </p>
          <Eq label="Beer’s law">A = ε · ℓ · c</Eq>
          <p>
            ε (the molar extinction/absorptivity coefficient) is a property of the absorbing ion at that wavelength, and ℓ (path length, the
            cuvette width ≈ 1 cm) never changes in this lab — so the manual lumps them together into one constant, <strong>k</strong>. A graph of
            A (y) versus M (x) is then a straight line through the origin whose slope is k.
          </p>
          <Eq label="working form">A = k M   →   M = A / k</Eq>
          <Figure caption="Calibration (standard) curve: plot the standards, draw the best-fit line through the origin, read the unknown.">
            <BeerLawPlot xLabel="[Cu²⁺] (M)" yLabel="Absorbance at 580 nm" unknownA={0.32} title="Standard curve — Cu²⁺ as [Cu(NH₃)₄]²⁺" />
          </Figure>
          <Figure caption="Why 580 nm: a solution absorbs the complementary colour of what you see.">
            <SpectrumBar />
          </Figure>
          <Callout kind="warn" title="Manual wording to watch (p.76–77)">
            <ul className="list-disc ml-5 space-y-1">
              <li>The manual calls 580 nm “blue light.” 580 nm is actually <strong>yellow-orange</strong> light. The copper–ammonia complex
                <em> looks</em> blue because it <em>absorbs</em> yellow-orange — that is exactly why we measure at 580 nm.</li>
              <li>p.76 mentions the “Spec 20”; the instrument in Appendix A is the <strong>SPEC 200</strong> (Spectronic 200). Same idea.</li>
              <li>The Part I heading says “Copper(II) Iodate standard solutions,” but the standards are made from <strong>CuSO₄</strong> stock;
                only the unknown is copper(II) iodate.</li>
            </ul>
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Common sense version of Beer’s law: the deeper the blue, the more copper.</li>
            <li>Your eyes can estimate; the instrument + graph gives a far better number.</li>
            <li>Beer’s law is most reliable when the unknown falls <em>within</em> the range of the standards.</li>
          </ul>
        </>
      )
    },
    {
      id: 'procedure-standards',
      title: 'Part I — Making & Reading the Standards',
      subtitle: 'MᶜVᶜ = MᵈVᵈ, ammonia, blank, cuvette technique',
      images: [
        { src: 'appendix/A2_spec200_operation_p95.png', alt: 'Lab manual p.95 Appendix A — step-by-step SPEC 200 operation: absorbance mode, wavelength, cuvette notch to the left, zero with blank', caption: 'Appendix A: SPEC 200 operating steps' }
      ],
      content: (
        <>
          <p>
            Five standards are made by delivering 2.5, 5.0, 7.5, 10.0 and 12.5 mL of ≈ 0.01 M CuSO₄ stock from a burette into 25.00-mL
            volumetric flasks, adding 0.25 mL (~3 drops) of concentrated NH₃ to each, and diluting to the mark with distilled water. Each
            concentration comes from the dilution equation — moles of Cu²⁺ are the same before and after diluting.
          </p>
          <Worked
            title="Molarity of standard #1 (report Q2)"
            given="Mᶜ = 0.0100 M CuSO₄ (read the exact value off the bottle), Vᶜ = 2.50 mL, Vᵈ = 25.00 mL"
            steps={[
              'MᶜVᶜ = MᵈVᵈ  →  Mᵈ = MᶜVᶜ / Vᵈ',
              'Mᵈ = (0.0100 M)(2.50 mL) / (25.00 mL)',
              'Mᵈ = 1.00 × 10⁻³ M'
            ]}
            answer="[Cu²⁺] in standard #1 = 1.00 × 10⁻³ M"
          />
          <Table
            headers={['Flask', 'mL of 0.0100 M stock', 'Final volume', '[Cu²⁺] (M)']}
            rows={[
              ['#1', '2.50', '25.00 mL', '1.00 × 10⁻³'],
              ['#2', '5.00', '25.00 mL', '2.00 × 10⁻³'],
              ['#3', '7.50', '25.00 mL', '3.00 × 10⁻³'],
              ['#4', '10.00', '25.00 mL', '4.00 × 10⁻³'],
              ['#5', '12.50', '25.00 mL', '5.00 × 10⁻³']
            ]}
          />
          <Callout kind="warn" title="Manual slip (p.77, step 9)">
            The manual says the concentration “is roughly doubling with each solution.” It isn’t — it increases <strong>linearly</strong>
            (1×, 2×, 3×, 4×, 5× the first standard). Absorbance therefore rises in equal steps; #2 is double #1, but #3 is only 1.5× #2.
          </Callout>
          <h4 className="font-semibold text-slate-900">Why each procedure step matters</h4>
          <Table
            headers={['Step', 'Reason']}
            rows={[
              ['Add concentrated NH₃ to every standard AND the unknown', 'NH₃ displaces water ligands: Cu(H₂O)₄²⁺ (pale blue) → Cu(NH₃)₄²⁺ (deep blue). The larger ε greatly increases sensitivity at low [Cu²⁺]. Treating all solutions the same keeps k identical.'],
              ['Set wavelength to 580 nm', 'Near the absorbance maximum of the copper–ammonia complex → biggest, most sensitive signal.'],
              ['Zero (“0.00”) with a distilled-water blank', 'Cancels absorbance from the cuvette glass and solvent so A reflects only the copper complex.'],
              ['Wipe clear sides with a Kimwipe; hold by frosted sides', 'Fingerprints, droplets and smudges scatter/absorb light → falsely high A.'],
              ['Notch (V) to the left, same orientation each time', 'Light passes through the same clear faces every reading.'],
              ['Use the same cuvette; read most dilute (#1) first', 'Any carry-over contaminates the next, more concentrated solution only slightly.'],
              ['Rinse cuvette twice with the next solution', 'Prevents dilution/contamination by the previous liquid.'],
              ['Fill ~¾ full, don’t overfill; no bubbles', 'Beam must pass through liquid; bubbles scatter light.']
            ]}
          />
          <p className="text-sm">
            Ammonia and water are both <strong>ligands</strong> — they donate a lone pair to Cu²⁺, forming <strong>coordinate covalent bonds</strong>
            (one atom supplies both electrons). Cu²⁺ binds 4 ligands; the manual also notes Ag⁺ binds 2, Fe²⁺/Fe³⁺ bind 6, Zn²⁺ binds 4.
          </p>
        </>
      )
    },
    {
      id: 'saturated-solution',
      title: 'Part II — The Saturated Cu(IO₃)₂ Solution',
      subtitle: 'Preparation, dilution, and reading the unknown',
      images: [],
      content: (
        <>
          <p>
            Copper(II) iodate is hard to buy, so it is precipitated fresh by mixing CuSO₄ and KIO₃ solutions <strong>stoichiometrically</strong>
            (neither in excess). That matters: if either ion were in excess, the common-ion effect would push [Cu²⁺] and [IO₃⁻] away from the
            1 : 2 ratio and the simple “[IO₃⁻] = 2[Cu²⁺]” assumption would fail. The solution is filtered, and you pipette 2.00 mL of the
            <strong> clear filtrate</strong> (no sediment!) into a 10-mL volumetric flask, add 2 drops of concentrated NH₃, and dilute to the mark.
          </p>
          <Eq>Cu²⁺(aq) + 2 IO₃⁻(aq) → Cu(IO₃)₂(s)   (precipitation used to prepare the saturated solution)</Eq>
          <Figure caption="Solid is removed by filtration so only dissolved ions remain — suspended particles would scatter light and inflate A.">
            <VacuumFiltration />
          </Figure>
          <Callout kind="tip" title="If the absorbance is off the top of your graph">
            The manual says to dilute 50 : 50 with water until the reading falls within the standards. Keep track of every dilution — each one
            multiplies the dilution factor you must undo at the end.
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li><strong>No sediment</strong>: undissolved solid isn’t “dissolved Cu²⁺” and would scatter light → falsely high Ksp.</li>
            <li>The 2.00 mL → 10.00 mL step is a <strong>5× dilution</strong>; you read the <em>diluted</em> concentration off the graph.</li>
            <li>Waste: all copper solutions go in the labelled copper waste container — never the sink.</li>
          </ul>
        </>
      )
    },
    {
      id: 'calculations',
      title: 'From Absorbance to Ksp — Full Calculation Chain',
      subtitle: 'Report questions 4–11',
      images: [],
      content: (
        <>
          <p>
            The report walks you through the same chain every time. Learn it as a flowchart: <strong>A → (graph or A = kM) → diluted [Cu²⁺] →
            undo dilution → saturated [Cu²⁺] = s → [IO₃⁻] = 2s → Ksp</strong>. The manual wants the slope k from the <em>best-fit line</em>
            (all five standards), not from two arbitrary points, and asks you to compare the graphical reading with the A = kM calculation — they
            should agree.
          </p>
          <Worked
            title="Example data set (realistic numbers)"
            given="Best-fit slope k = 48.5 M⁻¹; diluted saturated solution A = 0.026; dilution 2.00 mL → 10.00 mL"
            steps={[
              'Diluted [Cu²⁺] = A / k = 0.026 / 48.5 M⁻¹ = 5.36 × 10⁻⁴ M  (should match what you read off the graph)',
              'Undo the dilution: MᶜVᶜ = MᵈVᵈ → Mᶜ = (5.36 × 10⁻⁴ M)(10.00 mL) / (2.00 mL) = 2.68 × 10⁻³ M',
              'So in the saturated solution [Cu²⁺] = s = 2.68 × 10⁻³ M',
              '[IO₃⁻] = 2[Cu²⁺] = 2(2.68 × 10⁻³) = 5.36 × 10⁻³ M',
              'Ksp = [Cu²⁺][IO₃⁻]² = (2.68 × 10⁻³)(5.36 × 10⁻³)² = (2.68 × 10⁻³)(2.873 × 10⁻⁵)',
              'Check with 4s³: 4(2.68 × 10⁻³)³ = 4(1.925 × 10⁻⁸) = 7.70 × 10⁻⁸'
            ]}
            answer="Ksp ≈ 7.7 × 10⁻⁸ (literature ≈ 6.9–7.4 × 10⁻⁸)"
          />
          <Callout kind="danger" title="The #1 mistake">
            Forgetting to undo the 5× dilution. The graph gives the concentration <em>in the cuvette</em>, not in the saturated solution. Missing
            it makes s 5× too small and Ksp 5³ = 125× too small.
          </Callout>
          <h4 className="font-semibold text-slate-900">Same chain, different salt — the BaF₂ questions (report Q12–13)</h4>
          <Worked
            title="Q12 · [Ba²⁺] when [F⁻] = 0.035 M (common ion present)"
            given="BaF₂(s) ⇌ Ba²⁺ + 2F⁻,  Ksp = 1.8 × 10⁻⁷"
            steps={[
              'Ksp = [Ba²⁺][F⁻]²',
              '[Ba²⁺] = Ksp / [F⁻]² = 1.8 × 10⁻⁷ / (0.035)²',
              '= 1.8 × 10⁻⁷ / 1.225 × 10⁻³'
            ]}
            answer="[Ba²⁺] = 1.5 × 10⁻⁴ M"
          />
          <Worked
            title="Q13 · [Ba²⁺] in pure water saturated with BaF₂"
            given="No common ion: [Ba²⁺] = s, [F⁻] = 2s"
            steps={[
              'Ksp = (s)(2s)² = 4s³',
              's³ = 1.8 × 10⁻⁷ / 4 = 4.5 × 10⁻⁸',
              's = (4.5 × 10⁻⁸)^(1/3) = 3.56 × 10⁻³ M'
            ]}
            answer="[Ba²⁺] = 3.6 × 10⁻³ M — about 24× more than with 0.035 M F⁻ present (common-ion effect)"
          />
          <ExamTip>
            Expect a calculation that hands you a slope (or a couple of standards), an absorbance, and a dilution, then asks for [Cu²⁺], [IO₃⁻]
            and Ksp — show the dilution step and the 2 : 1 ratio explicitly. Also expect “write the Ksp expression,” “how are Ksp and Keq
            related,” and a BaF₂-style common-ion problem. Free-response: why NH₃ is added, why use the same cuvette, why no sediment.
          </ExamTip>
        </>
      )
    },
    {
      id: 'errors',
      title: 'Sources of Error & Graphing',
      subtitle: 'What pushes Ksp high or low',
      images: [],
      content: (
        <>
          <p>
            Because Ksp depends on s <em>cubed</em>, small errors in absorbance get amplified: a 10 % error in [Cu²⁺] becomes roughly a 33 % error
            in Ksp. Think about each error by asking “does this make the measured A too high or too low?”
          </p>
          <Table
            headers={['Error', 'Effect on A', 'Effect on Ksp']}
            rows={[
              ['Sediment / cloudy filtrate in the cuvette', 'too high (scattering)', 'too high'],
              ['Fingerprints / droplets on cuvette', 'too high', 'too high'],
              ['Solution not truly saturated (not at equilibrium)', 'too low', 'too low'],
              ['Forgot to rinse cuvette; water left inside', 'too low (diluted)', 'too low'],
              ['Excess Cu²⁺ or IO₃⁻ when preparing (non-stoichiometric)', '[IO₃⁻] ≠ 2[Cu²⁺]', 'wrong — assumption fails'],
              ['Different amount of NH₃ in sample vs standards', 'k not the same', 'either direction'],
              ['Temperature differs from 25 °C', '—', 'Ksp is temperature-dependent']
            ]}
          />
          <p className="text-sm">
            Graphing rules (manual p.6): absorbance on the y-axis, molarity on the x-axis, labelled axes with units, an even scale, and a
            <strong> best-fit straight line</strong> (not dot-to-dot) that should pass through (0, 0) — the blank.
          </p>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Ksp ∝ s³ → errors in [Cu²⁺] are magnified about threefold.</li>
            <li>Interpolating (inside the standards) is reliable; extrapolating beyond them is not.</li>
          </ul>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Ksp (solubility product)', def: 'Equilibrium constant for a slightly soluble solid dissolving into its ions; the solid is omitted.', tag: 'core', tagColor: 'violet' },
      { term: 'Molar solubility (s)', def: 'Moles of solid that dissolve per litre of saturated solution; here s = [Cu²⁺].' },
      { term: 'Saturated solution', def: 'Solution in equilibrium with undissolved solid — no more will dissolve.' },
      { term: 'Absorbance (A)', def: 'Measure of how much light a sample absorbs; unitless; proportional to concentration.' },
      { term: 'Beer’s law', def: 'A = εℓc; with ε and ℓ constant, A = kM (straight line through origin).', tag: 'law', tagColor: 'sky' },
      { term: 'Extinction coefficient (ε)', def: 'How strongly a species absorbs at a wavelength; colourless SO₄²⁻ and IO₃⁻ have ε = 0 in the visible.' },
      { term: 'Calibration (standard) curve', def: 'Plot of A vs known concentrations used to find an unknown concentration.' },
      { term: 'Blank', def: 'Solvent-only cuvette (distilled water) used to zero the instrument.' },
      { term: 'Cuvette', def: 'Sample cell; two clear sides (one with V-notch) for the beam, two frosted sides for handling.' },
      { term: 'Monochromator', def: 'Part of the spectrophotometer that selects a single wavelength.' },
      { term: 'Ligand', def: 'Molecule/ion with a lone pair that bonds to a metal ion (H₂O, NH₃).' },
      { term: 'Coordinate covalent bond', def: 'Bond in which one atom supplies both shared electrons.' },
      { term: 'Common-ion effect', def: 'Adding an ion already in the equilibrium lowers the solubility of the salt.' }
    ],
    laws: [
      { name: 'Dissolution equilibrium', desc: 'Cu(IO₃)₂(s) ⇌ Cu²⁺(aq) + 2 IO₃⁻(aq)' },
      { name: 'Ksp expression', desc: 'Ksp = [Cu²⁺][IO₃⁻]² = (s)(2s)² = 4s³' },
      { name: 'Beer’s law', desc: 'A = εℓc → A = kM, where k = slope of the calibration line' },
      { name: 'Dilution', desc: 'MᶜVᶜ = MᵈVᵈ (moles of solute unchanged by adding water)' },
      { name: 'Stoichiometric link', desc: '[IO₃⁻] = 2[Cu²⁺] only when the solution was made without excess Cu²⁺ or IO₃⁻' }
    ],
    methods: [
      { name: 'A → Ksp chain', expand: 'Graph · Dilute-back · Double · Cube', desc: 'Read diluted [Cu²⁺] from graph (or A/k) → ×5 to undo 2→10 mL dilution → s → [IO₃⁻] = 2s → Ksp = s(2s)² = 4s³.' },
      { name: 'Spectrophotometer routine', desc: 'Warm up → Absorbance mode → 580 nm → zero with water blank → most-dilute standard first → rinse cuvette twice with each new solution → wipe clear faces → notch left.' },
      { name: 'Common-ion Ksp problem', desc: 'Plug the given ion concentration in directly: [Ba²⁺] = Ksp/[F⁻]². Without a common ion, use the s/2s ICE table.' },
      { name: 'Error direction trick', desc: 'Ask: does the mistake raise or lower A? Higher A → higher [Cu²⁺] → higher Ksp (cubed effect!).' }
    ],
    diagrams: [
      { title: 'Calibration curve', visual: <BeerLawPlot xLabel="[Cu²⁺] (M)" yLabel="Absorbance" unknownA={0.32} maxWidth={360} />, caption: 'Read unknown A across to the line, then down to concentration.' },
      { title: 'Why 580 nm?', visual: <SpectrumBar maxWidth={360} />, caption: 'Blue solution absorbs the complementary yellow-orange light.' }
    ]
  },
  questions: [
    {
      q: 'Which expression is the correct Ksp for copper(II) iodate, Cu(IO₃)₂?',
      type: 'mcq',
      choices: ['Ksp = [Cu²⁺][IO₃⁻]', 'Ksp = [Cu²⁺][IO₃⁻]² / [Cu(IO₃)₂]', 'Ksp = [Cu²⁺][IO₃⁻]²', 'Ksp = [Cu²⁺][2IO₃⁻]'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Products raised to their coefficients; the pure solid is omitted. Cu(IO₃)₂ → Cu²⁺ + 2IO₃⁻, so Ksp = [Cu²⁺][IO₃⁻]².'
    },
    {
      q: 'Why is concentrated NH₃ added to both the CuSO₄ standards and the saturated Cu(IO₃)₂ sample?',
      type: 'mcq',
      choices: [
        'To precipitate the iodate so it does not absorb light',
        'To form deep-blue [Cu(NH₃)₄]²⁺, which absorbs more strongly and increases sensitivity at low [Cu²⁺]',
        'To neutralise sulfuric acid in the stock solution',
        'To raise the solubility of Cu(IO₃)₂ so more dissolves'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'NH₃ replaces H₂O ligands, producing the intensely coloured tetraammine complex. Its larger extinction coefficient gives larger, more measurable absorbances. Treating standards and sample identically keeps the same k.'
    },
    {
      q: 'Which statement about Beer’s law as used in this lab is correct?',
      type: 'mcq',
      choices: [
        'Absorbance is inversely proportional to concentration',
        'A plot of absorbance vs molarity is a straight line whose slope k combines ε and the path length ℓ',
        'Sulfate and iodate ions contribute most of the absorbance at 580 nm',
        'The calibration line should never pass through the origin'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'A = εℓc; ε and ℓ are constant, so A = kM — a straight line through the origin (the blank reads 0). SO₄²⁻ and IO₃⁻ are colourless (ε = 0).'
    },
    {
      q: 'A student forgets to undo the 2.00 mL → 10.00 mL dilution and uses the graph reading directly as the solubility. The reported Ksp will be:',
      type: 'mcq',
      choices: ['5 times too small', '25 times too large', 'Correct, because dilution does not affect Ksp', '125 times too small'],
      correct: 3,
      difficulty: 'H',
      explanation: 'The graph value is 5× smaller than the true s. Ksp = 4s³, so (1/5)³ = 1/125 — the Ksp is 125× too small.'
    },
    {
      q: 'Why are the standards measured starting with the most dilute solution, using the same cuvette rinsed twice with each new solution?',
      type: 'mcq',
      choices: [
        'Dilute solutions warm up the lamp more slowly',
        'Any leftover liquid then only slightly contaminates a more concentrated solution, and rinsing removes most carry-over',
        'The instrument can only be zeroed with a dilute solution',
        'Concentrated solutions damage the cuvette if measured first'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Going dilute → concentrated minimises the relative error from carry-over; rinsing with the next solution prevents dilution by the previous one; one cuvette avoids cuvette-to-cuvette differences.'
    },
    {
      q: 'Some cloudy sediment was accidentally pipetted into the diluted Cu(IO₃)₂ sample. How does this affect the calculated Ksp?',
      type: 'mcq',
      choices: ['Too high', 'Too low', 'No effect', 'Ksp becomes negative'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Suspended particles scatter light, so less reaches the detector and the measured absorbance is too high → [Cu²⁺] too high → Ksp too high.'
    },
    {
      q: 'In a saturated solution prepared only from Cu(IO₃)₂ (no excess of either ion), [IO₃⁻] equals:',
      type: 'mcq',
      choices: ['[Cu²⁺]', '½[Cu²⁺]', '2[Cu²⁺]', '[Cu²⁺]²'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Each formula unit releases one Cu²⁺ and two IO₃⁻ (ICE: s and 2s).'
    },
    {
      q: 'Why does the instrument use 580 nm for the copper–ammonia complex?',
      type: 'mcq',
      choices: [
        'It is the wavelength of blue light, the colour of the solution',
        'It is near the absorbance maximum: the blue solution absorbs yellow-orange light (its complementary colour)',
        'It is the only wavelength the SPEC 200 produces',
        'Iodate absorbs strongly there, giving a combined signal'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Solutions appear the colour they transmit. A blue solution absorbs the complementary yellow-orange region (~580–600 nm). Measuring near λmax gives the most sensitive, linear response. (The manual loosely calls this “blue light.”)'
    },
    {
      q: 'Which pair best describes how Ksp is related to Keq?',
      type: 'mcq',
      choices: [
        'Ksp is a Keq for the dissolution of a solid; the solid is left out of the expression',
        'Ksp is the reciprocal of Keq for any reaction',
        'Ksp equals the molar solubility',
        'Ksp is used only for gases; Keq for solutions'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Ksp is the equilibrium constant for MₓAᵧ(s) ⇌ xMʸ⁺ + yAˣ⁻. Pure solids have activity 1 and are omitted.'
    },
    {
      q: 'Standard #3 is made by diluting 7.50 mL of 0.0100 M CuSO₄ to 25.00 mL. What is its [Cu²⁺]?',
      type: 'math',
      correct: 0.003,
      unit: 'M',
      tolerance: 0.02,
      hint: 'MᶜVᶜ = MᵈVᵈ — solve for Mᵈ.',
      difficulty: 'E',
      explanation: 'Mᵈ = MᶜVᶜ / Vᵈ\n= (0.0100 M)(7.50 mL) / (25.00 mL)\n= 3.00 × 10⁻³ M'
    },
    {
      q: 'The best-fit calibration line has slope k = 50.0 M⁻¹. The diluted saturated Cu(IO₃)₂ solution (2.00 mL diluted to 10.00 mL) reads A = 0.0300. What is [Cu²⁺] in the original saturated solution?',
      type: 'math',
      correct: 0.003,
      unit: 'M',
      tolerance: 0.03,
      hint: 'First M = A/k (that is the diluted solution), then undo the 5× dilution.',
      difficulty: 'M',
      explanation: 'Diluted [Cu²⁺] = A/k = 0.0300 / 50.0 M⁻¹ = 6.00 × 10⁻⁴ M\nUndo dilution: Mᶜ = MᵈVᵈ / Vᶜ = (6.00 × 10⁻⁴ M)(10.00 mL)/(2.00 mL)\n= 3.00 × 10⁻³ M'
    },
    {
      q: 'Using [Cu²⁺] = 3.00 × 10⁻³ M in the saturated solution, calculate Ksp for Cu(IO₃)₂.',
      type: 'math',
      correct: 1.08e-7,
      unit: '(no units)',
      tolerance: 0.03,
      hint: '[IO₃⁻] = 2[Cu²⁺]; Ksp = [Cu²⁺][IO₃⁻]² (or 4s³).',
      difficulty: 'M',
      explanation: '[IO₃⁻] = 2(3.00 × 10⁻³) = 6.00 × 10⁻³ M\nKsp = (3.00 × 10⁻³)(6.00 × 10⁻³)²\n= (3.00 × 10⁻³)(3.60 × 10⁻⁵)\n= 1.08 × 10⁻⁷\nCheck: 4s³ = 4(3.00 × 10⁻³)³ = 4(2.70 × 10⁻⁸) = 1.08 × 10⁻⁷'
    },
    {
      q: 'BaF₂ has Ksp = 1.8 × 10⁻⁷. What is [Ba²⁺] in a saturated solution in which [F⁻] = 0.035 M?',
      type: 'math',
      correct: 1.47e-4,
      unit: 'M',
      tolerance: 0.03,
      hint: 'Ksp = [Ba²⁺][F⁻]² — the fluoride concentration is given, so solve directly.',
      difficulty: 'M',
      explanation: 'Ksp = [Ba²⁺][F⁻]²\n[Ba²⁺] = 1.8 × 10⁻⁷ / (0.035)²\n= 1.8 × 10⁻⁷ / 1.225 × 10⁻³\n= 1.47 × 10⁻⁴ M'
    },
    {
      q: 'What is [Ba²⁺] in a solution made by adding solid BaF₂ (Ksp = 1.8 × 10⁻⁷) to pure water until no more dissolves?',
      type: 'math',
      correct: 0.00356,
      unit: 'M',
      tolerance: 0.03,
      hint: 'Let [Ba²⁺] = s and [F⁻] = 2s, so Ksp = 4s³.',
      difficulty: 'H',
      explanation: 'Ksp = (s)(2s)² = 4s³\ns³ = 1.8 × 10⁻⁷ / 4 = 4.5 × 10⁻⁸\ns = (4.5 × 10⁻⁸)^(1/3) = 3.56 × 10⁻³ M\nCompare with Q above: the common ion F⁻ lowered [Ba²⁺] about 24-fold.'
    },
    {
      q: 'Before reading samples, the spectrophotometer is zeroed using a cuvette filled with a solution called the ________.',
      type: 'fillblank',
      correct: ['blank', 'reference'],
      difficulty: 'E',
      explanation: 'The blank (here distilled water) sets A = 0 so the readings reflect only the absorbing copper complex.'
    },
    {
      q: 'Explain why the saturated copper(II) iodate solution must be prepared by mixing CuSO₄ and KIO₃ stoichiometrically, and why the sample pipetted must contain no sediment.',
      type: 'short',
      answer:
        'The calculation assumes that every Cu²⁺ in solution is accompanied by two IO₃⁻ ions ([IO₃⁻] = 2[Cu²⁺]). If either reagent were in excess, the extra ion would act as a common ion and shift the equilibrium, so [IO₃⁻] would no longer be twice [Cu²⁺] and the calculated Ksp would be wrong. Sediment (undissolved solid) is not dissolved Cu²⁺; particles scatter the light beam, raising the measured absorbance and making [Cu²⁺] and Ksp too high.',
      keyPoints: [
        'Ksp calculation relies on the 1 : 2 ratio [IO₃⁻] = 2[Cu²⁺]',
        'Excess Cu²⁺ or IO₃⁻ = common ion that breaks that ratio',
        'Only dissolved ions belong in the measurement',
        'Solid particles scatter light → A too high → Ksp too high'
      ],
      difficulty: 'M',
      explanation: 'Both requirements protect the assumptions behind the s/2s ICE table and Beer’s law.'
    },
    {
      q: 'Describe how to use your calibration graph AND Beer’s law (A = kM) to find the molarity of the diluted saturated solution, and explain why the two values should agree.',
      type: 'short',
      answer:
        'Graphically: locate the sample’s absorbance on the y-axis, go across to the best-fit line, then straight down to read the molarity on the x-axis. Algebraically: calculate the slope k of the best-fit line (using all standards, not just two points) and solve M = A/k. Both use the same straight line through the origin, so they should give the same diluted concentration; any difference comes from reading the graph imprecisely.',
      keyPoints: [
        'Across from the measured A to the line, then down to the x-axis',
        'k = slope of best-fit line (not two arbitrary points)',
        'M = A / k',
        'Both rely on the same line, so they should agree within reading error'
      ],
      difficulty: 'E',
      explanation: 'This mirrors report questions 4–7.'
    },
    {
      q: 'List three sources of error in this experiment and state whether each would make the experimental Ksp too high or too low.',
      type: 'short',
      answer:
        '(1) Fingerprints or droplets on the cuvette scatter light → absorbance too high → Ksp too high. (2) The Cu(IO₃)₂ solution was not fully saturated / not at equilibrium → too little Cu²⁺ → Ksp too low. (3) Sediment in the sample → scattering → Ksp too high. Others: forgetting to rinse the cuvette (dilutes sample → low), different amounts of NH₃ in standards vs sample (k changes), pipetting/burette errors in making the standards (wrong calibration line), temperature not 25 °C.',
      keyPoints: [
        'Three distinct, specific errors (not just “human error”)',
        'Correct direction for each',
        'Links the error to absorbance, then to [Cu²⁺], then to Ksp'
      ],
      difficulty: 'M',
      explanation: 'Remember the cube: errors in [Cu²⁺] are roughly tripled in Ksp.'
    },
    {
      q: 'ESSAY: Explain how a spectrophotometer and a calibration curve allowed you to determine the Ksp of copper(II) iodate. Include the dissolution equilibrium and Ksp expression, the role of Beer’s law, why ammonia and a blank were used, the full calculation chain from absorbance to Ksp, and how your value compares with the literature value (~7 × 10⁻⁸).',
      type: 'essay',
      answer:
        'Copper(II) iodate dissolves slightly: Cu(IO₃)₂(s) ⇌ Cu²⁺ + 2IO₃⁻, so Ksp = [Cu²⁺][IO₃⁻]². Only Cu²⁺ is coloured, so we measured it. Five CuSO₄ standards (1.00–5.00 × 10⁻³ M, from MᶜVᶜ = MᵈVᵈ) were treated with concentrated NH₃ to form the deep-blue [Cu(NH₃)₄]²⁺ complex, which absorbs strongly near 580 nm and increases sensitivity. The instrument was zeroed with a distilled-water blank to remove cuvette/solvent absorbance. Beer’s law (A = εℓc = kM) predicts a straight line through the origin, so absorbance vs molarity of the standards gave a calibration line with slope k. The filtered saturated solution was diluted 2.00 → 10.00 mL, treated with NH₃, and its absorbance converted to concentration with the graph or M = A/k. Multiplying by 5 undid the dilution to give s = [Cu²⁺]; [IO₃⁻] = 2s; Ksp = 4s³. Typical results are on the order of 10⁻⁷–10⁻⁸, close to the literature ~7 × 10⁻⁸; deviations arise from sediment or smudges (high), unsaturated solution (low), and the cubing that magnifies small concentration errors.',
      keyPoints: [
        'Correct equilibrium and Ksp expression',
        'Beer’s law A = kM and the calibration (standard) curve',
        'Purpose of NH₃ (intense complex, sensitivity) and of the blank',
        'Dilution correction and [IO₃⁻] = 2[Cu²⁺]; Ksp = 4s³',
        'Comparison to literature with specific error sources'
      ],
      difficulty: 'H',
      explanation: 'A strong essay follows the measurement chain in order and names the assumptions at each step.'
    }
  ]
};
