import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ObsTable, ExamTip } from '../components/Visual.jsx';
import { EnergyDiagram } from '../components/Diagrams.jsx';

const IMG = {
  factors: { src: 'ch02_rates/02a_five_factors_p11.png', alt: 'The five factors that affect reaction rate — lab manual p. 11', caption: 'Manual p. 11 — four of these five factors are tested in this lab' },
  partB: { src: 'ch02_rates/02b_partB_thiosulfate_p12.png', alt: 'Part B HCl–sodium thiosulfate system — lab manual p. 12', caption: 'Manual p. 12 — Part B: the HCl/Na₂S₂O₃ “cloudiness” reaction' },
  partD: { src: 'ch02_rates/02c_partD_data_table_p15.png', alt: 'Part D Mg–HCl data table from the report sheet — lab manual p. 15', caption: 'Manual p. 15 — Part D data table' }
};

// Simple line-graph sketch: points [[x,y],...] in 0..1 space
function Sketch({ points, xLabel, yLabel, curve = true, note, maxWidth = 380, highlight }) {
  const W = 380, H = 240, x0 = 55, y0 = 195, x1 = 360, y1 = 20;
  const X = (f) => x0 + f * (x1 - x0);
  const Y = (f) => y0 - f * (y0 - y1);
  const d = curve
    ? `M${X(points[0][0])},${Y(points[0][1])} ` + points.slice(1).map((p) => `L${X(p[0])},${Y(p[1])}`).join(' ')
    : '';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label={`${yLabel} versus ${xLabel}`}>
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke="#334155" strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke="#334155" strokeWidth="1.5" />
      <text x={(x0 + x1) / 2} y={y0 + 30} textAnchor="middle" fontSize="12" fill="#334155">{xLabel}</text>
      <text x={18} y={(y0 + y1) / 2} textAnchor="middle" fontSize="12" fill="#334155" transform={`rotate(-90 18 ${(y0 + y1) / 2})`}>{yLabel}</text>
      {curve && <path d={d} fill="none" stroke="#0284c7" strokeWidth="2" strokeDasharray="0" />}
      {points.map((p, i) => <circle key={i} cx={X(p[0])} cy={Y(p[1])} r="4.5" fill="white" stroke="#0284c7" strokeWidth="2" />)}
      {highlight && (
        <g>
          <line x1={x0} y1={Y(highlight[1])} x2={X(highlight[0])} y2={Y(highlight[1])} stroke="#e11d48" strokeDasharray="5 4" />
          <line x1={X(highlight[0])} y1={Y(highlight[1])} x2={X(highlight[0])} y2={y0} stroke="#e11d48" strokeDasharray="5 4" />
          <circle cx={X(highlight[0])} cy={Y(highlight[1])} r="5" fill="#e11d48" />
        </g>
      )}
      {note && <text x={X(0.35)} y={Y(0.92)} fontSize="11" fill="#475569">{note}</text>}
    </svg>
  );
}

