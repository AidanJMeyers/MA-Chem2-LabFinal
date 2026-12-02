import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip } from '../components/Visual.jsx';
import { GalvanicCell, NernstPlot } from '../components/Diagrams.jsx';

// Reduction-potential ladder: higher = stronger tendency to be reduced (cathode).
function PotentialLadder({ maxWidth = 420 }) {
  const rows = [
    { l: 'Ag⁺ + e⁻ → Ag', e: 0.8 },
    { l: 'Cu²⁺ + 2e⁻ → Cu', e: 0.34 },
    { l: 'Fe²⁺ + 2e⁻ → Fe', e: -0.44 },
    { l: 'Zn²⁺ + 2e⁻ → Zn', e: -0.76 },
    { l: 'Mg²⁺ + 2e⁻ → Mg', e: -2.37 }
  ];
  const Y = (e) => 30 + ((0.9 - e) / 3.4) * 250;
  return (
    <svg viewBox="0 0 420 300" width="100%" style={{ maxWidth }} role="img" aria-label="Standard reduction potential ladder">
      <line x1="120" y1="20" x2="120" y2="285" stroke="#334155" strokeWidth="2" />
      <text x="128" y="16" fontSize="10" fill="#059669" fontWeight="700">more positive → better CATHODE (reduced)</text>
      <text x="128" y="296" fontSize="10" fill="#e11d48" fontWeight="700">more negative → better ANODE (oxidized)</text>
      {rows.map((r) => (
        <g key={r.l}>
          <line x1="112" x2="128" y1={Y(r.e)} y2={Y(r.e)} stroke="#334155" strokeWidth="2" />
          <text x="104" y={Y(r.e) + 4} fontSize="11" textAnchor="end" fill="#0f172a" fontWeight="600">{r.e > 0 ? '+' : ''}{r.e.toFixed(2)} V</text>
          <text x="138" y={Y(r.e) + 4} fontSize="11" fill="#334155">{r.l}</text>
        </g>
      ))}
      <text x="300" y="150" fontSize="10" fill="#475569">E°cell = E°cathode − E°anode</text>
      <text x="300" y="164" fontSize="10" fill="#475569">(the vertical gap)</text>
    </svg>
  );
}

