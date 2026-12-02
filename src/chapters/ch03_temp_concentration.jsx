import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip } from '../components/Visual.jsx';
import { OrderPlots, ArrheniusPlot } from '../components/Diagrams.jsx';

const IMG = {
  rate: { src: 'ch03_kinetics/03a_rate_law_orders_p20.png', alt: 'Rate expression and the three possible graphs for order — lab manual p. 20', caption: 'Manual p. 20 — rate law, Rate ∝ 1/t, and what the graph shape means' },
  arr: { src: 'ch03_kinetics/03b_arrhenius_p21.png', alt: 'Arrhenius equation in linear form, slope = −Ea/R — lab manual p. 21', caption: 'Manual p. 21 — linear Arrhenius form' },
  t1: { src: 'ch03_kinetics/03c_table1_thiosulfate_p23.png', alt: 'Table I: thiosulfate concentration dependence volumes — lab manual p. 23', caption: 'Manual p. 23 — Table I (Part I, total volume 55.0 mL)' },
  irm: { src: 'ch03_kinetics/03d_initial_rate_method_p24.png', alt: 'Initial rate method for the order with respect to thiosulfate — lab manual p. 24', caption: 'Manual p. 24 — initial-rate method for “a”' },
  t2: { src: 'ch03_kinetics/03e_table2_hydronium_p25.png', alt: 'Table II: hydronium concentration dependence volumes — lab manual p. 25', caption: 'Manual p. 25 — Table II (Part II, total volume 70.0 mL)' },
  ea: { src: 'ch03_kinetics/03f_activation_energy_table_p27.png', alt: 'Part III activation energy data table — lab manual p. 27', caption: 'Manual p. 27 — Part III table and Eₐ instructions' }
};