export default {
  id: 2,
  label: 'Exp 2',
  longLabel: 'Experiment 2',
  pages: '11–18',
  title: 'Factors Affecting Reaction Rates',
  subtitle: 'Qualitative tests of four rate factors: nature of reactants, temperature, a catalyst, and concentration.',
  objective:
    'To observe how the nature of the reactants, temperature, a catalyst, and reactant concentration change the rate of a chemical reaction, and to explain each effect with collision theory and activation energy.',
  blocks: [
    {
      id: 'factors',
      title: 'Kinetics and the five rate factors',
      subtitle: 'Collision theory: rate depends on how often molecules collide and how many collisions have enough energy',
      images: [IMG.factors],
      content: (
        <>
          <p>
            <strong>Chemical kinetics</strong> is the study of how fast reactions go, how the rate can be controlled, and the pathway (mechanism) from reactants to products.
            Rate is the change in concentration of a reactant or product per unit time. In practice we follow some property that changes with concentration —
            color/absorbance, temperature, pH, odor, conductivity, gas bubbles, or (here) the <em>time</em> needed for something visible to happen.
            A shorter time means a faster rate (rate ∝ 1/time).
          </p>
          <p>
            Every factor in this lab can be explained with <strong>collision theory</strong>: molecules must collide, with the right orientation, and with at least the
            <strong> activation energy (Eₐ)</strong>. Anything that raises the number of collisions, or the fraction of collisions with energy ≥ Eₐ, or lowers Eₐ, speeds the reaction.
          </p>
          <Table
            headers={['Factor', 'Tested where', 'Collision-theory reason']}
            rows={[
              ['Nature of reactants', 'Part A (different acids, different metals)', 'Different bonds/ionization/reactivity → different Eₐ and different [H⁺]'],
              ['Temperature', 'Part B (HCl + Na₂S₂O₃)', 'More collisions AND (more importantly) more collisions with energy ≥ Eₐ'],
              ['Catalyst', 'Part C (MnO₂ + H₂O₂)', 'Provides an alternate pathway with a lower Eₐ; not consumed'],
              ['Concentration', 'Part D (Mg + 1–6 M HCl)', 'More particles per volume → more frequent effective collisions'],
              ['Surface area', 'Not tested (report asks you to design it)', 'More exposed particles → more collisions (coal dust, dissolved KI + Pb(NO₃)₂)']
            ]}
          />
          <Callout kind="warn" title="Small manual slip">
            The manual heads the temperature paragraph “Temperature of the <em>Equilibrium</em> System.” This lab is about reaction <em>rates</em>, not equilibrium —
            temperature changes how fast a reaction reaches completion. (Temperature’s effect on equilibrium position is a different topic — Exp 6.)
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Rule of thumb: a 10 °C rise roughly <strong>doubles</strong> the rate.</li>
            <li>Kinetics (how fast) is separate from thermodynamics (whether it happens at all).</li>
          </ul>
        </>
      )
    },
    {
      id: 'nature',
      title: 'Part A — Nature of the reactants',
      subtitle: 'Mg in four acids; Zn, Mg, Cu in 6 M HCl',
      images: [IMG.factors],
      content: (
        <>
          <p>
            The evidence of reaction is <strong>bubbles of H₂ gas</strong> (and the metal shrinking). The faster and more vigorous the bubbling, the faster the rate.
            Active metals react with H⁺: <span className="font-mono">Mg(s) + 2H⁺(aq) → Mg²⁺(aq) + H₂(g)</span>.
          </p>
          <p>
            <strong>A1 – different acids, same metal.</strong> The rate depends on how much H₃O⁺ each acid actually supplies. Strong acids ionize completely; weak acids only partly.
          </p>
          <Table
            headers={['Acid', 'Strength', 'Approx. [H₃O⁺]', 'Expected rate with Mg']}
            rows={[
              ['6 M HCl', 'strong', '≈ 6 M', 'fastest'],
              ['3 M H₂SO₄', 'strong (1st H⁺)', '≈ 3 M (+ a little from HSO₄⁻)', 'fast'],
              ['6 M H₃PO₄', 'weak (Kₐ₁ ≈ 7.5×10⁻³)', '≈ 0.2 M', 'slow'],
              ['6 M CH₃COOH', 'weak (Kₐ ≈ 1.8×10⁻⁵)', '≈ 0.01 M', 'slowest']
            ]}
          />
          <p className="text-sm">Decreasing rate (expected): <strong>HCl &gt; H₂SO₄ &gt; H₃PO₄ &gt; CH₃COOH</strong>. HCl and H₂SO₄ may look close; the two weak acids are clearly slower.</p>
          <p>
            <strong>A2 – different metals, same acid (6 M HCl).</strong> Here the acid is fixed and the metal's activity changes:
          </p>
          <Table
            headers={['Metal', 'Observation', 'Reason']}
            rows={[
              ['Mg', 'vigorous bubbling, strip disappears quickly', 'most active (E° Mg²⁺/Mg = −2.37 V)'],
              ['Zn', 'steady, slower bubbling', 'active (E° = −0.76 V)'],
              ['Cu', 'no reaction', 'below H₂ in activity series (E° = +0.34 V); H⁺ can’t oxidize Cu']
            ]}
          />
          <p className="text-sm">Decreasing rate: <strong>Mg &gt; Zn &gt; Cu (no reaction)</strong>.</p>
          <Callout kind="info" title="Waste">Part A solutions go in the “Metals Waste” container.</Callout>
        </>
      )
    },
    {
      id: 'temperature',
      title: 'Part B — Temperature (HCl + Na₂S₂O₃)',
      subtitle: 'Time for sulfur cloudiness at ice, room, and hot temperatures',
      images: [IMG.partB],
      content: (
        <>
          <Eq label="Part B">2 HCl(aq) + Na₂S₂O₃(aq) → S(s) + SO₂(g) + 2 NaCl(aq) + H₂O(l)</Eq>
          <p>
            Equal volumes (2 mL each) of 0.1 M Na₂S₂O₃ and 0.1 M HCl are brought to the bath temperature separately (≈5 min to reach thermal equilibrium),
            then mixed; you time how long until the cloudiness of colloidal sulfur appears. Because the concentrations are identical in all three trials,
            any change in time is due to temperature alone (one variable at a time).
          </p>
          <Table
            headers={['Trial', 'Bath', 'Typical T', 'Typical time', 'Rate']}
            rows={[
              ['Lower', 'ice water', '≈ 2 °C', 'long (minutes)', 'slowest'],
              ['Room', 'bench', '≈ 22 °C', 'medium', 'medium'],
              ['Higher', 'warm bath > 75 °C', '≈ 75 °C', 'a few seconds', 'fastest']
            ]}
          />
          <Figure caption="Plot temperature (y) vs time (x): higher temperature → shorter time. Read off the temperature for t = 20 s (red).">
            <Sketch points={[[0.08, 0.92], [0.3, 0.32], [0.95, 0.04]]} xLabel="time for sulfur to appear (s)" yLabel="Temperature (°C)" highlight={[0.15, 0.6]} note="smooth trend line, not dot-to-dot" />
          </Figure>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li><strong>Interpretation (report Q2):</strong> as temperature increases, the time for sulfur to appear decreases, so the reaction rate increases. Hotter molecules move faster, collide more often and, more importantly, a larger fraction of collisions have energy ≥ Eₐ.</li>
            <li><strong>Report Q3:</strong> to estimate the temperature for a 20 s reaction, find 20 s on the x-axis, go up to your trend line, read across to the y-axis (interpolation is reliable; extrapolating beyond your data is not).</li>
            <li><strong>Significant figures:</strong> record temperature with all certain digits plus one estimated digit between the thermometer’s marks (e.g. 22.5 °C on a 1 °C thermometer).</li>
            <li>Waste: “Waste Metals Solutions” container.</li>
          </ul>
        </>
      )
    },
    {
      id: 'catalyst',
      title: 'Part C — A catalyst (MnO₂ and H₂O₂)',
      subtitle: 'Lower activation energy, no net change to the catalyst',
      images: [IMG.factors],
      content: (
        <>
          <p>
            3% hydrogen peroxide decomposes very slowly by itself. One or two crystals of MnO₂ cause immediate, vigorous bubbling of O₂.
            The MnO₂ is still there at the end — it is a <strong>catalyst</strong>: it speeds the reaction by providing an alternate pathway with a lower activation energy,
            without being consumed. Because it is not a reactant or product, it is written <em>above the arrow</em>.
          </p>
          <Eq label="report Part C Q2" note="MnO₂ written above the arrow">2 H₂O₂(aq) —MnO₂→ 2 H₂O(l) + O₂(g)</Eq>
          <Figure caption="A catalyst lowers Eₐ; it does NOT change the energies of reactants or products (ΔH is the same).">
            <EnergyDiagram />
          </Figure>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>A catalyst speeds forward and reverse reactions equally — it does not change ΔH, ΔG or the equilibrium position.</li>
            <li>Some catalysts are specific to one reaction (e.g. enzymes); others work on a whole class of reactions.</li>
            <li>Evidence of O₂: bubbles (a glowing splint would relight).</li>
          </ul>
        </>
      )
    },
    {
      id: 'concentration',
      title: 'Part D — Concentration (Mg + HCl)',
      subtitle: 'mol HCl / mol Mg vs time; predicting the 2.0 M result',
      images: [IMG.partD],
      content: (
        <>
          <p>
            Four 1-cm strips of polished Mg (each weighed to ±0.001 g) react with 5 mL of 6, 4, 3 and 1 M HCl. You time how long until the Mg completely disappears.
            Polishing with steel wool removes the MgO coating so that every strip starts with the same clean metal surface. The pipet is rinsed with the solution it will deliver
            so the concentration is not diluted by water left inside.
          </p>
          <Eq>Mg(s) + 2 HCl(aq) → MgCl₂(aq) + H₂(g)</Eq>
          <Worked
            title="One row of the data table (5.00 mL of 4 M HCl, Mg strip = 0.0105 g)"
            steps={[
              'mol HCl = M × V = 4.0 mol/L × 0.00500 L = 0.0200 mol',
              'mol Mg = 0.0105 g ÷ 24.31 g/mol = 4.32 × 10⁻⁴ mol',
              'mol HCl / mol Mg = 0.0200 ÷ 4.32×10⁻⁴ = 46.3',
              'Same strip mass with 6, 3, 1 M → ratios 69.5, 34.7, 11.6'
            ]}
            answer="ratio ≫ 2 → HCl is always in large excess; Mg is limiting"
          />
          <Figure caption="Plot mol HCl/mol Mg (y) vs time (x). More acid per Mg → faster → shorter time. For 2.0 M (ratio ≈ 23), read the predicted time off the curve (red).">
            <Sketch points={[[0.08, 0.95], [0.14, 0.64], [0.22, 0.48], [0.85, 0.16]]} xLabel="time for Mg to disappear (s)" yLabel="mol HCl / mol Mg" highlight={[0.42, 0.32]} />
          </Figure>
          <Worked
            title="Report Q3: predict the time for 5 mL of 2.0 M HCl"
            steps={[
              'mol HCl = 2.0 × 0.00500 = 0.0100 mol',
              'mol Mg (0.0105 g strip) = 4.32 × 10⁻⁴ mol',
              'ratio = 0.0100 ÷ 4.32×10⁻⁴ = 23.1',
              'Find 23.1 on the y-axis, go across to the trend line, then down to read the time (between the 3 M and 1 M times).'
            ]}
          />
          <p className="text-sm">
            Interpretation: higher [HCl] → more H⁺ ions per volume → more frequent collisions with the Mg surface → faster reaction (shorter time).
            Waste: “Waste Metals” container; rinse tubes twice with tap and twice with distilled water.
          </p>
        </>
      )
    },
    {
      id: 'conclusions',
      title: 'Conclusions, surface-area redesign & errors',
      subtitle: 'The report’s “Conclusions and Further Questions” and group exercise',
      images: [IMG.partD],
      content: (
        <>
          <ObsTable
            rows={[
              ['Different acids + Mg', 'Fastest bubbling in HCl, slowest in CH₃COOH', 'Strong acids supply more H₃O⁺ (nature of reactant)'],
              ['Mg, Zn, Cu + 6 M HCl', 'Mg fastest, Zn slower, Cu none', 'Metal activity / reduction potential (nature of reactant)'],
              ['HCl + Na₂S₂O₃ at 3 temperatures', 'Cloudiness appears much sooner when hot', 'More energetic collisions (temperature)'],
              ['MnO₂ + H₂O₂', 'Instant vigorous O₂ bubbling', 'Catalyst lowers Eₐ'],
              ['Mg + 6/4/3/1 M HCl', 'Shorter time at higher molarity', 'More frequent collisions (concentration)']
            ]}
          />
          <Callout kind="tip" title="Redesign Part A to test surface area (report question)">
            Keep everything constant except surface area: same mass of the same metal (e.g. Mg ribbon vs. Mg powder, or Zn granules vs. Zn dust — or a marble chip vs. powdered CaCO₃),
            same acid, same concentration and volume, same temperature. Time the reaction (or compare bubbling). The finely divided sample has more exposed surface,
            so it should react faster.
          </Callout>
          <Table
            headers={['Source of error', 'Effect']}
            rows={[
              ['Judging the “end point” (first cloudiness, last trace of Mg) is subjective', 'times differ between people/groups'],
              ['Mg strips not the same mass or not polished (oxide layer)', 'inconsistent or slower times'],
              ['Solutions not at bath temperature before mixing; temperature drifts while reacting', 'wrong temperature assigned to the time'],
              ['Pipets not rinsed with the solution (diluted acid)', 'slower than expected'],
              ['Not agitating consistently', 'variable times']
            ]}
          />
          <p className="text-sm"><strong>Group exercise:</strong> compare times and graph shapes with another group — trends should match even if exact times differ; discuss differences in how end points were judged, bath temperatures, strip masses and timing.</p>
          <ExamTip>
            Expect: identify which factor each part tests; rank acids or metals by rate and explain with [H₃O⁺] or activity; write 2H₂O₂ → 2H₂O + O₂ with MnO₂ over the arrow;
            explain why temperature/concentration increase rate using collision theory; mol HCl and mol Mg calculations; read a value off the T-vs-time graph; design a surface-area test.
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Chemical kinetics', def: 'Study of reaction rates, how they are controlled, and the reaction mechanism.' },
      { term: 'Reaction rate', def: 'Change in concentration of a reactant or product per unit time; in this lab, rate ∝ 1/(time to an observable event).' },
      { term: 'Collision theory', def: 'Reactions occur when particles collide with the right orientation and at least the activation energy.' },
      { term: 'Activation energy (Eₐ)', def: 'Minimum energy a collision needs to produce reaction; the “hill” on an energy diagram.' },
      { term: 'Catalyst', def: 'Speeds a reaction by giving a lower-Eₐ pathway; not consumed; written above the arrow (MnO₂).', tag: 'Part C', tagColor: 'green' },
      { term: 'Colloidal sulfur', def: 'Tiny S particles that make the HCl/thiosulfate mixture cloudy — the visible “end point.”' },
      { term: 'Thermal equilibrium', def: 'Solution has reached the bath temperature (~5 min) before mixing.' },
      { term: 'Strong vs weak acid', def: 'Strong acids ionize ~100 % (HCl, H₂SO₄); weak acids partially (H₃PO₄, CH₃COOH) → less H₃O⁺, slower reaction with Mg.' },
      { term: 'Activity series', def: 'Mg > Zn > (H) > Cu: metals above H₂ react with acid to give H₂; Cu does not.' },
      { term: 'Surface area', def: 'The fifth factor; finer division = more exposed particles = faster rate.' }
    ],
    laws: [
      { name: '10 °C rule', desc: 'A 10 °C increase roughly doubles the reaction rate (halves the time).' },
      { name: 'Part B reaction', desc: '2HCl(aq) + Na₂S₂O₃(aq) → S(s) + SO₂(g) + 2NaCl(aq) + H₂O(l)' },
      { name: 'Part C reaction', desc: '2H₂O₂(aq) → 2H₂O(l) + O₂(g) (MnO₂ catalyst over the arrow)' },
      { name: 'Part A/D reaction', desc: 'Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g); net: Mg + 2H⁺ → Mg²⁺ + H₂' },
      { name: 'Rate–time relation', desc: 'Faster reaction = shorter time. Rate ∝ 1/t when the amount of change is the same.' }
    ],
    methods: [
      { name: 'mol HCl / mol Mg', desc: 'mol HCl = M × V(L); mol Mg = mass ÷ 24.31; divide. Ratios are ≫ 2, so HCl is in excess.' },
      { name: 'Reading a trend line', desc: 'Draw a smooth best-fit curve (never connect the dots); interpolate by going from the known axis value to the line, then to the other axis.' },
      { name: 'One-variable-at-a-time', desc: 'Each part changes only one factor and holds all others constant — the core of experimental design.' },
      { name: 'Ranking acids', expand: 'Strong-first', desc: 'HCl > H₂SO₄ (3 M) > H₃PO₄ > CH₃COOH — based on how much H₃O⁺ each provides.' }
    ],
    diagrams: [
      { title: 'Catalyst lowers activation energy', visual: <EnergyDiagram />, caption: 'Same reactants and products, lower hill.' }
    ]
  },
  questions: [
    {
      q: 'In Part A, what observation tells you magnesium is reacting with each acid?',
      type: 'mcq',
      choices: ['A white precipitate forms', 'The solution turns blue', 'Bubbles of hydrogen gas form and the Mg strip shrinks', 'The test tube becomes cold'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Mg + 2H⁺ → Mg²⁺ + H₂(g). The rate of bubbling (and disappearance of the strip) is used to compare rates.'
    },
    {
      q: 'Which acid should react MOST slowly with a 1-cm Mg strip?',
      type: 'mcq',
      choices: ['6 M CH₃COOH', '6 M HCl', '3 M H₂SO₄', '6 M H₃PO₄'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Acetic acid is the weakest acid (Kₐ ≈ 1.8×10⁻⁵), so 6 M CH₃COOH supplies only ~0.01 M H₃O⁺ — far less than the strong acids or H₃PO₄.'
    },
    {
      q: 'When 1-cm strips of Zn, Mg and Cu are placed in 6 M HCl, the correct order of decreasing rate is:',
      type: 'mcq',
      choices: ['Cu > Zn > Mg', 'Zn > Mg > Cu', 'Mg > Cu > Zn', 'Mg > Zn > Cu (no reaction)'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Mg is the most active metal, Zn is active, and Cu is below hydrogen in the activity series, so it does not react with HCl.'
    },
    {
      q: 'Raising the temperature increases the rate of the HCl/thiosulfate reaction mainly because:',
      type: 'mcq',
      choices: ['the activation energy decreases', 'a larger fraction of collisions have energy equal to or greater than Eₐ', 'the concentration of thiosulfate increases', 'sulfur becomes more soluble'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Higher T increases collision frequency a little and the fraction of energetic (≥ Eₐ) collisions a lot. Eₐ itself is unchanged by temperature — only a catalyst lowers it.'
    },
    {
      q: 'Which statement about MnO₂ in Part C is correct?',
      type: 'mcq',
      choices: ['It is a reactant and appears on the left of the equation', 'It shifts the equilibrium toward O₂', 'It lowers the activation energy and is not consumed', 'It increases the temperature of the H₂O₂'],
      correct: 2,
      difficulty: 'E',
      explanation: 'A catalyst provides an alternate, lower-Eₐ pathway and is recovered unchanged, so it is written above the arrow, not as a reactant.'
    },
    {
      q: 'In Part B, why are the Na₂S₂O₃ and HCl tubes placed in the bath for about 5 minutes BEFORE they are mixed?',
      type: 'mcq',
      choices: ['So both solutions reach thermal equilibrium at the bath temperature before timing starts', 'To allow the sulfur to begin precipitating', 'To let SO₂ escape', 'So the HCl can evaporate to a known concentration'],
      correct: 0,
      difficulty: 'E',
      explanation: 'The reaction temperature must equal the bath temperature you record; mixing warm and cold solutions would make the temperature uncertain.'
    },
    {
      q: 'In Part D, the Mg strips are polished with steel wool before weighing. Why?',
      type: 'mcq',
      choices: ['To increase their mass', 'To remove the MgO oxide coating so each strip reacts from a clean metal surface', 'To make them catalytic', 'To cut them to exactly 1 cm'],
      correct: 1,
      difficulty: 'M',
      explanation: 'An oxide layer reacts differently and delays the Mg–acid reaction, adding an uncontrolled variable.'
    },
    {
      q: 'Which of these is a valid way to change ONLY surface area in a redesigned Part A?',
      type: 'mcq',
      choices: ['Use Mg ribbon in 6 M HCl and Zn powder in 3 M HCl', 'Use Mg ribbon in cold acid and Mg powder in hot acid', 'Use 1 cm of Mg ribbon in 1 M and 6 M HCl', 'Use equal masses of Mg ribbon and Mg powder in the same volume of 6 M HCl at the same temperature'],
      correct: 3,
      difficulty: 'M',
      explanation: 'Only the particle size changes; metal, mass, acid, concentration, volume and temperature are held constant.'
    },
    {
      q: 'According to the 10 °C rule of thumb, a reaction that takes 80 s at 20 °C will take about how long at 40 °C?',
      type: 'math',
      correct: 20,
      unit: 's',
      tolerance: 0.05,
      hint: 'Each 10 °C doubles the rate (halves the time).',
      difficulty: 'E',
      explanation: '20 → 30 °C: rate ×2, time 80 → 40 s\n30 → 40 °C: rate ×2 again, time 40 → 20 s\nTime ≈ 20 s'
    },
    {
      q: 'A polished Mg strip has a mass of 0.0118 g. How many moles of Mg is this? (Mg = 24.31 g/mol)',
      type: 'math',
      correct: 0.0004854,
      unit: 'mol',
      tolerance: 0.02,
      hint: 'moles = mass ÷ molar mass; enter in scientific notation like 4.85e-4',
      difficulty: 'E',
      explanation: 'n = 0.0118 g ÷ 24.31 g/mol\n= 4.85 × 10⁻⁴ mol Mg'
    },
    {
      q: 'How many moles of HCl are in 5.00 mL of 3.0 M HCl?',
      type: 'math',
      correct: 0.015,
      unit: 'mol',
      tolerance: 0.02,
      hint: 'mol = M × V in liters',
      difficulty: 'E',
      explanation: 'V = 5.00 mL = 0.00500 L\nmol = 3.0 mol/L × 0.00500 L = 0.0150 mol HCl'
    },
    {
      q: 'A 0.0110 g Mg strip reacts with 5.00 mL of 4.0 M HCl. Calculate the mol HCl / mol Mg ratio plotted on the Part D graph.',
      type: 'math',
      correct: 44.2,
      unit: '(unitless ratio)',
      tolerance: 0.03,
      hint: 'Find mol HCl (M×V) and mol Mg (mass ÷ 24.31), then divide.',
      difficulty: 'M',
      explanation: 'mol HCl = 4.0 × 0.00500 = 0.0200 mol\nmol Mg = 0.0110 ÷ 24.31 = 4.525 × 10⁻⁴ mol\nratio = 0.0200 ÷ 4.525×10⁻⁴ = 44.2'
    },
    {
      q: 'True or False: A catalyst increases the rate of a reaction by increasing the energy of the reactant molecules.',
      type: 'tf',
      correct: 1,
      difficulty: 'E',
      explanation: 'False. A catalyst lowers the activation energy by providing a different pathway; it does not add energy to the molecules (that is what raising the temperature does).'
    },
    {
      q: 'Write the balanced equation for the decomposition of hydrogen peroxide in Part C, showing how the catalyst is written, and describe what you observed.',
      type: 'short',
      answer: '2H₂O₂(aq) → 2H₂O(l) + O₂(g), with MnO₂ written above the arrow because it is a catalyst, not a reactant. When 1–2 crystals of MnO₂ were added to 3% H₂O₂, rapid, vigorous bubbling of O₂ gas occurred immediately (the solution may warm), while H₂O₂ alone showed almost no bubbling.',
      keyPoints: ['Balanced 2 : 2 : 1 equation', 'MnO₂ above the arrow', 'Observation: rapid O₂ bubbling', 'Catalyst speeds the reaction, not consumed'],
      difficulty: 'E',
      explanation: 'H₂O₂ is thermodynamically unstable but kinetically slow; the catalyst removes the kinetic barrier.'
    },
    {
      q: 'Using your Part B data, interpret the effect of temperature on reaction rate in complete sentences, and explain how you would estimate the temperature at which sulfur appears in 20 seconds.',
      type: 'short',
      answer: 'As the temperature of the HCl/Na₂S₂O₃ mixture increased from the ice bath to room temperature to the hot bath, the time for the sulfur cloudiness to appear decreased, so the reaction rate increased. At higher temperature, molecules move faster, collide more often, and a larger fraction of collisions have at least the activation energy. To estimate the temperature for a 20 s reaction, I locate 20 s on the time (x) axis, move up to my smooth trend line, and read the corresponding temperature on the y-axis.',
      keyPoints: ['Higher T → shorter time → faster rate', 'Explanation with collisions/energy ≥ Eₐ', 'Graph reading: 20 s on x-axis → trend line → y-axis', 'Complete sentences'],
      difficulty: 'M',
      explanation: 'Temperature is on the y-axis and time on the x-axis as the manual directs.'
    },
    {
      q: 'Rank the four acids in Part A1 by decreasing reaction rate with magnesium and justify your ranking.',
      type: 'short',
      answer: 'HCl (6 M) > H₂SO₄ (3 M) > H₃PO₄ (6 M) > CH₃COOH (6 M). The rate depends on the concentration of H₃O⁺ that actually reacts with Mg. HCl and H₂SO₄ are strong acids and ionize essentially completely (≈6 M and ≈3 M H₃O⁺). H₃PO₄ and acetic acid are weak acids that ionize only slightly, so even at 6 M they give much less H₃O⁺ (acetic acid least of all, since its Kₐ is smallest), so they react slowly.',
      keyPoints: ['Correct order', 'Strong acids ionize completely; weak acids partially', 'Rate depends on [H₃O⁺], not the label molarity', 'Acetic acid weakest (smallest Kₐ)'],
      difficulty: 'M',
      explanation: 'This is the “nature of the reactants” factor.'
    },
    {
      q: 'ESSAY: Using the four parts of this experiment, explain how nature of reactants, temperature, a catalyst, and concentration each affect reaction rate. For each, name the reaction used, what you observed, and the collision-theory explanation. Then describe how you would design an experiment to test the fifth factor, surface area.',
      type: 'essay',
      answer: 'Nature of reactants (Part A): Mg reacted fastest with 6 M HCl and slowest with 6 M acetic acid because strong acids supply far more H₃O⁺ than weak acids; among metals in 6 M HCl, Mg > Zn > Cu (no reaction) because of their different reactivities (Cu is below H₂ in the activity series). Temperature (Part B): in 2HCl + Na₂S₂O₃ → S + SO₂ + 2NaCl + H₂O, sulfur cloudiness appeared much faster in the hot bath than in ice, because higher temperature increases collision frequency and, especially, the fraction of collisions with energy ≥ Eₐ (roughly doubling the rate per 10 °C). Catalyst (Part C): MnO₂ made 3% H₂O₂ bubble O₂ vigorously (2H₂O₂ → 2H₂O + O₂) by providing a lower-activation-energy pathway; it is not consumed. Concentration (Part D): Mg disappeared fastest in 6 M HCl and slowest in 1 M HCl; plotting mol HCl/mol Mg vs time showed that more acid per Mg gives a shorter time, because more H⁺ ions per volume collide more often with the Mg. Surface area: react equal masses of Mg ribbon and Mg powder (or CaCO₃ chips vs powder) with the same volume and concentration of HCl at the same temperature and compare times; the powder, with more exposed surface, should react faster. In every case only one variable is changed while the others are held constant.',
      keyPoints: ['All four factors with the correct reaction/part', 'Observations stated for each', 'Collision theory / activation-energy reasoning for each', 'Catalyst lowers Eₐ and is not consumed', 'Valid surface-area design changing only one variable'],
      difficulty: 'H',
      explanation: 'Organize by factor; tie each observation to collision frequency, collision energy, or Eₐ.'
    }
  ]
};