export default {
  id: 12,
  label: 'Exp 12',
  longLabel: 'Experiment 12',
  pages: '82–89',
  title: 'Electrochemistry: Galvanic Cells & the Nernst Equation',
  subtitle: 'Build cells from Cu, Zn, Fe, Mg couples; rank reduction potentials; see concentration change E (Nernst)',
  objective:
    'To build galvanic cells from several metal/metal-ion redox couples, measure their cell potentials, and use them to rank the couples’ reduction potentials (relative to Zn²⁺/Zn); then to show — with a concentration cell, complex/precipitate formation, and a dilution series — that cell potential depends on ion concentration exactly as the Nernst equation predicts.',
  blocks: [
    {
      id: 'redox-galvanic',
      title: 'Redox & the Galvanic Cell',
      subtitle: 'Anode, cathode, wire, salt bridge',
      images: [
        { src: 'ch12_electrochem/12a_galvanic_cell_fig_p82.png', alt: 'Lab manual p.82 Figure 1 — schematic galvanic cell: copper anode (−, oxidation, black lead) in copper sulfate and silver cathode (+, reduction, red lead) in silver nitrate, joined by a salt bridge and wire', caption: 'Manual Fig. 1 (p.82): Cu/Ag galvanic cell' }
      ],
      content: (
        <>
          <p>
            A <strong>redox reaction</strong> transfers electrons: the species that loses electrons is <strong>oxidized</strong>, the one that gains
            them is <strong>reduced</strong>. Drop copper wire into Ag⁺ solution and the transfer happens right at the metal surface — silver
            crystals grow and the solution turns blue. A <strong>galvanic (voltaic) cell</strong> separates the two halves so the electrons are
            forced through an external wire, where they can do work and where a voltmeter can measure the driving force.
          </p>
          <Eq label="[1] overall">Cu(s) + 2 Ag⁺(aq) → 2 Ag(s) + Cu²⁺(aq)</Eq>
          <Eq label="[2] oxidation (anode)">Cu(s) → Cu²⁺(aq) + 2e⁻</Eq>
          <Eq label="[3] reduction (cathode)">2 Ag⁺(aq) + 2e⁻ → 2 Ag(s)</Eq>
          <Figure caption="Electrons travel anode → cathode through the wire; ions travel through the salt bridge to keep each beaker electrically neutral.">
            <GalvanicCell anode="Zn" anodeIon="Zn²⁺" cathode="Cu" cathodeIon="Cu²⁺" />
          </Figure>
          <Table
            headers={['', 'Anode', 'Cathode']}
            rows={[
              ['Process', 'Oxidation (loses e⁻)', 'Reduction (gains e⁻)'],
              ['Sign in a galvanic cell', 'Negative (−) — releases e⁻ into the wire', 'Positive (+) — pulls e⁻ from the wire'],
              ['Voltmeter lead (manual)', 'Black', 'Red'],
              ['Electrode mass over time', 'Decreases (metal dissolves)', 'Increases (metal plates out)'],
              ['Salt-bridge ions that move toward it', 'Anions (NO₃⁻)', 'Cations (K⁺)']
            ]}
          />
          <Callout kind="info" title="What the salt bridge does">
            Filter paper soaked in 0.1 M KNO₃ completes the <em>internal</em> circuit. As Cu²⁺ forms at the anode, NO₃⁻ migrates in (or Cu²⁺
            migrates out); as Ag⁺ is removed at the cathode, K⁺ migrates in. Without it, charge builds up in each beaker and current stops
            almost instantly — the voltmeter reads ~0. A fresh salt bridge is used for every cell so ions from one cell don’t contaminate the next.
          </Callout>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li><strong>AN OX, RED CAT</strong> — ANode = OXidation, REDuction = CAThode.</li>
            <li>Each half-cell = electrode (reduced form, the metal) + solution of its cation (oxidized form). That pair is a <strong>redox couple</strong>.</li>
          </ul>
        </>
      )
    },
    {
      id: 'cell-potentials',
      title: 'Part A — Cell Potentials & Relative Reduction Potentials',
      subtitle: 'Six cells from Cu, Zn, Fe, Mg (all 0.1 M)',
      images: [
        { src: 'ch12_electrochem/12d_cell_table_p87.png', alt: 'Lab manual p.87 — report table for the six galvanic cells (Cu-Zn, Cu-Mg, Cu-Fe, Zn-Mg, Fe-Mg, Zn-Fe): measured Ecell, anode, cathode and their half-reactions', caption: 'Report sheet p.87: the six cells' }
      ],
      content: (
        <>
          <p>
            Each metal has a different tendency to give up electrons. The cell potential, E<sub>cell</sub>, measures the <em>difference</em> between
            the two couples’ reduction potentials: E<sub>cell</sub> = E<sub>cathode</sub> − E<sub>anode</sub>. The couple with the
            <strong> more positive reduction potential</strong> is reduced (cathode); the other is oxidized (anode). For Cu/Ag:
            E°<sub>cell</sub> = +0.80 − (+0.34) = +0.46 V.
          </p>
          <Figure caption="Standard reduction potentials (25 °C, 1 M). The higher couple is always the cathode.">
            <PotentialLadder />
          </Figure>
          <h4 className="font-semibold text-slate-900">All six cells (standard values; your 0.1 M readings will be close but lower)</h4>
          <Table
            headers={['Cell', 'Anode (−) oxidation', 'Cathode (+) reduction', 'Cell reaction', 'E°cell']}
            rows={[
              ['Cu–Zn', 'Zn → Zn²⁺ + 2e⁻', 'Cu²⁺ + 2e⁻ → Cu', 'Zn + Cu²⁺ → Zn²⁺ + Cu', '0.34 − (−0.76) = 1.10 V'],
              ['Cu–Mg', 'Mg → Mg²⁺ + 2e⁻', 'Cu²⁺ + 2e⁻ → Cu', 'Mg + Cu²⁺ → Mg²⁺ + Cu', '0.34 − (−2.37) = 2.71 V'],
              ['Cu–Fe', 'Fe → Fe²⁺ + 2e⁻', 'Cu²⁺ + 2e⁻ → Cu', 'Fe + Cu²⁺ → Fe²⁺ + Cu', '0.34 − (−0.44) = 0.78 V'],
              ['Zn–Mg', 'Mg → Mg²⁺ + 2e⁻', 'Zn²⁺ + 2e⁻ → Zn', 'Mg + Zn²⁺ → Mg²⁺ + Zn', '−0.76 − (−2.37) = 1.61 V'],
              ['Fe–Mg', 'Mg → Mg²⁺ + 2e⁻', 'Fe²⁺ + 2e⁻ → Fe', 'Mg + Fe²⁺ → Mg²⁺ + Fe', '−0.44 − (−2.37) = 1.93 V'],
              ['Zn–Fe', 'Zn → Zn²⁺ + 2e⁻', 'Fe²⁺ + 2e⁻ → Fe', 'Zn + Fe²⁺ → Zn²⁺ + Fe', '−0.44 − (−0.76) = 0.32 V']
            ]}
          />
          <h4 className="font-semibold text-slate-900">Additivity (report Q3 & Q4)</h4>
          <p className="text-sm">
            Cell potentials add like differences in height: going Cu → Zn → Mg on the ladder is the same total drop as Cu → Mg directly.
          </p>
          <Eq>E(Cu–Zn) + E(Zn–Mg) = 1.10 + 1.61 = 2.71 V = E(Cu–Mg)</Eq>
          <Eq>E(Zn–Fe) + E(Zn–Mg) = 0.32 + 1.61 = 1.93 V = E(Fe–Mg)</Eq>
          <p className="text-sm">
            Because E<sub>cell</sub> = E<sub>cath</sub> − E<sub>an</sub>, the shared couple (Zn) cancels out when you add the two cells — the sums
            agree within experimental error. That is also why we can pick <em>one</em> couple as a reference and measure everything relative to it.
          </p>
          <Callout kind="tip" title="Procedure details & why">
            <ul className="list-disc ml-5 space-y-1">
              <li><strong>Polish</strong> each metal with steel wool, dip briefly in ~1 M HNO₃ (caution!), rinse with distilled water — removes oxide
                coatings that block electron transfer and lower the reading (magnesium is the worst offender, so Mg cells often read well below 2.7 V).</li>
              <li>If the meter reads <strong>negative</strong>, the leads are reversed — swap them and record the positive value. <strong>“Red, right, plus”</strong>:
                red lead → cathode (+).</li>
              <li>Use a <strong>new salt bridge</strong> for each cell; share the 0.1 M solutions between groups.</li>
            </ul>
          </Callout>
        </>
      )
    },
    {
      id: 'relative-zn',
      title: 'Reduction Potentials Relative to Zn²⁺(0.1 M)/Zn = −0.79 V',
      subtitle: 'Report table Q5 and percent error',
      images: [],
      content: (
        <>
          <p>
            You can’t measure a single half-cell’s potential — only differences. So the manual assigns the Zn²⁺(0.1 M)/Zn couple the value
            <strong> −0.79 V</strong> and finds every other couple from its cell with zinc. Where does −0.79 V come from? The Nernst equation for
            0.1 M Zn²⁺: E = −0.76 − (0.0592/2)·log(1/0.1) = −0.76 − 0.0296 = <strong>−0.79 V</strong>. The same 0.0296-V correction applies to every
            0.1 M M²⁺/M couple, so the “calculated” values are E° − 0.03 V.
          </p>
          <Eq note="when Zn is the anode (Cu–Zn, Zn–Fe cells)">E(couple) = E<sub>cell, measured</sub> + (−0.79 V)</Eq>
          <Eq note="when Zn is the cathode (Zn–Mg cell) — Mg sits below Zn">E(Mg²⁺/Mg) = −0.79 V − E<sub>cell, measured</sub></Eq>
          <Table
            headers={['Couple (0.1 M)', 'Calculated E (Nernst)', 'Example measured Ecell vs Zn', 'Experimental E', '% error']}
            rows={[
              ['Cu²⁺/Cu', '0.34 − 0.03 = +0.31 V', '1.08 V (Cu–Zn)', '1.08 − 0.79 = +0.29 V', '|0.29 − 0.31|/0.31 × 100 ≈ 6.4 %'],
              ['Fe²⁺/Fe', '−0.44 − 0.03 = −0.47 V', '0.30 V (Zn–Fe)', '0.30 − 0.79 = −0.49 V', '≈ 4.3 %'],
              ['Zn²⁺/Zn', '−0.79 V', '0 (Zn–Zn)', '−0.79 V', '0 %'],
              ['Mg²⁺/Mg', '−2.37 − 0.03 = −2.40 V', '1.20 V (Zn–Mg)', '−0.79 − 1.20 = −1.99 V', '≈ 17 % (oxide layer)']
            ]}
          />
          <Eq>% error = |experimental − calculated| / |calculated| × 100 %</Eq>
          <Callout kind="info" title="Why measured values deviate (manual p.84)">
            Real readings differ from theory because of electrode <strong>surface activity</strong> (oxide films, impurities), ion
            <strong> activity</strong> ≠ concentration, salt-bridge resistance, and meter draw. Mg is notorious for an oxide coat.
          </Callout>
        </>
      )
    },
    {
      id: 'concentration-cell',
      title: 'Part B — Concentration Cell, Complex & Precipitate',
      subtitle: '1 M vs 0.001 M Cu²⁺; then add NH₃, then Na₂S',
      images: [
        { src: 'ch12_electrochem/12c_concentration_cell_fig_p86.png', alt: 'Lab manual p.86 Figure 2 — copper concentration cell: copper electrodes in 1 M and 0.001 M CuSO₄ joined by a salt bridge; NH₃ and Na₂S are added to the dilute side', caption: 'Manual Fig. 2 (p.86): Cu²⁺ concentration cell' }
      ],
      content: (
        <>
          <p>
            A <strong>concentration cell</strong> uses the <em>same</em> couple on both sides, so E°<sub>cell</sub> = 0. Any voltage comes purely from
            the concentration difference: the system tries to equalise the concentrations. The <strong>dilute side is the anode</strong> (Cu dissolves,
            raising its [Cu²⁺]); the <strong>concentrated side is the cathode</strong> (Cu²⁺ plates out, lowering its [Cu²⁺]).
          </p>
          <Eq>Anode (0.001 M): Cu(s) → Cu²⁺(dil) + 2e⁻     Cathode (1 M): Cu²⁺(conc) + 2e⁻ → Cu(s)</Eq>
          <Worked
            title="Predicted concentration-cell potential"
            given="E° = 0, n = 2, Q = [Cu²⁺]anode / [Cu²⁺]cathode = 0.001 / 1"
            steps={[
              'E = E° − (0.0592/n) log Q',
              'E = 0 − (0.0592/2) log(0.001/1) = −0.0296 × (−3)',
              'E = +0.0888 V'
            ]}
            answer="E ≈ 0.089 V — a potential is recorded because the concentrations differ"
          />
          <h4 className="font-semibold text-slate-900">Adding NH₃, then Na₂S, to the dilute (anode) side</h4>
          <Table
            headers={['Addition', 'What you see', 'Effect on free [Cu²⁺] (anode)', 'Effect on E']}
            rows={[
              ['6 M NH₃ (until precipitate redissolves)', 'Light-blue Cu(OH)₂ precipitate forms first, then dissolves to deep royal-blue [Cu(NH₃)₄]²⁺', 'Drops sharply — Cu²⁺ is tied up in the complex', 'Increases (Q gets smaller, −log Q bigger)'],
              ['0.2 M Na₂S', 'Black precipitate of CuS', 'Drops even further — CuS is extremely insoluble', 'Increases further']
            ]}
          />
          <Eq note="lower [Cu²⁺] on the anode side → smaller Q → larger E">E = −(0.0592/2) log([Cu²⁺]anode / [Cu²⁺]cathode)</Eq>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Bigger concentration ratio → bigger voltage (each factor of 10 ≈ 0.0296 V for n = 2).</li>
            <li>Complexation and precipitation are just Le Chatelier tricks to remove free Cu²⁺.</li>
            <li>Caution: concentrated NH₃ and Na₂S — don’t inhale; work in a ventilated area.</li>
          </ul>
        </>
      )
    },
    {
      id: 'nernst',
      title: 'Part C — The Nernst Equation & an Unknown [Cu²⁺]',
      subtitle: 'Zn | Zn²⁺(0.1 M) || Cu²⁺(x M) | Cu',
      images: [
        { src: 'ch12_electrochem/12b_nernst_p84.png', alt: 'Lab manual p.84 — Nernst equation, Q for the Cu/Ag cell, and rearrangement of the Zn/Cu Nernst equation into straight-line form y = b + mx', caption: 'Manual p.84: Nernst equation and its straight-line form' }
      ],
      content: (
        <>
          <p>
            Standard potentials assume 1 M ions at 25 °C. The <strong>Nernst equation</strong> corrects for any other concentrations through the
            reaction quotient Q (products over reactants, solids omitted). n is the moles of electrons transferred (2 for Cu/Zn and Cu/Ag).
          </p>
          <Eq label="[6]">E<sub>cell</sub> = E°<sub>cell</sub> − (0.0592 / n) log Q</Eq>
          <Eq label="[7] Zn/Cu">E<sub>cell</sub> = 1.10 − (0.0592/2) log([Zn²⁺]/[Cu²⁺])</Eq>
          <Eq label="[8] y = b + mx">E<sub>cell</sub> = [1.10 − (0.0592/2) log[Zn²⁺]] + (0.0592/2) log[Cu²⁺]</Eq>
          <Callout kind="warn" title="Manual error (p.84)">
            The manual says a plot of E<sub>cell</sub> vs log[Cu²⁺] has a “<em>negative</em> slope of 0.0592/2.” From equation 8 the slope is
            <strong> +0.0592/2 = +0.0296 V</strong>: more dilute Cu²⁺ (more negative log) gives a <em>smaller</em> E<sub>cell</sub>. The line rises left → right.
          </Callout>
          <Worked
            title="Calculated Ecell for the dilution series (report table C.1)"
            given="E° = 1.10 V, [Zn²⁺] = 0.1 M. Assumption: each flask is a 100-mL volumetric flask, so 1 mL → 100 mL is a 1/100 dilution (manual doesn’t state the flask size)."
            steps={[
              'Simplified: E = 1.10 − 0.0296 log(0.1/[Cu²⁺]) = 1.1296 + 0.0296 log[Cu²⁺]',
              'Solution 1: [Cu²⁺] = 0.1 M, log = −1 → E = 1.10 V',
              'Solution 2: 1.0 × 10⁻³ M, log = −3 → E = 1.10 − 0.0296(2) = 1.04 V',
              'Solution 3: 1.0 × 10⁻⁵ M, log = −5 → E = 1.10 − 0.0296(4) = 0.98 V',
              'Solution 4: 1.0 × 10⁻⁷ M, log = −7 → E = 1.10 − 0.0296(6) = 0.92 V'
            ]}
            answer="Each 100-fold dilution lowers Ecell by 0.0592 V"
          />
          <Figure caption="Plot E_cell (measured and calculated) vs log[Cu²⁺]; read an unknown from its measured E.">
            <NernstPlot />
          </Figure>
          <Worked
            title="Finding the unknown (optional Part C.5)"
            given="Measured E = 1.01 V with the same Zn reference"
            steps={[
              '1.01 = 1.1296 + 0.0296 log[Cu²⁺]',
              'log[Cu²⁺] = (1.01 − 1.1296)/0.0296 = −4.04',
              '[Cu²⁺] = 10⁻⁴·⁰⁴'
            ]}
            answer="[Cu²⁺] ≈ 9.1 × 10⁻⁵ M (or read it off your own graph’s line)"
          />
          <p className="text-sm">
            Measured values usually sit a bit below the calculated line and deviate most at very low concentration: electrode surface effects,
            activities vs concentrations, impurities, dilution/pipetting errors, and the voltmeter’s limited resolution (an expanded-scale
            0–1.5 V meter helps).
          </p>
          <ExamTip>
            Expect: identify anode/cathode and write half-reactions for a given pair; compute E°cell from a table; show additivity; predict
            E for a concentration cell (dilute side = anode); explain the effect of NH₃ or Na₂S; a Nernst calculation with n = 2; and “why is
            a salt bridge needed?” Essay prompts often ask you to connect the Nernst equation to Le Chatelier’s principle.
          </ExamTip>
        </>
      )
    },
    {
      id: 'safety-waste',
      title: 'Safety, Waste & Error Summary',
      subtitle: 'What to write in the safety and error sections',
      images: [],
      content: (
        <>
          <Table
            headers={['Hazard / step', 'Precaution']}
            rows={[
              ['~1 M HNO₃ dip for electrodes', 'Corrosive oxidizer — goggles, gloves, brief dip only, rinse with distilled water'],
              ['6 M / concentrated NH₃', 'Pungent, irritating — do not inhale; waft only'],
              ['Na₂S', 'Toxic; with acid releases H₂S gas — keep away from acids'],
              ['Metal-ion solutions (Cu²⁺, Zn²⁺, Fe²⁺, Mg²⁺)', '“Waste Metal Solutions” container; rinses (2× tap, 2× distilled) also into waste'],
              ['Metal strips', 'Return to labelled containers — do not discard']
            ]}
          />
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Low readings: oxide films (poor polishing), dried-out or reused salt bridge, loose alligator clips.</li>
            <li>Negative reading: leads reversed (swap; red → cathode).</li>
            <li>Additivity check failing badly usually means a bad electrode surface, not bad theory.</li>
          </ul>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Oxidation / Reduction', def: 'Loss / gain of electrons (OIL RIG).', tag: 'core', tagColor: 'violet' },
      { term: 'Anode', def: 'Electrode where oxidation occurs; negative (−) in a galvanic cell; black lead.' },
      { term: 'Cathode', def: 'Electrode where reduction occurs; positive (+) in a galvanic cell; red lead.' },
      { term: 'Galvanic (voltaic) cell', def: 'Spontaneous redox reaction separated into half-cells so electrons flow through an external wire.' },
      { term: 'Half-cell / redox couple', def: 'Metal electrode (reduced form) in a solution of its cation (oxidized form).' },
      { term: 'Salt bridge', def: 'KNO₃-soaked paper that lets ions migrate, keeping each half-cell neutral and completing the circuit.' },
      { term: 'Cell potential (Ecell)', def: 'Voltage between electrodes = Ecathode − Eanode; positive for a spontaneous cell.' },
      { term: 'Standard reduction potential (E°)', def: 'Tendency of a couple to be reduced at 1 M, 25 °C; more positive = better oxidizing agent.' },
      { term: 'Concentration cell', def: 'Same couple on both sides at different concentrations; E° = 0, E from Nernst only.' },
      { term: 'Nernst equation', def: 'E = E° − (0.0592/n) log Q at 25 °C.', tag: 'law', tagColor: 'sky' },
      { term: 'Reaction quotient (Q)', def: 'Products/reactants at the current (non-equilibrium) concentrations; solids omitted.' },
      { term: 'Potentiometer / voltmeter', def: 'Measures the cell potential in the external circuit.' },
      { term: 'Complex ion', def: '[Cu(NH₃)₄]²⁺ — ties up Cu²⁺ and lowers its free concentration.' }
    ],
    laws: [
      { name: 'Cell potential', desc: 'E°cell = E°cathode − E°anode (cathode = more positive reduction potential)' },
      { name: 'Nernst equation', desc: 'Ecell = E°cell − (0.0592/n) log Q; for Zn/Cu: Q = [Zn²⁺]/[Cu²⁺]' },
      { name: 'Straight-line form', desc: 'Ecell = constant + (0.0592/2) log[Cu²⁺] → slope +0.0296 V per tenfold change' },
      { name: 'Additivity', desc: 'E(Cu–Zn) + E(Zn–Mg) = E(Cu–Mg); E(Zn–Fe) + E(Zn–Mg) = E(Fe–Mg)' },
      { name: 'Relative to zinc', desc: 'E(couple) = Ecell + (−0.79 V) when Zn is the anode; −0.79 V = E° for Zn at 0.1 M from Nernst' },
      { name: 'Concentration cell', desc: 'E = (0.0592/2) log([conc]/[dil]); dilute side = anode' }
    ],
    methods: [
      { name: 'AN OX, RED CAT', expand: 'ANode–OXidation, REDuction–CAThode', desc: 'Pair with “electrons flow from anode to cathode (A → C, alphabetical).”' },
      { name: 'Red, right, plus', desc: 'Red lead on the right-hand cathode (+). A negative meter reading means the leads are swapped.' },
      { name: 'Picking the anode', desc: 'Look up both E° values; the lower (more negative) one is oxidized. E°cell = higher − lower.' },
      { name: 'Nernst in 3 steps', desc: 'Write the cell reaction → build Q (aqueous ions only) → plug into E = E° − (0.0592/n) log Q.' },
      { name: 'Effect of removing Cu²⁺', desc: 'Removing a reactant ion (complex/precipitate) on the cathode side lowers E; on the anode side (product ion) raises E.' }
    ],
    diagrams: [
      { title: 'Galvanic cell', visual: <GalvanicCell maxWidth={380} />, caption: 'Zn anode (−), Cu cathode (+), salt bridge completes the circuit.' },
      { title: 'Reduction-potential ladder', visual: <PotentialLadder maxWidth={340} />, caption: 'Higher couple = cathode; gap = E°cell.' },
      { title: 'Nernst plot', visual: <NernstPlot maxWidth={360} />, caption: 'Slope = +0.0296 V per decade of [Cu²⁺].' }
    ]
  },
  questions: [
    {
      q: 'In a galvanic cell made from Zn/Zn²⁺ and Cu/Cu²⁺, which statement is correct?',
      type: 'mcq',
      choices: [
        'Zn is the cathode and is reduced',
        'Electrons flow through the salt bridge from Cu to Zn',
        'Zn is the anode, is oxidized, and is the negative electrode',
        'Cu²⁺ ions are oxidized at the copper electrode'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Zn has the more negative reduction potential (−0.76 V vs +0.34 V), so it is oxidized at the anode, which is negative in a galvanic cell. Electrons go through the wire (not the salt bridge) from Zn to Cu.'
    },
    {
      q: 'What is the main purpose of the KNO₃ salt bridge?',
      type: 'mcq',
      choices: [
        'To allow ions to migrate so each half-cell stays electrically neutral, completing the circuit',
        'To carry electrons between the two beakers',
        'To supply K⁺ ions that are reduced at the cathode',
        'To keep the solutions at the same temperature'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Electrons travel only through the wire. Ions in the bridge (NO₃⁻ toward the anode, K⁺ toward the cathode) balance charge; without it current stops.'
    },
    {
      q: 'Using E°(Mg²⁺/Mg) = −2.37 V and E°(Fe²⁺/Fe) = −0.44 V, what are the anode and E°cell for the Fe–Mg cell?',
      type: 'mcq',
      choices: ['Fe anode, 1.93 V', 'Mg anode, 2.81 V', 'Fe anode, 2.81 V', 'Mg anode, 1.93 V'],
      correct: 3,
      difficulty: 'M',
      explanation: 'Mg has the more negative potential → oxidized (anode). E°cell = E°cath − E°an = −0.44 − (−2.37) = 1.93 V.'
    },
    {
      q: 'A student measures E(Cu–Zn) = 1.06 V and E(Zn–Mg) = 1.45 V. Based on additivity, the Cu–Mg cell should read about:',
      type: 'mcq',
      choices: ['0.39 V', '2.51 V', '1.26 V', '1.45 V'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Zn is the shared couple and cancels: E(Cu–Mg) = E(Cu–Zn) + E(Zn–Mg) = 1.06 + 1.45 = 2.51 V.'
    },
    {
      q: 'When the voltmeter shows a negative reading, the student should:',
      type: 'mcq',
      choices: [
        'Record the negative value — the reaction is non-spontaneous',
        'Add more KNO₃ to the salt bridge',
        'Re-polish both electrodes with steel wool',
        'Reverse the connections so the red lead is on the cathode and record the positive value'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'A negative reading just means the leads are reversed. “Red, right, plus” — red lead to the cathode (+).'
    },
    {
      q: 'In the Cu²⁺ concentration cell (1 M | 0.001 M), which electrode is the anode?',
      type: 'mcq',
      choices: [
        'The copper in 1 M CuSO₄',
        'The copper in 0.001 M CuSO₄',
        'Neither — E° = 0 so no current flows',
        'The salt bridge'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'The cell runs to equalise concentrations: Cu dissolves on the dilute side (oxidation → anode) and Cu²⁺ plates out on the concentrated side (cathode).'
    },
    {
      q: 'Adding 6 M NH₃ to the 0.001 M (anode) side of the copper concentration cell makes the cell potential:',
      type: 'mcq',
      choices: [
        'Increase, because free Cu²⁺ is tied up as [Cu(NH₃)₄]²⁺, lowering [Cu²⁺] on the anode side',
        'Decrease, because NH₃ is a base',
        'Drop to zero, because the complex blocks the salt bridge',
        'Stay the same, because the total copper is unchanged'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'E = −(0.0592/2) log([Cu²⁺]anode/[Cu²⁺]cathode). Complexation lowers free [Cu²⁺] at the anode → smaller Q → larger E. Na₂S (CuS precipitate) lowers it even more.'
    },
    {
      q: 'According to equation 8, a plot of Ecell vs log[Cu²⁺] for the Zn/Cu cell (constant [Zn²⁺]) is a straight line with slope:',
      type: 'mcq',
      choices: ['−0.0592', '−0.0296', '+0.0296', '+1.10'],
      correct: 2,
      difficulty: 'H',
      explanation: 'Ecell = 1.10 − 0.0296 log[Zn²⁺] + 0.0296 log[Cu²⁺]. The coefficient of log[Cu²⁺] is +0.0592/2 = +0.0296 V. (The manual’s text says “negative” — that is an error.)'
    },
    {
      q: 'Why are the metal strips polished with steel wool and briefly dipped in dilute HNO₃ before use?',
      type: 'mcq',
      choices: [
        'To make them heavier so they don’t float',
        'To coat them with a protective nitrate layer',
        'To remove oxide/tarnish films that interfere with electron transfer and lower the measured potential',
        'To convert the metals to their ions before the experiment'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Surface oxides (especially on Mg and Fe) add resistance and change surface activity, giving low, unstable readings.'
    },
    {
      q: 'Calculate the theoretical potential of the copper concentration cell with 1.0 M Cu²⁺ on one side and 0.0010 M Cu²⁺ on the other (25 °C).',
      type: 'math',
      correct: 0.0888,
      unit: 'V',
      tolerance: 0.03,
      hint: 'E° = 0 for a concentration cell; n = 2; Q = [dilute]/[concentrated].',
      difficulty: 'M',
      explanation: 'E = E° − (0.0592/n) log Q\nE = 0 − (0.0592/2) log(0.0010/1.0)\nE = −0.0296 × (−3.00)\nE = +0.0888 V ≈ 0.089 V'
    },
    {
      q: 'Calculate Ecell for Zn(s) | Zn²⁺(0.10 M) || Cu²⁺(1.0 × 10⁻³ M) | Cu(s). Use E°cell = 1.10 V.',
      type: 'math',
      correct: 1.041,
      unit: 'V',
      tolerance: 0.02,
      hint: 'Q = [Zn²⁺]/[Cu²⁺]; n = 2.',
      difficulty: 'M',
      explanation: 'Q = [Zn²⁺]/[Cu²⁺] = 0.10 / 1.0 × 10⁻³ = 100\nE = 1.10 − (0.0592/2) log(100)\nE = 1.10 − 0.0296 × 2\nE = 1.10 − 0.0592 = 1.04 V'
    },
    {
      q: 'The Zn–Fe cell measures 0.30 V with Zn as the anode. Using Zn²⁺(0.1 M)/Zn = −0.79 V, what is the experimental reduction potential of Fe²⁺/Fe?',
      type: 'math',
      correct: -0.49,
      unit: 'V',
      tolerance: 0.03,
      hint: 'E(couple) = Ecell, measured + (−0.79 V) when Zn is the anode.',
      difficulty: 'E',
      explanation: 'E(Fe²⁺/Fe) = Ecell + (−0.79 V)\n= 0.30 V − 0.79 V\n= −0.49 V\n(Calculated for 0.1 M: −0.44 − 0.03 = −0.47 V → ≈ 4 % error.)'
    },
    {
      q: 'A Zn | Zn²⁺(0.10 M) || Cu²⁺(unknown) | Cu cell reads 1.01 V. Using E = 1.1296 + 0.0296 log[Cu²⁺], what is [Cu²⁺]?',
      type: 'math',
      correct: 9.1e-5,
      unit: 'M',
      tolerance: 0.05,
      hint: 'Solve for log[Cu²⁺], then take 10^x.',
      difficulty: 'H',
      explanation: '1.01 = 1.1296 + 0.0296 log[Cu²⁺]\nlog[Cu²⁺] = (1.01 − 1.1296)/0.0296 = −0.1196/0.0296 = −4.04\n[Cu²⁺] = 10^(−4.04) = 9.1 × 10⁻⁵ M'
    },
    {
      q: 'True or False: In a galvanic cell, the cathode is the positive electrode because reduction there draws electrons out of the external circuit.',
      type: 'tf',
      correct: 0,
      difficulty: 'E',
      explanation: 'True. Oxidation at the anode releases electrons (negative); reduction at the cathode consumes them (positive).'
    },
    {
      q: 'Explain why the sum of the Cu–Zn and Zn–Mg cell potentials should equal the Cu–Mg cell potential.',
      type: 'short',
      answer:
        'Each cell potential is a difference of reduction potentials: E(Cu–Zn) = E(Cu) − E(Zn) and E(Zn–Mg) = E(Zn) − E(Mg). Adding them, the zinc term cancels: E(Cu) − E(Mg) = E(Cu–Mg). Standard values: 1.10 + 1.61 = 2.71 V. Small mismatches in lab come from electrode surface oxides and meter error.',
      keyPoints: [
        'Ecell = Ecathode − Eanode (a difference)',
        'Shared Zn couple cancels when cells are added',
        'Numeric check: 1.10 + 1.61 = 2.71 V',
        'Deviations due to surfaces/oxide (esp. Mg) or meter'
      ],
      difficulty: 'M',
      explanation: 'Same logic answers report Q4: Zn–Fe + Zn–Mg = Fe–Mg (0.32 + 1.61 = 1.93 V).'
    },
    {
      q: 'In the concentration cell, Na₂S is added to the 0.001 M CuSO₄ side (already containing NH₃). Describe what you observe and explain the change in cell potential.',
      type: 'short',
      answer:
        'A black precipitate of CuS forms. CuS is extremely insoluble, so it removes almost all remaining free Cu²⁺ from the dilute (anode) half-cell. With [Cu²⁺]anode much smaller, Q = [Cu²⁺]anode/[Cu²⁺]cathode becomes very small and E = −(0.0592/2) log Q becomes larger — the potential increases beyond the value seen after adding NH₃.',
      keyPoints: [
        'Observation: black CuS precipitate',
        'Free [Cu²⁺] on the anode side drops',
        'Q decreases → E increases (Nernst)',
        'Effect larger than with NH₃ complex'
      ],
      difficulty: 'M',
      explanation: 'Precipitation and complexation are both ways to remove an ion — Le Chatelier applied to electrochemistry.'
    },
    {
      q: 'Why does the manual assign the Zn²⁺(0.1 M)/Zn couple a potential of −0.79 V instead of the standard −0.76 V?',
      type: 'short',
      answer:
        'The zinc solution is 0.1 M, not the standard 1 M, so the Nernst equation applies to the half-reaction Zn²⁺ + 2e⁻ → Zn: E = −0.76 − (0.0592/2) log(1/[Zn²⁺]) = −0.76 − 0.0296 log(10) = −0.79 V. A less concentrated oxidized form makes reduction slightly less favourable, so the potential is slightly more negative.',
      keyPoints: [
        'Standard potentials assume 1 M; solution is 0.1 M',
        'Apply Nernst to the half-reaction, n = 2',
        '−0.76 − 0.0296 = −0.79 V',
        'Same −0.03 V correction applies to the other 0.1 M couples'
      ],
      difficulty: 'H',
      explanation: 'This is why the “calculated” reduction potentials in report table Q5 are E° − 0.03 V.'
    },
    {
      q: 'ESSAY: Using your galvanic-cell experiment, explain how cell potential depends on (a) the identity of the two redox couples and (b) the ion concentrations. Include anode/cathode identification, the role of the salt bridge, the Nernst equation, the concentration cell, and how forming [Cu(NH₃)₄]²⁺ or CuS changed the voltage. Connect your explanation to Le Chatelier’s principle.',
      type: 'essay',
      answer:
        '(a) Each couple has a characteristic reduction potential. In a cell, the couple with the more positive potential is reduced at the cathode (+) and the other is oxidized at the anode (−); Ecell = Ecathode − Eanode. Electrons flow anode → cathode through the wire while ions in the KNO₃ salt bridge keep each half-cell neutral. Our six Cu/Zn/Fe/Mg cells let us rank the couples (Cu > Fe > Zn > Mg) and showed additivity (e.g., Cu–Zn + Zn–Mg ≈ Cu–Mg). (b) Concentration enters through the Nernst equation, E = E° − (0.0592/n) log Q. Lowering the concentration of a reactant ion or raising a product ion increases Q and lowers E — exactly the direction Le Chatelier predicts, since the reaction is less “pushed” forward. A concentration cell (1 M vs 0.001 M Cu²⁺) has E° = 0 but gave ≈ 0.09 V because the system drives toward equal concentrations, with the dilute side as anode. Adding NH₃ (forming [Cu(NH₃)₄]²⁺) and then Na₂S (precipitating CuS) on the dilute side removed free Cu²⁺, made Q smaller, and raised E. In Part C, each 100-fold dilution of Cu²⁺ (the cathode reactant) lowered Ecell by about 0.059 V, giving a straight line of slope +0.0296 V vs log[Cu²⁺] that can be used to find an unknown concentration.',
      keyPoints: [
        'Ecell = Ecathode − Eanode; more positive couple is the cathode; AN OX/RED CAT',
        'Salt bridge maintains neutrality; electrons only in the wire',
        'Nernst equation with Q and n',
        'Concentration cell: E° = 0, dilute side = anode, E ≈ 0.089 V',
        'NH₃ / Na₂S remove Cu²⁺ → E changes, explained via Q and Le Chatelier'
      ],
      difficulty: 'H',
      explanation: 'A strong essay ties the qualitative (Le Chatelier) and quantitative (Nernst) views together with your actual cells.'
    }
  ]
};