export default {
  id: 3,
  label: 'Exp 3',
  longLabel: 'Experiment 3',
  pages: '19–30',
  title: 'Temperature & Concentration: Rate Law and Eₐ',
  subtitle: 'The “disappearing X” reaction of thiosulfate with acid: find the orders a and b, write the rate law, and measure the activation energy.',
  objective:
    'To determine the rate law for S₂O₃²⁻ + 2H₃O⁺ → S + SO₂ + 3H₂O by finding the order with respect to thiosulfate (a) and hydronium (b), using both a graphical method and the initial-rate method, and to determine the activation energy Eₐ from an Arrhenius plot of ln(1/t) versus 1/T.',
  blocks: [
    {
      id: 'rate-law',
      title: 'The reaction, the rate law, and why rate ∝ 1/t',
      subtitle: 'Rate = k[S₂O₃²⁻]ᵃ[H₃O⁺]ᵇ',
      images: [IMG.rate],
      content: (
        <>
          <Eq label="reaction studied">S₂O₃²⁻(aq) + 2 H₃O⁺(aq) → S(s) + SO₂(g) + 3 H₂O(l)</Eq>
          <p>
            Solid sulfur forms as a colloid that gradually blocks light. The beaker sits on a black “x”; you time how long until the x disappears.
            Every trial stops at the <em>same</em> amount of sulfur (enough to hide the x), so Δconcentration is fixed and
            <strong> rate = Δconc/Δt ∝ 1/t</strong>. A short time means a fast rate. Concentrations are assumed to stay at their initial values during the short time measured.
          </p>
          <Eq note="k = rate constant; a, b = orders (found by experiment, NOT from the coefficients 1 and 2)">Rate = k [S₂O₃²⁻]ᵃ [H₃O⁺]ᵇ</Eq>
          <p>
            The design rule is <strong>change one variable at a time</strong>. Part I varies [S₂O₃²⁻] with [H₃O⁺] and T constant, so Rate = k′[S₂O₃²⁻]ᵃ (k′ = k[H₃O⁺]ᵇ).
            Part II varies [H₃O⁺] with [S₂O₃²⁻] and T constant, so Rate = k″[H₃O⁺]ᵇ. Part III varies only T to find Eₐ. Overall order = a + b.
          </p>
          <Callout kind="warn" title="Manual wording to be careful with">
            The manual says k “is dependent on the reaction rate and temperature.” More precisely, <strong>k depends on temperature</strong> (and on the particular reaction/catalyst) but
            <em> not</em> on concentrations — the rate changes with concentration, k does not. Also, orders a and b are not the stoichiometric coefficients: H₃O⁺ has a coefficient of 2, but its experimental order is usually ≈ 0.
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Doubling a reactant’s concentration: rate ×1 if order 0, ×2 if order 1, ×4 if order 2 → rate ratio = 2ᵃ.</li>
            <li>Collision theory: higher concentration → more collisions; higher temperature → more collisions with energy ≥ Eₐ.</li>
            <li>Safety/waste: after each trial dump the mixture down the sink with plenty of water — SO₂ is a choking, smelly gas that escapes if the mixture sits.</li>
          </ul>
        </>
      )
    },
    {
      id: 'part1',
      title: 'Part I — Thiosulfate dependence (Table I)',
      subtitle: 'Dilutions with M₁V₁ = M₂V₂, total volume 55.0 mL',
      images: [IMG.t1],
      content: (
        <>
          <p>
            Each trial mixes a decreasing volume of 0.250 M Na₂S₂O₃ with enough distilled water to keep 50 mL, then adds 5.0 mL of 2.0 M HCl, for a <strong>constant total of 55.0 mL</strong>.
            Keeping the total volume constant is what keeps [H₃O⁺] identical in every trial, so only [S₂O₃²⁻] changes. Concentrations must be calculated in the <em>final</em> 55.0 mL mixture.
          </p>
          <Worked
            title="Report Q1: concentrations in trial 1 (50 mL thiosulfate, 0 mL water, 5.0 mL HCl)"
            steps={[
              '[S₂O₃²⁻] = M₁V₁/V₂ = (0.250 M)(50.0 mL) / 55.0 mL = 0.227 M',
              '[H₃O⁺] = (2.0 M)(5.0 mL) / 55.0 mL = 0.182 M (same for all nine trials)'
            ]}
            answer="[S₂O₃²⁻] = 0.227 M, [H₃O⁺] = 0.182 M"
          />
          <Table
            headers={['Trial', 'mL 0.250 M Na₂S₂O₃', 'mL water', '[S₂O₃²⁻] (M)', '[H₃O⁺] (M)']}
            rows={[
              ['1', '50', '0', '0.227', '0.182'],
              ['2', '45', '5', '0.205', '0.182'],
              ['3', '40', '10', '0.182', '0.182'],
              ['4', '35', '15', '0.159', '0.182'],
              ['5', '30', '20', '0.136', '0.182'],
              ['6', '25', '25', '0.114', '0.182'],
              ['7', '20', '30', '0.0909', '0.182'],
              ['8', '15', '35', '0.0682', '0.182'],
              ['9', '10', '40', '0.0455', '0.182']
            ]}
          />
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Report all values to 3 significant figures and use decimals for 1/t (e.g. 0.0455 s⁻¹, not 1/22).</li>
            <li>Start timing the instant the HCl is added; stir a few seconds, then stop stirring.</li>
            <li>Rinse the beaker and rod with tap then distilled water between trials (they don’t need to be dry) and dry the outside so the x stays visible.</li>
          </ul>
        </>
      )
    },
    {
      id: 'graphical',
      title: 'Graphical method: reading the order from 1/t vs concentration',
      subtitle: 'Horizontal = 0, straight line = 1, upward curve = 2',
      images: [IMG.rate],
      content: (
        <>
          <p>
            Plot <strong>1/t on the y-axis</strong> (the rate, dependent variable) against the concentration on the <strong>x-axis</strong> (what you set). Then look at the shape:
          </p>
          <Figure caption="The three shapes the manual describes for 1/t vs [S₂O₃²⁻] (Part I) or 1/t vs [H₃O⁺] (Part II).">
            <OrderPlots />
          </Figure>
          <Table
            headers={['Graph shape', 'Order', 'Meaning']}
            rows={[
              ['Horizontal line', '0', 'Rate does not depend on that concentration'],
              ['Straight line (through origin), slope = k′', '1', 'Rate directly proportional to concentration'],
              ['Curve bending upward', '2 (or higher)', 'Rate rises faster than concentration']
            ]}
          />
          <Callout kind="info" title="Typical class results">
            1/t vs [S₂O₃²⁻] gives a straight line → <strong>a ≈ 1</strong>. 1/t vs [H₃O⁺] is nearly flat → <strong>b ≈ 0</strong>. So a typical rate law is
            Rate = k[S₂O₃²⁻]¹[H₃O⁺]⁰ = k[S₂O₃²⁻], overall order 1. Always report what <em>your</em> data show and compare the two methods.
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Draw a best-fit trend line; never connect the dots (Graphing Basics, p. 6).</li>
            <li>Label axes with quantity and units: “1/t (s⁻¹)” and “[S₂O₃²⁻] (M)”.</li>
          </ul>
        </>
      )
    },
    {
      id: 'initial-rate',
      title: 'Initial-rate method for “a”',
      subtitle: 'Compare two trials where one concentration is double the other',
      images: [IMG.irm],
      content: (
        <>
          <p>
            Pick two trials where [S₂O₃²⁻] doubles while [H₃O⁺] and T stay constant — the manual uses trials 3 &amp; 7 (0.18 M vs 0.09 M) and trials 5 &amp; 8 (0.14 M vs 0.07 M).
            Divide the two rate laws: k and [H₃O⁺]ᵇ cancel, leaving
          </p>
          <Eq>( [S₂O₃²⁻]₃ / [S₂O₃²⁻]₇ )ᵃ = rate₃ / rate₇ = t₇ / t₃</Eq>
          <Worked
            title="Trials 3 & 7: t₃ = 22.0 s, t₇ = 45.0 s"
            steps={[
              'rate₃ = 1/22.0 = 0.0455 s⁻¹; rate₇ = 1/45.0 = 0.0222 s⁻¹',
              '(0.182/0.0909)ᵃ = 0.0455/0.0222 → 2ᵃ = 2.05',
              'a = log(2.05) / log(2) = 0.311 / 0.301 = 1.03',
              'Round to the nearest whole number: a = 1'
            ]}
            answer="first order in thiosulfate"
          />
          <Callout kind="tip" title="Solve for an exponent with logs">
            If 2ᵃ = R, then a = log R ÷ log 2. Quick checks: R ≈ 1 → a = 0; R ≈ 2 → a = 1; R ≈ 4 → a = 2.
          </Callout>
          <p className="text-sm">
            Report questions: state “a” from this method, and whether it agrees with the graphical method (it should, within experimental error).
          </p>
        </>
      )
    },
    {
      id: 'part2',
      title: 'Part II — Hydronium dependence (Table II) and the full rate law',
      subtitle: 'Constant [S₂O₃²⁻] = 0.0714 M, total volume 70.0 mL',
      images: [IMG.t2],
      content: (
        <>
          <p>
            Each trial uses 40.0 mL of thiosulfate mixture (20 mL 0.25 M Na₂S₂O₃ + 20 mL water = 0.125 M) and a decreasing volume of 2.0 M HCl made up with water to
            30 mL, for a constant 70.0 mL. Add the water first, then the HCl, and start timing.
          </p>
          <Worked
            title="Report Q1: concentrations in trial 1 (30 mL HCl, 0 mL water, 40.0 mL thiosulfate mix)"
            steps={[
              '[H₃O⁺] = (2.0 M)(30 mL)/70.0 mL = 0.857 M',
              '[S₂O₃²⁻] = (0.125 M)(40.0 mL)/70.0 mL = 0.0714 M (same for all trials)'
            ]}
          />
          <Table
            headers={['Trial', 'mL 2 M HCl', 'mL water', '[H₃O⁺] (M)']}
            rows={[['1', '30', '0', '0.857'], ['2', '27', '3', '0.771'], ['3', '24', '6', '0.686'], ['4', '21', '9', '0.600'], ['5', '18', '12', '0.514'], ['6', '15', '15', '0.429'], ['7', '12', '18', '0.343']]}
          />
          <Worked
            title="Initial-rate method for b: trials 1 & 6 (0.857 M vs 0.429 M), t₁ = 30.5 s, t₆ = 31.0 s"
            steps={[
              '(0.857/0.429)ᵇ = rate₁/rate₆ = t₆/t₁ = 31.0/30.5 = 1.02',
              '2ᵇ = 1.02 → b = log(1.02)/log(2) ≈ 0.02 ≈ 0',
              'Overall order = a + b = 1 + 0 = 1',
              'Rate law: Rate = k[S₂O₃²⁻]¹[H₃O⁺]⁰ = k[S₂O₃²⁻]'
            ]}
            answer="b ≈ 0 → Rate = k[S₂O₃²⁻]"
          />
          <Callout kind="warn" title="Typos in the report sheet (p. 26)">
            The second ratio is printed as “(0.0.69 M / 0.34 M)ᵇ” — it should read (0.69 M / 0.34 M)ᵇ. And the right side of the trial 3 &amp; 7 comparison is printed
            “trial 6 rate” — it should be trial 3 rate / <strong>trial 7</strong> rate. The heading also says “3&amp;7” for one pair and uses 1&amp;6 for the other; both pairs are a doubling of [H₃O⁺].
          </Callout>
        </>
      )
    },
    {
      id: 'arrhenius',
      title: 'Part III — Temperature and the activation energy',
      subtitle: 'ln(1/t) = ln A′ − (Eₐ/R)(1/T): slope = −Eₐ/R',
      images: [IMG.arr, IMG.ea],
      content: (
        <>
          <p>
            The same mixture (8 mL 0.25 M thiosulfate + 42 mL water + 5 mL 2.0 M HCl) is run at room temperature and at ≈30, 40, 50 and 60 °C. The thermometer bulb sits in the
            solution (not touching glass) so you record the actual reaction temperature. Because concentrations are constant, only k changes, following the Arrhenius equation:
          </p>
          <Eq label="Arrhenius">k = A e^(−Eₐ/RT) → 1/t = A′ e^(−Eₐ/RT)</Eq>
          <Eq label="linear form (y = mx + b)">ln(1/t) = −(Eₐ/R)·(1/T) + ln A′</Eq>
          <Figure caption="Plot ln(1/t) (y) vs 1/T in K⁻¹ (x). The line slopes DOWN; slope = −Eₐ/R.">
            <ArrheniusPlot />
          </Figure>
          <Worked
            title="Filling in the Part III table (sample data)"
            steps={[
              '21.0 °C → 294.15 K, t = 118 s: 1/T = 0.003400 K⁻¹, 1/t = 0.00847 s⁻¹, ln(1/t) = −4.771',
              '30.0 °C → 303.15 K, t = 66.0 s: 1/T = 0.003299, 1/t = 0.0152, ln(1/t) = −4.190',
              '40.0 °C → 313.15 K, t = 36.0 s: 1/T = 0.003193, 1/t = 0.0278, ln(1/t) = −3.584',
              '50.0 °C → 323.15 K, t = 20.5 s: 1/T = 0.003095, 1/t = 0.0488, ln(1/t) = −3.020',
              '60.0 °C → 333.15 K, t = 12.0 s: 1/T = 0.003002, 1/t = 0.0833, ln(1/t) = −2.485',
              'Two points on the best-fit line: slope = Δy/Δx = (−2.485 − (−4.771)) / (0.003002 − 0.003400) = 2.286 / (−0.000398) = −5.74 × 10³ K',
              'Eₐ = −slope × R = 5.74 × 10³ K × 8.314 J/mol·K = 4.77 × 10⁴ J/mol'
            ]}
            answer="Eₐ ≈ 47.7 kJ/mol (always positive)"
          />
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li><strong>Always convert to Kelvin</strong> (K = °C + 273.15) before taking 1/T.</li>
            <li>Choose two points <em>on the line</em> (circle them), not two raw data points, to get the slope.</li>
            <li>Units: slope in K, R = 8.314 J/mol·K → Eₐ in J/mol; divide by 1000 for kJ/mol.</li>
            <li>Two-point shortcut: ln(t₁/t₂) = (Eₐ/R)(1/T₁ − 1/T₂).</li>
          </ul>
          <Callout kind="warn" title="Manual slip on p. 21">
            The manual says that in y = ax + b, “b is the intercept of the graph line and the x-axis.” In fact b is the <strong>y-intercept</strong> (here ln A′). The slope is a = −Eₐ/R.
          </Callout>
        </>
      )
    },
    {
      id: 'errors',
      title: 'Errors, group exercise, and exam focus',
      subtitle: 'What limits accuracy, and what to say about more data points',
      images: [IMG.ea],
      content: (
        <>
          <Table
            headers={['Source of error', 'Effect']}
            rows={[
              ['Judging when the x “disappears” differs between people/lighting', 'random scatter in t'],
              ['Delay starting the timer after adding HCl, or inconsistent stirring', 'times too long/variable'],
              ['Using graduated cylinders (±0.5 mL) for small volumes', 'concentration errors'],
              ['Solution cools while reacting in Part III (temperature drifts)', 'wrong T assigned to t → error in slope/Eₐ'],
              ['Beaker not rinsed (leftover sulfur seeds cloudiness)', 'times too short'],
              ['Wet beaker diluting the next trial', 'concentrations lower than calculated']
            ]}
          />
          <p className="text-sm">
            <strong>Group exercise:</strong> pooling the whole class’s temperature/time data puts more points on the Arrhenius plot. More points average out random
            timing errors and give a more reliable best-fit slope, so Eₐ should become more precise (it may shift slightly from a single group’s value).
          </p>
          <ExamTip>
            Expect: calculate a diluted concentration with M₁V₁ = M₂V₂ in the total volume; identify order from a graph shape; solve 2ᵃ = rate ratio with logs; write the rate law and overall order;
            explain why 1/t measures rate and why total volume is held constant; convert °C → K and compute Eₐ from a slope (slope = −Eₐ/R); explain why higher T speeds the reaction.
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Rate law', def: 'Rate = k[A]ᵃ[B]ᵇ; orders a, b found experimentally.' },
      { term: 'Rate constant (k)', def: 'Proportionality constant; depends on temperature (and catalyst), not on concentration.' },
      { term: 'Order (partial order)', def: 'Exponent on a concentration in the rate law; tells how rate responds to that concentration.' },
      { term: 'Overall order', def: 'Sum of the partial orders, a + b.' },
      { term: 'Initial-rate method', def: 'Compare trials where one concentration doubles and everything else is constant; (2)ᵃ = rate ratio.' },
      { term: 'Graphical method', def: 'Shape of 1/t vs concentration: flat = 0, straight = 1, curve = 2.' },
      { term: 'Activation energy (Eₐ)', def: 'Minimum collision energy for reaction; from the Arrhenius slope = −Eₐ/R; always positive.' },
      { term: 'Arrhenius equation', def: 'k = Ae^(−Eₐ/RT); linear form ln k = ln A − (Eₐ/R)(1/T).' },
      { term: 'Pseudo-constant k′', def: 'k′ = k[H₃O⁺]ᵇ when [H₃O⁺] is held constant (Part I).' },
      { term: 'Colloid', def: 'Tiny suspended sulfur particles that make the solution opaque and hide the x.' },
      { term: 'Dilution', def: 'M₁V₁ = M₂V₂ — use the TOTAL final volume (55.0 or 70.0 mL).' }
    ],
    laws: [
      { name: 'Reaction', desc: 'S₂O₃²⁻ + 2H₃O⁺ → S(s) + SO₂(g) + 3H₂O' },
      { name: 'Rate law', desc: 'Rate = k[S₂O₃²⁻]ᵃ[H₃O⁺]ᵇ; typical result a = 1, b = 0 → Rate = k[S₂O₃²⁻]' },
      { name: 'Rate from time', desc: 'Rate ∝ 1/t (fixed amount of sulfur formed each trial)' },
      { name: 'Linear Arrhenius', desc: 'ln(1/t) = −(Eₐ/R)(1/T) + ln A′; slope = −Eₐ/R; R = 8.314 J/mol·K' },
      { name: 'Two-point Arrhenius', desc: 'ln(rate₂/rate₁) = ln(t₁/t₂) = (Eₐ/R)(1/T₁ − 1/T₂)' }
    ],
    methods: [
      { name: 'Find an order with logs', desc: 'Pick trials with concentration ratio 2: a = log(rate ratio)/log(2). Round to the nearest integer.' },
      { name: 'Eₐ from a graph', expand: 'K first, then slope', desc: 'Convert °C to K, compute 1/T and ln(1/t), plot, choose two points on the line, slope = Δy/Δx, Eₐ = −slope × 8.314.' },
      { name: 'Axes rule', desc: 'Dependent variable (1/t or ln(1/t)) on y; what you control (concentration or 1/T) on x.' },
      { name: 'Doubling table', desc: 'Concentration ×2 → rate ×1 (0th), ×2 (1st), ×4 (2nd).' }
    ],
    diagrams: [
      { title: 'Order from graph shape', visual: <OrderPlots />, caption: 'Plot 1/t vs concentration.' },
      { title: 'Arrhenius plot', visual: <ArrheniusPlot />, caption: 'Slope = −Eₐ/R.' }
    ]
  },
  questions: [
    {
      q: 'Why can 1/t (where t is the time for the x to disappear) be used as a measure of the reaction rate?',
      type: 'mcq',
      choices: ['Because time and rate are always equal', 'Because the same amount of sulfur must form in every trial, so Δconcentration is constant and rate ∝ 1/t', 'Because the reaction is zero order', 'Because the total volume changes in each trial'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Rate = Δconc/Δt. Each trial ends at the same sulfur concentration (enough to hide the x), so Δconc is fixed and rate is inversely proportional to t.'
    },
    {
      q: 'In Part I, why is distilled water added so that the total volume is always 55.0 mL?',
      type: 'mcq',
      choices: ['To keep [H₃O⁺] (and total volume) constant so only [S₂O₃²⁻] changes', 'To speed up the reaction', 'To dissolve the sulfur', 'To keep the temperature constant'],
      correct: 0,
      difficulty: 'E',
      explanation: 'With 5.0 mL HCl always diluted to 55.0 mL, [H₃O⁺] = 0.182 M in every trial; only thiosulfate concentration varies — one variable at a time.'
    },
    {
      q: 'A plot of 1/t versus [S₂O₃²⁻] gives a straight line through the origin. The order with respect to thiosulfate is:',
      type: 'mcq',
      choices: ['0', '2', '1', 'Cannot be determined'],
      correct: 2,
      difficulty: 'E',
      explanation: 'A straight line means rate is directly proportional to concentration — first order (slope = k′).'
    },
    {
      q: 'When [H₃O⁺] is halved (all else constant), the time for the x to disappear stays essentially the same. What is b?',
      type: 'mcq',
      choices: ['1', '2', '−1', '0'],
      correct: 3,
      difficulty: 'M',
      explanation: 'Unchanged time → unchanged rate → (½)ᵇ = 1 → b = 0. Rate does not depend on [H₃O⁺] over this range.'
    },
    {
      q: 'The balanced equation shows 2 H₃O⁺, yet the experiment gives b ≈ 0. This shows that:',
      type: 'mcq',
      choices: ['the equation is balanced incorrectly', 'reaction orders must be determined experimentally and are not necessarily the stoichiometric coefficients', 'H₃O⁺ is a catalyst', 'the reaction is at equilibrium'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Orders reflect the mechanism (rate-determining step), not the overall stoichiometry.'
    },
    {
      q: 'For the Arrhenius plot in Part III, what goes on each axis and what is the slope?',
      type: 'mcq',
      choices: ['y = ln(1/t), x = 1/T (K⁻¹); slope = −Eₐ/R', 'y = T (°C), x = t (s); slope = Eₐ', 'y = 1/t, x = T (K); slope = Eₐ/R', 'y = ln T, x = 1/t; slope = −R/Eₐ'],
      correct: 0,
      difficulty: 'E',
      explanation: 'ln(1/t) = −(Eₐ/R)(1/T) + ln A′ has the form y = mx + b with m = −Eₐ/R.'
    },
    {
      q: 'Which change would alter the value of the rate constant k for this reaction?',
      type: 'mcq',
      choices: ['Doubling [S₂O₃²⁻]', 'Halving [H₃O⁺]', 'Increasing the total volume with water', 'Raising the temperature from 20 °C to 40 °C'],
      correct: 3,
      difficulty: 'M',
      explanation: 'k depends on temperature (Arrhenius), not on concentrations. Changing concentrations changes the rate, not k.'
    },
    {
      q: 'Why is each reaction mixture dumped down the sink and flushed with plenty of water immediately after timing?',
      type: 'mcq',
      choices: ['Sulfur is explosive', 'The solution becomes radioactive', 'SO₂ gas produced by the reaction would escape and make the lab smelly/irritating', 'To recover the thiosulfate'],
      correct: 2,
      difficulty: 'E',
      explanation: 'SO₂ stays mostly dissolved at low concentration but escapes into the air if the mixture sits.'
    },
    {
      q: 'A student forgets to convert temperatures to Kelvin and plots ln(1/t) vs 1/T using °C. The resulting Eₐ will be:',
      type: 'mcq',
      choices: ['correct, since only differences matter', 'wrong, because 1/T is not linear in Celsius — the Arrhenius equation requires absolute temperature', 'exactly 273 times too large', 'negative but with the correct magnitude'],
      correct: 1,
      difficulty: 'H',
      explanation: 'The Arrhenius equation uses absolute temperature. Reciprocals of Celsius values are not a shifted version of reciprocals of Kelvin values, so the slope (and Eₐ) will be wrong.'
    },
    {
      q: 'Table I, trial 4: 35 mL of 0.250 M Na₂S₂O₃ + 15 mL water + 5.0 mL 2.0 M HCl. What is [S₂O₃²⁻] in the mixture?',
      type: 'math',
      correct: 0.159,
      unit: 'M',
      tolerance: 0.02,
      hint: 'M₁V₁ = M₂V₂ with V₂ = total volume 55.0 mL.',
      difficulty: 'E',
      explanation: 'M₂ = M₁V₁/V₂ = (0.250 M)(35 mL)/(55.0 mL)\n= 8.75/55.0\n= 0.159 M'
    },
    {
      q: 'Trials 5 and 8 have [S₂O₃²⁻] = 0.136 M and 0.0682 M ([H₃O⁺] constant). The times are 30.0 s and 61.0 s. Calculate the order a (to two decimal places).',
      type: 'math',
      correct: 1.02,
      unit: '(order)',
      tolerance: 0.04,
      hint: '(0.136/0.0682)ᵃ = rate₅/rate₈ = t₈/t₅. Then a = log(ratio)/log(2).',
      difficulty: 'M',
      explanation: 'Concentration ratio = 0.136/0.0682 = 2.00\nRate ratio = (1/30.0)/(1/61.0) = 61.0/30.0 = 2.033\n2ᵃ = 2.033 → a = log 2.033 / log 2 = 0.3082/0.3010 = 1.02\nRounded: first order (a = 1).'
    },
    {
      q: 'The best-fit line of ln(1/t) vs 1/T has a slope of −5.20 × 10³ K. Calculate Eₐ in kJ/mol. (R = 8.314 J/mol·K)',
      type: 'math',
      correct: 43.2,
      unit: 'kJ/mol',
      tolerance: 0.02,
      hint: 'slope = −Eₐ/R, so Eₐ = −slope × R.',
      difficulty: 'M',
      explanation: 'Eₐ = −(−5.20 × 10³ K)(8.314 J/mol·K)\n= 4.32 × 10⁴ J/mol\n= 43.2 kJ/mol'
    },
    {
      q: 'At 25.0 °C the x disappears in 80.0 s; at 45.0 °C it disappears in 25.0 s (same concentrations). Use the two-point Arrhenius equation to find Eₐ in kJ/mol.',
      type: 'math',
      correct: 45.9,
      unit: 'kJ/mol',
      tolerance: 0.03,
      hint: 'ln(t₁/t₂) = (Eₐ/R)(1/T₁ − 1/T₂) with T in Kelvin.',
      difficulty: 'H',
      explanation: 'T₁ = 298.15 K, T₂ = 318.15 K\n1/T₁ − 1/T₂ = 0.0033540 − 0.0031432 = 2.1085 × 10⁻⁴ K⁻¹\nln(t₁/t₂) = ln(80.0/25.0) = ln 3.20 = 1.1632\nEₐ = R × 1.1632 / 2.1085×10⁻⁴ = 8.314 × 5516 = 4.59 × 10⁴ J/mol\nEₐ = 45.9 kJ/mol'
    },
    {
      q: 'If a plot of 1/t versus [H₃O⁺] gives a horizontal line, the reaction is ________ order with respect to H₃O⁺.',
      type: 'fillblank',
      correct: ['zero', 'zeroth', '0'],
      difficulty: 'E',
      explanation: 'A horizontal line means changing [H₃O⁺] does not change the rate: zero order.'
    },
    {
      q: 'Explain how the initial-rate method is used to find the order “a” with respect to thiosulfate. Use trials 3 and 7 (0.18 M and 0.09 M) as your example.',
      type: 'short',
      answer: 'Choose two trials in which [S₂O₃²⁻] differs by a factor of 2 (0.18 M in trial 3 and 0.09 M in trial 7) while [H₃O⁺] (0.1818 M) and temperature are the same. Dividing the rate laws cancels k and [H₃O⁺]ᵇ, giving (0.18/0.09)ᵃ = rate₃/rate₇, i.e. 2ᵃ = (1/t₃)/(1/t₇) = t₇/t₃. Take logs: a = log(rate ratio)/log 2. If trial 7 takes about twice as long as trial 3, the rate ratio is 2 and a = 1 (first order).',
      keyPoints: ['Concentration doubles, other variables constant', 'Ratio of rate laws cancels k and [H₃O⁺]ᵇ', 'Rates are 1/t', 'Solve 2ᵃ = ratio with logarithms', 'Interpretation: ratio ≈ 2 → a = 1'],
      difficulty: 'M',
      explanation: 'The same logic with Table II trials (1 & 6, or 3 & 7) gives b.'
    },
    {
      q: 'Explain, using collision theory and the Arrhenius equation, why the reaction is faster at 60 °C than at room temperature even though the concentrations are identical.',
      type: 'short',
      answer: 'At higher temperature the molecules have a higher average kinetic energy, so they collide more often and, more importantly, a much larger fraction of collisions have energy equal to or greater than the activation energy. In the Arrhenius equation k = Ae^(−Eₐ/RT), increasing T makes the exponent less negative, so k (and therefore the rate, 1/t) increases exponentially. Concentrations are the same, so the whole effect comes from the larger rate constant.',
      keyPoints: ['More collisions and more energetic collisions', 'Larger fraction with energy ≥ Eₐ', 'k increases with T (Arrhenius)', 'Eₐ itself does not change'],
      difficulty: 'M',
      explanation: 'Rule of thumb: about ×2 rate per 10 °C.'
    },
    {
      q: 'Describe how to determine Eₐ from your Part III data, starting from the recorded temperatures and times.',
      type: 'short',
      answer: 'Convert each temperature to Kelvin (°C + 273.15) and calculate 1/T (decimal, 3 sig figs). Calculate 1/t for each time, then ln(1/t). Plot ln(1/t) on the y-axis versus 1/T on the x-axis and draw the best straight line. Pick two points on the line, find slope = Δy/Δx (it is negative, in K). Since slope = −Eₐ/R, Eₐ = −slope × 8.314 J/mol·K, giving a positive Eₐ in J/mol (divide by 1000 for kJ/mol).',
      keyPoints: ['Convert to Kelvin', 'Compute 1/T and ln(1/t)', 'Correct axes', 'Slope from two points on the line', 'Eₐ = −slope × R, positive'],
      difficulty: 'E',
      explanation: 'This is the procedure on report p. 27.'
    },
    {
      q: 'ESSAY: Describe how Experiment 3 determines the complete rate law and activation energy for S₂O₃²⁻ + 2H₃O⁺ → S + SO₂ + 3H₂O. Include how rate is measured, how concentrations are controlled and calculated, the two methods used to find each order, the typical rate law obtained, and how Eₐ is found. Comment on why the orders differ from the coefficients.',
      type: 'essay',
      answer: 'The rate is measured by timing how long colloidal sulfur takes to hide a black x under the beaker; because the same amount of sulfur forms in every trial, rate ∝ 1/t. The rate law is Rate = k[S₂O₃²⁻]ᵃ[H₃O⁺]ᵇ. In Part I, the volume of 0.250 M thiosulfate is varied but water keeps the total at 55.0 mL, so [H₃O⁺] stays 0.182 M and only [S₂O₃²⁻] changes (calculated with M₁V₁ = M₂V₂). In Part II, [S₂O₃²⁻] is fixed at 0.0714 M in 70.0 mL while HCl volume varies. Each order is found graphically — plotting 1/t vs concentration: horizontal = 0, straight line = 1, curve = 2 — and by the initial-rate method, comparing trials where a concentration doubles: 2ⁿ = rate ratio, n = log(ratio)/log 2. Typically a ≈ 1 and b ≈ 0, so Rate = k[S₂O₃²⁻], overall first order. The orders differ from the coefficients (1 and 2) because rate laws depend on the reaction mechanism, so they must be determined experimentally. In Part III the concentrations are held constant and the temperature is varied (room T to ~60 °C). Using the Arrhenius equation in linear form, ln(1/t) = −(Eₐ/R)(1/T) + ln A′, ln(1/t) is plotted against 1/T (Kelvin); the slope equals −Eₐ/R, so Eₐ = −slope × 8.314 J/mol·K, giving a positive value on the order of tens of kJ/mol. Higher temperature speeds the reaction because more collisions exceed Eₐ. Errors include judging when the x disappears, timing delays and temperature drift.',
      keyPoints: ['Rate ∝ 1/t and why', 'Constant total volume / one variable at a time; M₁V₁ = M₂V₂', 'Graphical and initial-rate methods explained', 'Rate law with typical a = 1, b = 0; overall order', 'Orders ≠ coefficients (experimental/mechanism)', 'Arrhenius plot axes, slope = −Eₐ/R, Kelvin'],
      difficulty: 'H',
      explanation: 'A complete answer walks through Parts I, II and III in order and connects each to the rate law or Eₐ.'
    }
  ]
};
