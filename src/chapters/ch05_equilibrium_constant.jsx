import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip } from '../components/Visual.jsx';
import { BeerLawPlot } from '../components/Diagrams.jsx';

/** ICE-table visual for test solution 8 */
function IceTable() {
  const cell = 'px-3 py-2 border border-slate-200 text-center';
  return (
    <div className="overflow-x-auto my-3">
      <table className="min-w-full text-sm border border-slate-200">
        <thead className="bg-slate-100">
          <tr>
            <th className={cell}>Solution 8 (M)</th>
            <th className={cell}>Fe³⁺</th>
            <th className={cell}>SCN⁻</th>
            <th className={cell}>FeNCS²⁺</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={cell + ' font-semibold'}>Initial</td><td className={cell}>1.00 × 10⁻³</td><td className={cell}>6.00 × 10⁻⁴</td><td className={cell}>0</td></tr>
          <tr className="bg-slate-50"><td className={cell + ' font-semibold'}>Change</td><td className={cell}>− x</td><td className={cell}>− x</td><td className={cell}>+ x</td></tr>
          <tr><td className={cell + ' font-semibold'}>Equilibrium</td><td className={cell}>1.00 × 10⁻³ − x</td><td className={cell}>6.00 × 10⁻⁴ − x</td><td className={cell + ' bg-rose-50'}>x = 6.91 × 10⁻⁵ (from the calibration curve)</td></tr>
        </tbody>
      </table>
    </div>
  );
}

export default {
  id: 5,
  label: 'Exp 5',
  longLabel: 'Experiment 5',
  pages: '36–43',
  title: 'Determining an Equilibrium Constant (FeSCN²⁺)',
  subtitle: 'Beer’s-law calibration curve, ICE tables and Kc for Fe³⁺ + SCN⁻ ⇌ FeNCS²⁺',
  objective:
    'To determine the equilibrium constant Kc for Fe³⁺(aq) + SCN⁻(aq) ⇌ FeNCS²⁺(aq) by measuring the absorbance of the red FeNCS²⁺ complex at 447 nm, converting absorbance to concentration with a Beer’s-law calibration curve, and using stoichiometry (ICE tables) to find the equilibrium concentrations of all three ions.',
  blocks: [
    {
      id: 'system',
      title: 'Equilibrium and the iron(III)–thiocyanate system',
      subtitle: 'Law of mass action and the Kc expression',
      images: [
        {
          src: 'ch05_kc/05a_fescn_equilibrium_p36.png',
          alt: 'Fe3+ + SCN- equilibrium equations and Kc expression — lab manual p. 36',
          caption: 'Manual p. 36 — the reaction studied and its mass-action expression.'
        }
      ],
      content: (
        <>
          <p>
            Every reaction runs both forward and backward. At <strong>equilibrium</strong> the forward and reverse rates are equal, so the
            concentrations stop changing (dynamic equilibrium). The <strong>law of mass action</strong> says that the ratio of product to
            reactant concentrations, each raised to its coefficient, is a constant at a given temperature: for aA + bB ⇌ cC + dD,
            Kc = [C]ᶜ[D]ᵈ / [A]ᵃ[B]ᵇ. If you change one concentration, the others shift so that Kc stays the same — only a temperature change
            changes Kc.
          </p>
          <p>
            This lab uses a system where everything is soluble and one species is intensely coloured. Hydrated iron(III), [Fe(H₂O)₆]³⁺, is pale
            yellow; thiocyanate, SCN⁻, is colourless; the complex ion thiocyanatoiron(III), [Fe(H₂O)₅NCS]²⁺, is a deep <strong>blood red</strong>.
            Because water's concentration is essentially constant in dilute solution, the waters of hydration are left out:
          </p>
          <Eq label="[1]">[Fe(H₂O)₆]³⁺(aq) + SCN⁻(aq) ⇌ [Fe(H₂O)₅NCS]²⁺(aq) + H₂O(l)</Eq>
          <Eq label="[2]">Fe³⁺(aq) + SCN⁻(aq) ⇌ FeNCS²⁺(aq)</Eq>
          <Eq label="[3]">Kc = [FeNCS²⁺] / ([Fe³⁺][SCN⁻])</Eq>
          <Callout kind="info" title="Why measure at 447 nm if the complex is red?">
            A solution looks red because it <em>transmits</em> red light and <em>absorbs</em> the complementary colour (blue/blue-green). The
            absorbance maximum of FeNCS²⁺ is at about 447 nm, so that wavelength gives the largest signal and best sensitivity. Fe³⁺ and SCN⁻
            absorb very little there, so absorbance tracks [FeNCS²⁺] alone.
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Kc depends only on temperature; it should come out the same (within error) for all five test solutions.</li>
            <li>Kc ≫ 1 favours products; here Kc is on the order of 10² (typical class results ≈ 100–300).</li>
            <li>All solutions are made in 0.1 M HNO₃ (see the concluding questions for why).</li>
          </ul>
        </>
      )
    },
    {
      id: 'spectrophotometer',
      title: 'Spectrophotometry, Beer’s law & the SPEC 200',
      subtitle: 'A = εbc — absorbance is proportional to concentration',
      images: [
        {
          src: 'appendix/A1_spectrophotometer_diagram_p95.png',
          alt: 'Internal diagram of a spectrophotometer: lamp, lens, monochromator, sample cuvette, detector, amplifier, readout — lab manual p. 95',
          caption: 'Manual p. 95 — light path inside the spectrophotometer.'
        },
        {
          src: 'appendix/A2_spec200_operation_p95.png',
          alt: 'Appendix A step-by-step SPEC 200 operating instructions — lab manual p. 95',
          caption: 'Manual p. 95 — Appendix A operating steps.'
        }
      ],
      content: (
        <>
          <p>
            A spectrophotometer sends white light from a lamp through a <strong>monochromator</strong> (which selects one wavelength), then
            through the sample in a <strong>cuvette</strong> to a <strong>detector</strong>. The instrument reports
            <strong> absorbance</strong>, A = −log(I/I₀), where I₀ is the light reaching the detector through the blank and I is the light through
            the sample. <strong>Beer’s law</strong> states A = εbc (ε = molar absorptivity, b = path length, c = molar concentration). With the same
            cuvette and wavelength, ε and b are constant, so A = kc: a plot of A vs concentration is a straight line through the origin.
          </p>
          <Table
            headers={['Step (Appendix A + procedure)', 'Why it matters']}
            rows={[
              ['Turn on and let warm up ≥ 10 min; set Measurement Mode = Absorbance', 'Lamp output must be stable or readings drift'],
              ['Set λ = 447 nm (coarse knob, then arrow keys)', 'λmax of FeNCS²⁺ → maximum sensitivity'],
              ['Rinse cuvette with several portions of the solution to be measured; fill about ¾ full (don’t overfill)', 'Prevents dilution/contamination by the previous solution'],
              ['Wipe the clear sides with a Kimwipe; handle by the frosted sides', 'Fingerprints and water droplets scatter light → falsely high A'],
              ['Insert with the “V” notch to the left (9 o’clock) so light passes through the clear sides', 'Same orientation every time → same path length'],
              ['Zero (0.00 button) with the blank: 0.2 M Fe(NO₃)₃ diluted with 0.1 M HNO₃, no SCN⁻', 'Subtracts the absorbance of everything except FeNCS²⁺ (including pale-yellow Fe³⁺)'],
              ['Measure standards from most dilute to most concentrated; re-check the zero with the blank before Part B', 'Minimizes carry-over; detects drift']
            ]}
          />
          <Callout kind="warn" title="Common spectrophotometer errors">
            Fingerprints or bubbles on the cuvette, not rinsing with the new solution, inserting the cuvette rotated, forgetting to re-zero,
            and absorbances above ~1 (outside the linear range) all make your [FeNCS²⁺] and therefore Kc wrong.
          </Callout>
        </>
      )
    },
    {
      id: 'standards',
      title: 'Part A — standard solutions & the calibration curve',
      subtitle: 'Huge Fe³⁺ excess drives the reaction to completion',
      images: [
        {
          src: 'ch05_kc/05b_table51_standards_p37.png',
          alt: 'Table 5.1 composition of standard FeNCS2+ solutions: 10.0 mL 0.2 M Fe(NO3)3, 0–5 mL 0.001 M NaSCN, diluted to 25 mL with 0.1 M HNO3 — lab manual p. 37',
          caption: 'Manual p. 37 — Table 5.1, the six calibration solutions.'
        }
      ],
      content: (
        <>
          <p>
            To turn absorbance into concentration you need solutions of <em>known</em> [FeNCS²⁺]. The trick: in each standard, Fe³⁺ is in
            enormous excess (10.0 mL of 0.2 M Fe(NO₃)₃ diluted to 25.00 mL = 0.080 M), while SCN⁻ is tiny (≤ 2.0 × 10⁻⁴ M). By Le Chatelier’s
            principle the large excess of Fe³⁺ pushes equilibrium essentially all the way to the right, so <strong>SCN⁻ is the limiting reagent and
            [FeNCS²⁺] ≈ initial [SCN⁻]</strong>.
          </p>
          <Eq>[FeNCS²⁺]std = [SCN⁻]initial = (0.00100 M × V_SCN) / 25.00 mL</Eq>
          <Table
            headers={['Standard', 'mL 0.00100 M NaSCN', 'mol SCN⁻ (M × L)', '[SCN⁻] = [FeNCS²⁺] (M)', 'Example A at 447 nm']}
            rows={[
              ['Blank', '0', '0', '0', '0.000 (zeroed)'],
              ['1', '1.00', '1.00 × 10⁻⁶', '4.00 × 10⁻⁵', '0.188'],
              ['2', '2.00', '2.00 × 10⁻⁶', '8.00 × 10⁻⁵', '0.376'],
              ['3', '3.00', '3.00 × 10⁻⁶', '1.20 × 10⁻⁴', '0.564'],
              ['4', '4.00', '4.00 × 10⁻⁶', '1.60 × 10⁻⁴', '0.752'],
              ['5', '5.00', '5.00 × 10⁻⁶', '2.00 × 10⁻⁴', '0.940']
            ]}
          />
          <Figure caption="Plot A (y) vs [FeNCS²⁺] (x). Draw ONE best-fit straight line through the origin — do not connect the dots. Example slope k = 4.70 × 10³ M⁻¹.">
            <BeerLawPlot xLabel="[FeNCS²⁺] (M)" yLabel="Absorbance at 447 nm" unknownA={0.37} title="Calibration curve" />
          </Figure>
          <Worked
            title="Worked example — standard 3"
            steps={[
              'mol SCN⁻ = 0.00100 mol/L × 0.00300 L = 3.00 × 10⁻⁶ mol',
              '[SCN⁻] in 25.00 mL = 3.00 × 10⁻⁶ mol ÷ 0.02500 L = 1.20 × 10⁻⁴ M',
              'Because Fe³⁺ is in ~670-fold excess (0.080 M vs 1.2 × 10⁻⁴ M), [FeNCS²⁺] = 1.20 × 10⁻⁴ M',
              'Slope of best-fit line (example): k = 4.70 × 10³ M⁻¹, so later [FeNCS²⁺] = A ÷ 4.70 × 10³'
            ]}
            answer="[FeNCS²⁺] = 1.20 × 10⁻⁴ M"
          />
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Graphing rules (manual p. 6): label axes with units, use ≥ 3 points (here 6), draw a trend line, use decimals not fractions, put exponents in the axis label.</li>
            <li>Pipet each NaSCN volume precisely; fill to the 25-mL mark with 0.1 M HNO₃ (quantitative dilution) and mix well.</li>
          </ul>
        </>
      )
    },
    {
      id: 'test-solutions',
      title: 'Part B — the equilibrium test solutions',
      subtitle: 'Comparable Fe³⁺ and SCN⁻ → all three ions present',
      images: [
        {
          src: 'ch05_kc/05c_table52_test_solutions_p38.png',
          alt: 'Table 5.2 composition of test solutions 6–10: 5 mL 0.002 M Fe(NO3)3, 1–5 mL 0.002 M NaSCN, 0.1 M HNO3 to 10 mL — lab manual p. 38',
          caption: 'Manual p. 38 — Table 5.2. Note the reagents are now 0.002 M.'
        }
      ],
      content: (
        <>
          <p>
            In Part B the Fe³⁺ and SCN⁻ concentrations are <strong>similar</strong> (both 0.002 M stocks), so the reaction does not go to
            completion — appreciable amounts of Fe³⁺, SCN⁻ and FeNCS²⁺ all coexist at equilibrium. That is exactly what you need to calculate Kc.
            Watch the trap: Part B uses 0.002 M Fe(NO₃)₃ (not 0.2 M) and 0.002 M NaSCN (not 0.001 M). Total volume is always 10.0 mL.
          </p>
          <Table
            headers={['Test soln', 'mL Fe(NO₃)₃', 'mL NaSCN', 'mL HNO₃', 'mol Fe³⁺ initial', 'mol SCN⁻ initial', '[Fe³⁺]₀ (M)', '[SCN⁻]₀ (M)']}
            rows={[
              ['6', '5', '1', '4', '1.00 × 10⁻⁵', '2.00 × 10⁻⁶', '1.00 × 10⁻³', '2.00 × 10⁻⁴'],
              ['7', '5', '2', '3', '1.00 × 10⁻⁵', '4.00 × 10⁻⁶', '1.00 × 10⁻³', '4.00 × 10⁻⁴'],
              ['8', '5', '3', '2', '1.00 × 10⁻⁵', '6.00 × 10⁻⁶', '1.00 × 10⁻³', '6.00 × 10⁻⁴'],
              ['9', '5', '4', '1', '1.00 × 10⁻⁵', '8.00 × 10⁻⁶', '1.00 × 10⁻³', '8.00 × 10⁻⁴'],
              ['10', '5', '5', '0', '1.00 × 10⁻⁵', '1.00 × 10⁻⁵', '1.00 × 10⁻³', '1.00 × 10⁻³']
            ]}
          />
          <p className="text-sm">
            Example: mol Fe³⁺ = 0.00200 mol/L × 0.00500 L = 1.00 × 10⁻⁵ mol; [Fe³⁺]₀ = 1.00 × 10⁻⁵ mol ÷ 0.0100 L = 1.00 × 10⁻³ M.
            These columns can be filled in <em>before</em> lab — the manual strongly recommends it.
          </p>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Agitate each solution ~30 s to reach equilibrium, then measure A (re-check the blank first).</li>
            <li>Use separate pipets for each reagent to avoid cross-contamination.</li>
            <li>Waste: all thiocyanatoiron(III) solutions go in the <strong>Waste Salts</strong> container.</li>
          </ul>
        </>
      )
    },
    {
      id: 'kc-calc',
      title: 'Calculating Kc — the ICE table method',
      subtitle: 'Absorbance → [FeNCS²⁺] → what reacted → what is left → Kc',
      images: [
        {
          src: 'ch05_kc/05d_kc_calc_table_p41.png',
          alt: 'Report sheet table C, Calculation of Kc, columns A through G — lab manual p. 41',
          caption: 'Manual p. 41 — report table C. Columns [A]–[G] follow the steps below.'
        }
      ],
      content: (
        <>
          <p>
            The key idea is equation 4 in the manual: every mole of FeNCS²⁺ formed used up exactly one mole of Fe³⁺ and one mole of SCN⁻ (1:1:1).
            So once the calibration curve gives you [FeNCS²⁺] at equilibrium, you can subtract to get the unreacted Fe³⁺ and SCN⁻.
          </p>
          <Eq label="[4]">mol FeNCS²⁺ (equilibrium) = mol Fe³⁺ reacted = mol SCN⁻ reacted</Eq>
          <IceTable />
          <Worked
            title="Worked example — test solution 8 (A = 0.325, slope 4.70 × 10³ M⁻¹)"
            steps={[
              '[A] [FeNCS²⁺]eq = A ÷ slope = 0.325 ÷ 4.70 × 10³ M⁻¹ = 6.91 × 10⁻⁵ M',
              '[B] mol FeNCS²⁺ = 6.91 × 10⁻⁵ M × 0.0100 L = 6.91 × 10⁻⁷ mol',
              '[C] mol Fe³⁺ reacted = mol SCN⁻ reacted = 6.91 × 10⁻⁷ mol',
              '[D] mol Fe³⁺ at eq = 1.00 × 10⁻⁵ − 0.0691 × 10⁻⁵ = 9.31 × 10⁻⁶ mol → [E] [Fe³⁺]eq = 9.31 × 10⁻⁴ M',
              '[F] mol SCN⁻ at eq = 6.00 × 10⁻⁶ − 0.691 × 10⁻⁶ = 5.31 × 10⁻⁶ mol → [G] [SCN⁻]eq = 5.31 × 10⁻⁴ M',
              'Kc = (6.91 × 10⁻⁵) ÷ [(9.31 × 10⁻⁴)(5.31 × 10⁻⁴)] = 6.91 × 10⁻⁵ ÷ 4.94 × 10⁻⁷'
            ]}
            answer="Kc ≈ 1.40 × 10²"
          />
          <Table
            headers={['Soln', 'A', '[FeNCS²⁺]eq', '[Fe³⁺]eq', '[SCN⁻]eq', 'Kc']}
            rows={[
              ['6', '0.113', '2.40 × 10⁻⁵', '9.76 × 10⁻⁴', '1.76 × 10⁻⁴', '140'],
              ['7', '0.221', '4.71 × 10⁻⁵', '9.53 × 10⁻⁴', '3.53 × 10⁻⁴', '140'],
              ['8', '0.325', '6.91 × 10⁻⁵', '9.31 × 10⁻⁴', '5.31 × 10⁻⁴', '140'],
              ['9', '0.425', '9.04 × 10⁻⁵', '9.10 × 10⁻⁴', '7.10 × 10⁻⁴', '140'],
              ['10', '0.520', '1.11 × 10⁻⁴', '8.89 × 10⁻⁴', '8.89 × 10⁻⁴', '140']
            ]}
          />
          <Callout kind="tip" title="Read this table">
            (Idealized data.) As more SCN⁻ is added, more FeNCS²⁺ forms and A increases — yet Kc stays constant. That constancy is the
            whole point: the position of equilibrium changes, the equilibrium <em>constant</em> does not. Report the average Kc.
          </Callout>
          <ExamTip>
            The classic calculation question gives you an absorbance (or [FeNCS²⁺]), the volumes and molarities mixed, and asks for Kc.
            Always: (1) convert mL × M to moles or find diluted initial concentrations, (2) subtract the amount that formed the complex, (3)
            plug equilibrium values (not initial!) into Kc.
          </ExamTip>
        </>
      )
    },
    {
      id: 'conclusions',
      title: 'Concluding questions, errors & what to say on the report',
      images: [],
      content: (
        <>
          <Callout kind="info" title="Concluding Q1 — Why make the blank/standards with 0.2 M Fe(NO₃)₃ in 0.1 M HNO₃ rather than deionized water?">
            Fe³⁺ is a strongly acidic hydrated ion. In plain water it hydrolyzes: [Fe(H₂O)₆]³⁺ ⇌ [Fe(H₂O)₅OH]²⁺ + H⁺ (and on to Fe(OH)₃),
            giving yellow-brown species that absorb near 447 nm and remove free Fe³⁺. The high [H⁺] from HNO₃ shifts that equilibrium left
            (Le Chatelier), keeping iron as Fe³⁺. Using the same HNO₃ medium for the blank as for every sample also means the blank cancels the
            absorbance of everything except FeNCS²⁺ and keeps the ionic strength (and therefore Kc) constant.
          </Callout>
          <Callout kind="info" title="Concluding Q2 — Why can we assume [FeNCS²⁺] = initial [SCN⁻] in the standards?">
            In the standards, [Fe³⁺] = 0.080 M is hundreds of times larger than [SCN⁻] (≤ 2.0 × 10⁻⁴ M). This large excess drives the
            equilibrium essentially completely to the right (Le Chatelier), so virtually every SCN⁻ ion is converted into FeNCS²⁺. SCN⁻ is the
            limiting reagent, and the amount of complex equals the amount of SCN⁻ added.
          </Callout>
          <Table
            headers={['Source of error', 'Effect on Kc']}
            rows={[
              ['Dirty/smudged cuvette, bubbles', 'A too high → [FeNCS²⁺] too high → Kc too high'],
              ['Cuvette not rinsed with the new solution', 'Diluted/contaminated sample; wrong A'],
              ['Pipetting/volumetric errors or mixing up 0.2 M and 0.002 M Fe(NO₃)₃', 'Wrong initial moles → wrong equilibrium concentrations'],
              ['Not waiting ~30 s / not mixing', 'System not at equilibrium'],
              ['Temperature change during lab', 'Kc itself changes with T'],
              ['Poor calibration line (not through origin, too few points)', 'Systematic error in every [FeNCS²⁺]']
            ]}
          />
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Objective in one sentence: use spectrophotometry and stoichiometry to find Kc for the formation of FeNCS²⁺.</li>
            <li>Group discussion: compare average Kc values; scatter comes from technique, while all groups should get the same order of magnitude.</li>
          </ul>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Dynamic equilibrium', def: 'Forward and reverse rates equal; concentrations constant but reactions continue.', tag: 'core', tagColor: 'sky' },
      { term: 'Law of mass action', def: 'At equilibrium, [products]^coeff / [reactants]^coeff = K (constant at fixed T).' },
      { term: 'Kc', def: 'Equilibrium constant in molar concentrations; changes only with temperature.' },
      { term: 'Thiocyanatoiron(III)', def: 'FeNCS²⁺ / [Fe(H₂O)₅NCS]²⁺ — blood-red complex ion, λmax ≈ 447 nm.' },
      { term: 'Absorbance (A)', def: 'A = −log(I/I₀); unitless; proportional to concentration.' },
      { term: 'Beer’s law', def: 'A = εbc; with fixed ε and b, A = kc.', tag: 'core', tagColor: 'sky' },
      { term: 'Calibration (standard) curve', def: 'A vs known concentration; best-fit straight line through origin used to read unknowns.' },
      { term: 'Blank', def: 'Solution with everything except the absorbing species; used to zero the instrument.' },
      { term: 'Cuvette', def: 'Sample cell; clear sides face the light; V notch to the left; wipe with Kimwipe.' },
      { term: 'Limiting reagent (standards)', def: 'SCN⁻, because Fe³⁺ is in huge excess.' },
      { term: 'ICE table', def: 'Initial / Change / Equilibrium bookkeeping for concentrations.' },
      { term: 'Monochromator', def: 'Part of the spectrophotometer that selects a single wavelength.' }
    ],
    laws: [
      { name: 'Reaction', desc: 'Fe³⁺(aq) + SCN⁻(aq) ⇌ FeNCS²⁺(aq)' },
      { name: 'Equilibrium expression', desc: 'Kc = [FeNCS²⁺] / ([Fe³⁺][SCN⁻])' },
      { name: 'Beer’s law', desc: 'A = εbc = k·c → c = A / slope' },
      { name: 'Equation 4', desc: 'mol FeNCS²⁺ formed = mol Fe³⁺ reacted = mol SCN⁻ reacted' },
      { name: 'Dilution', desc: 'M₁V₁ = M₂V₂ (or mol = M × L, then ÷ total volume)' }
    ],
    methods: [
      { name: 'Standard concentration', expand: '0.00100 M × mL SCN ÷ 25.00 mL', desc: '[FeNCS²⁺]std = initial [SCN⁻] because Fe³⁺ is in large excess.' },
      { name: 'Kc in 5 steps', expand: 'A → [FeNCS²⁺] → moles → subtract → Kc', desc: '1) [FeNCS²⁺] = A/slope. 2) × 0.0100 L. 3) Subtract from initial mol Fe³⁺ and SCN⁻. 4) ÷ 0.0100 L. 5) Kc = [FeNCS²⁺]/([Fe³⁺][SCN⁻]).' },
      { name: 'Cuvette routine', expand: 'Rinse · ¾ fill · wipe · V-left · read', desc: 'Same cuvette orientation and the blank re-checked before each set of readings.' }
    ],
    diagrams: [
      { title: 'Beer’s-law calibration', visual: <BeerLawPlot xLabel="[FeNCS²⁺] (M)" yLabel="A (447 nm)" unknownA={0.37} maxWidth={380} />, caption: 'Read the unknown concentration off the best-fit line.' }
    ]
  },
  questions: [
    {
      q: 'What is the correct equilibrium-constant expression for Fe³⁺(aq) + SCN⁻(aq) ⇌ FeNCS²⁺(aq)?',
      type: 'mcq',
      choices: [
        'Kc = [Fe³⁺][SCN⁻] / [FeNCS²⁺]',
        'Kc = [FeNCS²⁺] / ([Fe³⁺][SCN⁻])',
        'Kc = [FeNCS²⁺] / ([Fe³⁺] + [SCN⁻])',
        'Kc = [FeNCS²⁺][H₂O] / ([Fe³⁺][SCN⁻])'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Products over reactants, each raised to its coefficient (all 1). Water is omitted because its concentration is essentially constant in dilute solution.'
    },
    {
      q: 'Why is the absorbance of the solutions measured at 447 nm?',
      type: 'mcq',
      choices: [
        'It is the wavelength of red light, the colour of the complex',
        'It is where Fe³⁺ absorbs most strongly',
        'It is the absorption maximum of FeNCS²⁺, giving the greatest sensitivity',
        'All wavelengths give the same absorbance, so any can be used'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'FeNCS²⁺ appears red because it absorbs blue/blue-green light; its λmax is ≈ 447 nm. Measuring at λmax gives the largest absorbance change per unit concentration.'
    },
    {
      q: 'In the standard solutions (Part A), [FeNCS²⁺] is assumed equal to the initial [SCN⁻]. This is valid because:',
      type: 'mcq',
      choices: [
        'SCN⁻ is in large excess, so all Fe³⁺ reacts',
        'Kc for the reaction is exactly 1',
        'HNO₃ reacts with any unreacted SCN⁻',
        'Fe³⁺ is in large excess, which drives the equilibrium essentially completely to the right so SCN⁻ is limiting'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: '0.080 M Fe³⁺ vs ≤ 2.0 × 10⁻⁴ M SCN⁻: by Le Chatelier the huge excess of Fe³⁺ consumes virtually all SCN⁻, so mol FeNCS²⁺ = mol SCN⁻ added.'
    },
    {
      q: 'Which solution is used to zero (blank) the spectrophotometer in this experiment?',
      type: 'mcq',
      choices: [
        '0.2 M Fe(NO₃)₃ diluted to 25 mL with 0.1 M HNO₃, containing no SCN⁻',
        'Distilled water',
        '0.001 M NaSCN in 0.1 M HNO₃',
        'Standard solution 5'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'The blank (Table 5.1, 0 mL NaSCN) contains every component except the absorbing complex, so zeroing on it removes the contribution of pale-yellow Fe³⁺ and the HNO₃ medium.'
    },
    {
      q: 'A student leaves a fingerprint on the clear side of the cuvette while measuring a test solution. How does this affect the calculated Kc?',
      type: 'mcq',
      choices: [
        'No effect, because the blank corrects for it',
        'Kc is too high, because the measured absorbance and [FeNCS²⁺] are too high',
        'Kc is too low, because the measured absorbance is too low',
        'Kc cannot be calculated'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'The smudge scatters/absorbs light that the blank reading did not include, so A is too high. A larger [FeNCS²⁺] increases the numerator and decreases the equilibrium [Fe³⁺] and [SCN⁻], so Kc is too high.'
    },
    {
      q: 'For the calibration curve, how should the data be graphed?',
      type: 'mcq',
      choices: [
        '[FeNCS²⁺] on the y-axis vs absorbance on the x-axis, connecting each point',
        'Absorbance on the y-axis vs time on the x-axis',
        'Absorbance on the y-axis vs [FeNCS²⁺] on the x-axis with a single best-fit straight line through the origin',
        'Absorbance vs wavelength, reading the peak'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: '"Plot A versus B" puts A on y. Beer’s law predicts a straight line through (0, 0). Draw a trend line — never connect the dots.'
    },
    {
      q: 'As the volume of NaSCN increases from test solution 6 to 10, what happens?',
      type: 'mcq',
      choices: [
        'Absorbance increases but Kc stays approximately constant',
        'Absorbance and Kc both increase',
        'Absorbance stays constant while Kc increases',
        'Absorbance decreases because Fe³⁺ is diluted'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'More SCN⁻ shifts the equilibrium right, so more red complex forms and A rises. Kc depends only on temperature, so it should be the same for every solution.'
    },
    {
      q: 'Why are the test solutions in Part B made with 0.002 M Fe(NO₃)₃ rather than the 0.2 M used in Part A?',
      type: 'mcq',
      choices: [
        'To make the solutions more strongly red',
        'To keep Fe³⁺ and SCN⁻ at comparable concentrations so all three species are present at equilibrium',
        'Because 0.2 M Fe(NO₃)₃ would precipitate',
        'To change the value of Kc'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'With similar concentrations, the reaction does not go to completion. Measurable amounts of reactants and product coexist, which is required to calculate Kc. In Part A completion was the goal.'
    },
    {
      q: 'Which change would alter the value of Kc for this reaction?',
      type: 'mcq',
      choices: [
        'Adding more SCN⁻',
        'Using a different cuvette',
        'Diluting the solution with 0.1 M HNO₃',
        'Changing the temperature'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Concentration changes shift the equilibrium position but do not change K. Only temperature changes the equilibrium constant.'
    },
    {
      q: 'Calculate [FeNCS²⁺] in standard solution 3: 3.00 mL of 0.00100 M NaSCN + 10.0 mL of 0.2 M Fe(NO₃)₃, diluted to 25.00 mL.',
      type: 'math',
      correct: 1.2e-4,
      unit: 'M',
      tolerance: 0.02,
      difficulty: 'E',
      hint: 'Fe³⁺ is in excess, so [FeNCS²⁺] = diluted [SCN⁻]. Use M₁V₁ = M₂V₂.',
      explanation: '[SCN⁻] = (0.00100 M)(3.00 mL) / 25.00 mL = 1.20 × 10⁻⁴ M\nBecause Fe³⁺ (0.080 M) is in large excess, all SCN⁻ forms the complex:\n[FeNCS²⁺] = 1.20 × 10⁻⁴ M'
    },
    {
      q: 'The best-fit calibration line has slope 4.70 × 10³ M⁻¹. A test solution has A = 0.325. What is [FeNCS²⁺]?',
      type: 'math',
      correct: 6.91e-5,
      unit: 'M',
      tolerance: 0.02,
      difficulty: 'E',
      hint: 'A = k·c, so c = A ÷ k.',
      explanation: 'c = A / slope\nc = 0.325 / (4.70 × 10³ M⁻¹)\nc = 6.91 × 10⁻⁵ M'
    },
    {
      q: 'Test solution 7 is 5.00 mL of 0.00200 M Fe(NO₃)₃ + 2.00 mL of 0.00200 M NaSCN + 3.00 mL of 0.1 M HNO₃. The equilibrium [FeNCS²⁺] from the calibration curve is 4.71 × 10⁻⁵ M. Calculate Kc.',
      type: 'math',
      correct: 140,
      unit: '(unitless)',
      tolerance: 0.04,
      difficulty: 'H',
      hint: 'Find initial [Fe³⁺] and [SCN⁻] in the 10.00 mL total, subtract 4.71 × 10⁻⁵ M from each, then use Kc = [FeNCS²⁺]/([Fe³⁺][SCN⁻]).',
      explanation: 'Initial [Fe³⁺] = (0.00200)(5.00 mL)/10.00 mL = 1.00 × 10⁻³ M\nInitial [SCN⁻] = (0.00200)(2.00 mL)/10.00 mL = 4.00 × 10⁻⁴ M\nEquilibrium [Fe³⁺] = 1.00 × 10⁻³ − 4.71 × 10⁻⁵ = 9.53 × 10⁻⁴ M\nEquilibrium [SCN⁻] = 4.00 × 10⁻⁴ − 4.71 × 10⁻⁵ = 3.53 × 10⁻⁴ M\nKc = 4.71 × 10⁻⁵ / [(9.53 × 10⁻⁴)(3.53 × 10⁻⁴)] = 4.71 × 10⁻⁵ / 3.36 × 10⁻⁷\nKc ≈ 140'
    },
    {
      q: 'What is the concentration of Fe³⁺ in the standard solutions of Part A (10.0 mL of 0.200 M Fe(NO₃)₃ diluted to 25.00 mL)?',
      type: 'math',
      correct: 0.08,
      unit: 'M',
      tolerance: 0.02,
      difficulty: 'E',
      hint: 'M₁V₁ = M₂V₂',
      explanation: 'M₂ = M₁V₁ / V₂ = (0.200 M)(10.0 mL) / 25.00 mL = 0.0800 M\nCompare with [SCN⁻] ≤ 2.0 × 10⁻⁴ M — a 400-fold or greater excess.'
    },
    {
      q: 'The light-selecting component inside the spectrophotometer that isolates a single wavelength (e.g., 447 nm) is the ________.',
      type: 'fillblank',
      correct: ['monochromator'],
      difficulty: 'E',
      explanation: 'Lamp → lens → monochromator → sample cuvette → detector → amplifier → readout (Appendix A, Figure 1).'
    },
    {
      q: 'Concluding question 1: Why is the spectrophotometer calibrated with 0.2 M Fe(NO₃)₃ diluted with 0.1 M HNO₃ instead of 0.2 M Fe(NO₃)₃ diluted with deionized water?',
      type: 'short',
      answer:
        'Hydrated Fe³⁺ is acidic and hydrolyzes in water: [Fe(H₂O)₆]³⁺ ⇌ [Fe(H₂O)₅OH]²⁺ + H⁺ (eventually Fe(OH)₃). These hydrolysis products are yellow-brown, absorb near 447 nm, and reduce the amount of free Fe³⁺. Diluting in 0.1 M HNO₃ supplies excess H⁺, which shifts the hydrolysis equilibrium left (Le Chatelier) and keeps iron as Fe³⁺. Also, the blank must have the same matrix (same Fe³⁺ and acid) as the samples so it cancels all absorbance except that of FeNCS²⁺, and the constant ionic strength keeps Kc consistent.',
      keyPoints: [
        'Fe³⁺ hydrolyzes in water to coloured FeOH²⁺/Fe(OH)₃',
        'HNO₃ (H⁺) suppresses hydrolysis by Le Chatelier',
        'Blank must match the sample matrix so only FeNCS²⁺ absorbance is measured',
        'Keeps conditions (ionic strength) the same for all solutions'
      ],
      difficulty: 'H'
    },
    {
      q: 'Concluding question 2: For the standard solutions, why is it valid to assume the equilibrium [FeNCS²⁺] equals the initial [SCN⁻]?',
      type: 'short',
      answer:
        'In the standards, Fe³⁺ (0.080 M after dilution) is in enormous excess over SCN⁻ (at most 2.0 × 10⁻⁴ M). By Le Chatelier’s principle, this large excess of a reactant drives the equilibrium essentially completely to the right. Virtually every SCN⁻ ion is converted to FeNCS²⁺, so SCN⁻ is the limiting reagent and mol FeNCS²⁺ formed = mol SCN⁻ added.',
      keyPoints: [
        'Fe³⁺ in large excess (hundreds of times more than SCN⁻)',
        'Le Chatelier: excess reactant pushes equilibrium to products',
        'SCN⁻ is limiting and essentially completely consumed',
        'Therefore [FeNCS²⁺] = initial [SCN⁻]'
      ],
      difficulty: 'M'
    },
    {
      q: 'Explain how a calibration curve is used in this experiment, including what is plotted, why the line should pass through the origin, and how it gives the equilibrium [FeNCS²⁺] of a test solution.',
      type: 'short',
      answer:
        'Standard solutions of known [FeNCS²⁺] (made with excess Fe³⁺ so [FeNCS²⁺] = [SCN⁻] added) are measured at 447 nm. Absorbance (y-axis) is plotted against [FeNCS²⁺] (x-axis) and a single best-fit straight line is drawn. By Beer’s law A = εbc, so zero concentration gives zero absorbance (the blank was zeroed), and the line passes through the origin. For a test solution, the measured absorbance is located on the line (or divided by the slope, c = A/k) to read the equilibrium [FeNCS²⁺].',
      keyPoints: [
        'Standards have known concentrations (excess Fe³⁺)',
        'A on y-axis vs concentration on x-axis, best-fit line (not connect-the-dots)',
        'Beer’s law A = εbc → linear through origin (blank = 0)',
        'Unknown: c = A/slope or read from graph'
      ],
      difficulty: 'M'
    },
    {
      q: 'ESSAY: Describe how this experiment determines Kc for Fe³⁺ + SCN⁻ ⇌ FeNCS²⁺ from start to finish. Include the purpose of Part A and Part B, the role of Beer’s law, the ICE/stoichiometry reasoning (equation 4), why Kc should be the same for all five test solutions, and two experimental errors with their effect on Kc.',
      type: 'essay',
      answer:
        'The goal is to find Kc = [FeNCS²⁺]/([Fe³⁺][SCN⁻]). Only FeNCS²⁺ is strongly coloured (blood red, λmax ≈ 447 nm), so its concentration can be measured with a spectrophotometer. In Part A, standards are made with a large excess of Fe³⁺ (0.080 M) and small known amounts of SCN⁻, so the equilibrium lies completely to the right and [FeNCS²⁺] equals the SCN⁻ added. Their absorbances are plotted against concentration; by Beer’s law (A = εbc) this gives a straight line through the origin whose slope converts absorbance to concentration. In Part B, Fe³⁺ and SCN⁻ are mixed at comparable concentrations (0.002 M stocks), so all three species are present at equilibrium. Each solution’s absorbance gives [FeNCS²⁺]eq. Because the stoichiometry is 1:1:1, moles of complex formed equal moles of Fe³⁺ and SCN⁻ consumed (equation 4). Subtracting from the initial moles and dividing by the 10.0 mL volume gives [Fe³⁺]eq and [SCN⁻]eq, which are substituted into the Kc expression. Although the five solutions start with different amounts of SCN⁻ and reach different equilibrium positions, Kc depends only on temperature, so all five values should agree (≈10²) and are averaged. Errors: a smudged cuvette or bubbles raises A, which makes [FeNCS²⁺] and Kc too high. Pipetting the wrong reagent concentration (0.2 vs 0.002 M) changes the initial moles and gives a wrong Kc. Not zeroing with the proper blank adds the Fe³⁺ absorbance to every reading.',
      keyPoints: [
        'Part A: excess Fe³⁺ → known [FeNCS²⁺] standards → calibration line',
        'Beer’s law A = εbc, straight line through origin; λ = 447 nm',
        'Part B: comparable concentrations → true equilibrium; A → [FeNCS²⁺]',
        'Equation 4 / ICE: subtract complex formed from initial Fe³⁺ and SCN⁻, then compute Kc',
        'Kc constant at constant T regardless of starting amounts; two errors with direction of effect'
      ],
      difficulty: 'H',
      explanation: 'A strong essay walks through the logic in order and names the direction each error pushes Kc.'
    }
  ]
};
