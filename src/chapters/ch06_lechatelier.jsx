import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ObsTable, ExamTip } from '../components/Visual.jsx';
import { BufferBars } from '../components/Diagrams.jsx';

/** Ag⁺ "precipitate ladder" — each new anion steals Ag⁺ from the previous solid */
function SilverLadder({ maxWidth = 620 }) {
  const steps = [
    { f: 'Ag₂CO₃(s)', c: '#fef9c3', s: '#ca8a04', t: 'pale yellow-white', add: '+ Na₂CO₃' },
    { f: 'Ag⁺(aq) + CO₂↑', c: '#f8fafc', s: '#64748b', t: 'clear, fizzes', add: '+ HNO₃' },
    { f: 'AgCl(s)', c: '#ffffff', s: '#475569', t: 'white curdy', add: '+ HCl' },
    { f: '[Ag(NH₃)₂]⁺', c: '#f8fafc', s: '#64748b', t: 'clear, colourless', add: '+ NH₃' },
    { f: 'AgI(s)', c: '#fef08a', s: '#a16207', t: 'pale yellow', add: '+ KI' },
    { f: 'Ag₂S(s)', c: '#1f2937', s: '#111827', t: 'black', add: '+ Na₂S' }
  ];
  return (
    <svg viewBox="0 0 620 170" width="100%" style={{ maxWidth }} role="img" aria-label="Sequence of silver precipitates and complexes">
      <defs>
        <marker id="ag" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155" /></marker>
      </defs>
      {steps.map((s, i) => {
        const x = 10 + i * 102;
        return (
          <g key={i}>
            <text x={x + 40} y="18" fontSize="10" textAnchor="middle" fill="#0369a1" fontWeight="700">{s.add}</text>
            <rect x={x + 18} y="28" width="44" height="70" rx="8" fill={s.c} stroke={s.s} strokeWidth="2" />
            <text x={x + 40} y="118" fontSize="11" textAnchor="middle" fill="#0f172a" fontWeight="700">{s.f}</text>
            <text x={x + 40} y="134" fontSize="9.5" textAnchor="middle" fill="#475569">{s.t}</text>
            {i < steps.length - 1 && <line x1={x + 66} y1="63" x2={x + 114} y2="63" stroke="#334155" strokeWidth="1.5" markerEnd="url(#ag)" />}
          </g>
        );
      })}
      <text x="310" y="160" fontSize="10.5" textAnchor="middle" fill="#e11d48" fontWeight="600">Each new solid is LESS soluble than the last, so it "steals" Ag⁺ and the previous equilibrium shifts.</text>
    </svg>
  );
}

/** Colour swatches for the Cu/Ni/Co systems */
function Swatches({ items }) {
  return (
    <div className="flex flex-wrap gap-3 my-3">
      {items.map((it, i) => (
        <div key={i} className="flex items-center gap-2 text-xs">
          <span className="inline-block w-8 h-8 rounded-full border border-slate-300" style={{ background: it.color }} />
          <span><span className="font-semibold">{it.label}</span><br />{it.name}</span>
        </div>
      ))}
    </div>
  );
}

export default {
  id: 6,
  label: 'Exp 6',
  longLabel: 'Experiment 6',
  pages: '44–52',
  title: "Le Chatelier's Principle",
  subtitle: 'Qualitative stresses on equilibria: complex ions, silver precipitates, buffers, the common-ion effect and temperature.',
  objective:
    'To observe how equilibrium systems respond to stresses — adding or removing a reactant or product (via complex formation, precipitation, or acid–base reactions) and changing temperature — and to explain each colour change or precipitate with Le Chatelier’s principle: the equilibrium shifts in the direction that minimizes the stress.',
  blocks: [
    {
      id: 'principle',
      title: 'Dynamic equilibrium & Le Chatelier’s principle',
      subtitle: 'An equilibrium "pushes back" against any stress',
      images: [],
      content: (
        <>
          <p>
            Many reactions stop short of 100% yield not because of bad technique but because they are <strong>reversible</strong>: once
            products build up, they re-form reactants at the same rate that reactants form products. Concentrations then stop changing even
            though both reactions continue — a <strong>dynamic equilibrium</strong>.
          </p>
          <Callout kind="info" title="Le Chatelier’s principle (1888)">
            If an external stress (change in concentration, temperature, etc.) is applied to a system at dynamic equilibrium, the equilibrium
            shifts in the direction that minimizes the effect of that stress.
          </Callout>
          <Eq label="manual eq. 1">2 NO₂(g) (brown) ⇌ N₂O₄(g) (colourless) + 58 kJ</Eq>
          <p>
            Here heat is written as a <em>product</em>, so the forward reaction is exothermic. Treat heat like a reagent: adding heat shifts
            the reaction away from the heat (left, browner); cooling removes heat so the reaction shifts right to replace it (more colourless
            N₂O₄). Adding NO₂ shifts right; removing N₂O₄ shifts right. In this lab, you never add a chemical "directly" to a side — instead you
            add something that <strong>reacts with</strong> one species (H⁺ removes NH₃, NH₃ removes Ag⁺, I⁻ removes Ag⁺...), and the system
            shifts to replace what was removed.
          </p>
          <Table
            headers={['Stress', 'Shift', 'Does K change?']}
            rows={[
              ['Add a reactant (or remove a product)', '→ right (toward products)', 'No'],
              ['Add a product (or remove a reactant)', '← left (toward reactants)', 'No'],
              ['Increase T, endothermic forward reaction', '→ right', 'Yes — K increases'],
              ['Increase T, exothermic forward reaction', '← left', 'Yes — K decreases'],
              ['Add a common ion', 'Away from that ion', 'No']
            ]}
          />
          <Callout kind="tip" title="Complex ions and ligands">
            A <strong>complex ion</strong> (coordination compound) is a metal ion bonded to molecules or anions called <strong>ligands</strong>
            (H₂O, NH₃, Cl⁻). The metal and its ligands are written inside brackets with the overall charge outside, e.g. [Cu(NH₃)₄]²⁺. The
            ligand bonds are coordinate covalent bonds (the ligand donates a lone pair). Swapping ligands changes the colour.
          </Callout>
        </>
      )
    },
    {
      id: 'metal-ammonia',
      title: 'Metal–ammonia complex ions (Cu²⁺ or Ni²⁺)',
      subtitle: 'Add NH₃ → shift right; add HCl → NH₃ removed → shift left',
      images: [
        {
          src: 'ch06_lechatelier/06a_metal_ammonia_p45.png',
          alt: 'Copper and nickel aqua and ammine complex equilibria and the effect of added acid — lab manual p. 45',
          caption: 'Manual p. 45 — equations [1]–[4].'
        }
      ],
      content: (
        <>
          <Swatches items={[
            { color: '#7dd3fc', label: '[Cu(H₂O)₄]²⁺', name: 'sky / light blue' },
            { color: '#1e3a8a', label: '[Cu(NH₃)₄]²⁺', name: 'deep royal blue' },
            { color: '#4ade80', label: '[Ni(H₂O)₆]²⁺', name: 'green' },
            { color: '#818cf8', label: '[Ni(NH₃)₆]²⁺', name: 'blue-violet / lavender' }
          ]} />
          <Eq label="[1]">[Cu(H₂O)₄]²⁺(aq) + 4 NH₃(aq) ⇌ [Cu(NH₃)₄]²⁺(aq) + 4 H₂O(l)</Eq>
          <Eq label="[2]">[Ni(H₂O)₆]²⁺(aq) + 6 NH₃(aq) ⇌ [Ni(NH₃)₆]²⁺(aq) + 6 H₂O(l)</Eq>
          <Eq label="[3]">NH₃(aq) + H⁺(aq) → NH₄⁺(aq)</Eq>
          <p>
            The metal–ammonia bond is stronger than the metal–water bond, so adding concentrated NH₃ shifts equations 1 and 2 to the right and
            the colour deepens. Because NH₃ is also a base, the first few drops often make a pale precipitate of Cu(OH)₂ or Ni(OH)₂; keep adding
            until the solution is <strong>clear</strong> (transparent, no solid) — it is still strongly coloured, not colourless. Then add 1 M HCl:
            H⁺ reacts with NH₃ to form NH₄⁺ (eq. 3), removing a reactant, so the equilibrium shifts <strong>left</strong> and the original aqua-ion
            colour returns.
          </p>
          <ObsTable
            rows={[
              ['1 mL 0.1 M CuSO₄ (or NiCl₂)', 'Light/sky blue (Ni: green)', 'Aqua complex [Cu(H₂O)₄]²⁺ / [Ni(H₂O)₆]²⁺'],
              ['+ drops conc. NH₃', 'Deep royal blue (Ni: blue-violet), clear', 'NH₃ added (reactant) → shift right, ammine complex forms'],
              ['+ drops 1 M HCl', 'Back to light blue (Ni: green)', 'H⁺ + NH₃ → NH₄⁺ removes NH₃ → shift left']
            ]}
          />
          <Callout kind="danger" title="Safety">
            Concentrated NH₃ — do not inhale; waft only, work in a ventilated area. Conc. acids and bases are corrosive.
          </Callout>
        </>
      )
    },
    {
      id: 'silver',
      title: 'Multiple equilibria with the silver ion',
      subtitle: 'Ag₂CO₃ → AgCl → [Ag(NH₃)₂]⁺ → AgCl → AgI → Ag₂S',
      images: [
        {
          src: 'ch06_lechatelier/06b_silver_equilibria_p46.png',
          alt: 'Silver chloride, diamminesilver, silver iodide and silver sulfide equilibria, equations 8–12 — lab manual p. 46',
          caption: 'Manual p. 46 — equations [7]–[12].'
        }
      ],
      content: (
        <>
          <Figure caption="One test tube, six stages — each reagent removes Ag⁺ or an anion from the previous equilibrium.">
            <SilverLadder />
          </Figure>
          <p>
            Silver forms many slightly soluble salts. Each salt is in equilibrium with its ions, e.g. Ag₂CO₃(s) ⇌ 2Ag⁺ + CO₃²⁻. Whenever you
            add a reagent that removes Ag⁺ (by forming a complex or a <em>less soluble</em> precipitate) or removes the anion (by acid–base
            reaction), the solid dissolves to replace it. The order works because solubilities drop sharply: Ag₂CO₃ (Ksp ≈ 8 × 10⁻¹²) &gt; AgCl
            (1.8 × 10⁻¹⁰, molar solubility ≈ 10⁻⁵ M) &gt; AgI (8.5 × 10⁻¹⁷) &gt; Ag₂S (≈ 10⁻⁵⁰).
          </p>
          <ObsTable
            rows={[
              ['½ mL 0.01 M AgNO₃ + ½ mL 0.1 M Na₂CO₃', 'Pale yellow-white precipitate', '2Ag⁺(aq) + CO₃²⁻(aq) → Ag₂CO₃(s)'],
              ['+ 6 M HNO₃ dropwise', 'Precipitate dissolves; bubbles (CO₂)', 'Ag₂CO₃(s) + 2H⁺ → 2Ag⁺ + H₂O + CO₂(g). H⁺ removes CO₃²⁻ (→ H₂CO₃ → H₂O + CO₂), so the solid dissolves (shift right)'],
              ['+ ~5 drops 0.1 M HCl', 'White curdy precipitate', 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)'],
              ['+ conc. NH₃ dropwise', 'Precipitate dissolves → clear, colourless', 'AgCl(s) + 2NH₃ → [Ag(NH₃)₂]⁺ + Cl⁻. NH₃ ties up Ag⁺, so AgCl ⇌ Ag⁺ + Cl⁻ shifts right'],
              ['Re-acidify with 6 M HNO₃', 'White precipitate returns', '[Ag(NH₃)₂]⁺ + Cl⁻ + 2H⁺ → AgCl(s) + 2NH₄⁺. H⁺ removes NH₃, freeing Ag⁺'],
              ['Excess NH₃ ("try it")', 'Precipitate dissolves again', 'NH₃ neutralizes the acid, then re-forms [Ag(NH₃)₂]⁺; AgCl dissolves'],
              ['+ 0.1 M KI', 'Pale yellow precipitate', '[Ag(NH₃)₂]⁺ + I⁻ → AgI(s) + 2NH₃. AgI is so insoluble that I⁻ pulls Ag⁺ out of the complex'],
              ['+ 0.1 M Na₂S', 'Black precipitate', '2AgI(s) + S²⁻ → Ag₂S(s) + 2I⁻. Ag₂S is even less soluble than AgI']
            ]}
          />
          <Callout kind="warn" title="Manual typo (p. 46)">
            The manual says the solution after HNO₃ contains "Ag⁺ and NO₂⁻". It should be <strong>NO₃⁻</strong> (nitrate from HNO₃). Nitrite
            (NO₂⁻) is never formed here.
          </Callout>
          <ExamTip>
            The report asks for an observation AND a net ionic equation for each silver step, plus "what does the HNO₃ do?" (H⁺ converts
            NH₃ to NH₄⁺, destroying the complex so Ag⁺ recombines with Cl⁻) and "what does excess NH₃ do?" (redissolves AgCl as [Ag(NH₃)₂]⁺).
            Memorize the colours: Ag₂CO₃ pale yellow-white, AgCl white, AgI pale yellow, Ag₂S black.
          </ExamTip>
          <p className="text-sm">
            <strong>Waste:</strong> all silver solutions and the first two tap-water rinses go in the <strong>“waste silver salts”</strong> container;
            the final distilled-water rinses may go down the sink.
          </p>
        </>
      )
    },
    {
      id: 'buffer',
      title: 'A buffer system (acetic acid / acetate)',
      subtitle: 'Weak acid + its conjugate base resists pH change',
      images: [
        {
          src: 'ch06_lechatelier/06c_buffer_common_ion_p47.png',
          alt: 'Buffer equilibria for acetic acid/acetate and the common-ion effect with cobalt chloride — lab manual p. 47',
          caption: 'Manual p. 47 — buffer equations [13]–[15] and the common-ion equilibrium [16].'
        }
      ],
      content: (
        <>
          <Eq label="[13]">CH₃COOH(aq) + H₂O(l) ⇌ H₃O⁺(aq) + CH₃COO⁻(aq)</Eq>
          <p>
            A buffer contains a weak acid <em>and</em> its conjugate base (or a weak base and its conjugate acid) in comparable amounts. Added
            OH⁻ reacts with H₃O⁺ (or directly with CH₃COOH), so the equilibrium shifts right and replaces it: CH₃COOH decreases and CH₃COO⁻
            increases by the moles of OH⁻ added. Added H₃O⁺ combines with CH₃COO⁻ to make CH₃COOH (shift left). Because the <em>ratio</em> of
            base to acid barely changes, the pH barely changes. Pure water has no such reservoir, so its pH swings by several units.
          </p>
          <Table
            headers={['Tube', 'Contents', 'Then add', 'Typical observation']}
            rows={[
              ['A1, A2', '10 drops 0.1 M CH₃COOH + 3 drops universal indicator', '—', 'Red/orange, pH ≈ 3 (0.1 M HOAc: pH 2.9)'],
              ['A1, A2', '+ 10 drops 0.1 M NaCH₃CO₂ (now a buffer)', '—', 'Orange-yellow, pH ≈ 4.7 — acetate (common ion) shifts eq. 13 left'],
              ['B1, B2', '20 drops distilled water + 3 drops indicator', '—', 'Green to yellow-green, pH ≈ 6–7 (dissolved CO₂ makes it slightly acidic)'],
              ['A1 (buffer)', '', '1–2 drops 0.10 M HCl', 'Little or no colour change, ΔpH ≈ 0.1'],
              ['B1 (water)', '', '1–2 drops 0.10 M HCl', 'Turns red, pH ≈ 2–3, ΔpH ≈ 4'],
              ['A2 (buffer)', '', '1–2 drops 0.10 M NaOH', 'Little or no colour change, ΔpH ≈ 0.1'],
              ['B2 (water)', '', '1–2 drops 0.10 M NaOH', 'Turns blue/violet, pH ≈ 11, ΔpH ≈ 4']
            ]}
          />
          <Figure caption="Why a buffer is useful — compare |ΔpH|.">
            <BufferBars />
          </Figure>
          <Worked
            title="Worked example — buffer vs water with 1 drop of 0.10 M HCl (1 drop ≈ 0.050 mL)"
            steps={[
              'Buffer: 10 drops × 0.050 mL × 0.10 M = 5.0 × 10⁻⁵ mol CH₃COOH and 5.0 × 10⁻⁵ mol CH₃COO⁻ → pH = pKa = 4.74',
              'Added H⁺ = 0.050 mL × 0.10 M = 5.0 × 10⁻⁶ mol; it converts acetate to acetic acid: CH₃COO⁻ 4.5 × 10⁻⁵, CH₃COOH 5.5 × 10⁻⁵ mol',
              'pH = 4.74 + log(4.5/5.5) = 4.74 − 0.09 = 4.65 → ΔpH ≈ 0.09',
              'Water: 5.0 × 10⁻⁶ mol H⁺ in 1.05 mL → [H⁺] = 4.8 × 10⁻³ M → pH = 2.32 → ΔpH ≈ 4.7 (from 7)'
            ]}
            answer="Buffer ΔpH ≈ 0.1 vs water ΔpH ≈ 4–5"
          />
          <Callout kind="warn" title="Manual inconsistency">
            The buffer procedure first calls the containers "test tubes A1 and A2", then step 3 says "wells A2 and B2". They are the same four
            test tubes (A = buffer, B = water).
          </Callout>
        </>
      )
    },
    {
      id: 'cobalt',
      title: 'Common-ion effect & temperature: the cobalt(II) chloride equilibrium',
      subtitle: 'Pink [Co(H₂O)₆]²⁺ ⇌ blue [CoCl₄]²⁻',
      images: [
        {
          src: 'ch06_lechatelier/06c_buffer_common_ion_p47.png',
          alt: 'Common-ion effect equation 16 for the cobalt aqua/chloro complexes — lab manual p. 47',
          caption: 'Manual p. 47 — equation [16] (bottom of the page).'
        }
      ],
      content: (
        <>
          <Swatches items={[
            { color: '#f9a8d4', label: '[Co(H₂O)₆]²⁺', name: 'pink' },
            { color: '#a855f7', label: 'mixture', name: 'violet/purple' },
            { color: '#2563eb', label: '[CoCl₄]²⁻', name: 'blue' }
          ]} />
          <Eq label="[16]">[Co(H₂O)₆]²⁺(aq, pink) + 4 Cl⁻(aq) ⇌ [CoCl₄]²⁻(aq, blue) + 6 H₂O(l)</Eq>
          <p>
            The <strong>common-ion effect</strong> is the shift caused by adding an ion that is already part of the equilibrium. CoCl₂ solution
            already contains Cl⁻; adding concentrated HCl adds a lot more Cl⁻ (the common ion), so the equilibrium shifts <strong>right</strong> and
            pink turns violet then blue. Adding water does the reverse: water is a product, and diluting lowers [Cl⁻], so the equilibrium shifts
            <strong> left</strong> and the pink colour returns.
          </p>
          <p>
            Temperature: the manual notes that [CoCl₄]²⁻ is more stable at higher temperature. When the CoCl₂ tube goes into the boiling-water
            bath it turns from pink toward violet/blue, so heat favours the forward reaction — the forward reaction is <strong>endothermic</strong>
            (heat is effectively a reactant). Cooling (ice bath) shifts it back to pink. Unlike a concentration change, a temperature change
            changes the value of K itself.
          </p>
          <ObsTable
            rows={[
              ['~5 drops 1 M CoCl₂', 'Pink (pink-red)', 'Mostly [Co(H₂O)₆]²⁺'],
              ['+ conc. HCl dropwise', 'Violet → blue', 'Common ion Cl⁻ added → shift right: [Co(H₂O)₆]²⁺ + 4Cl⁻ → [CoCl₄]²⁻ + 6H₂O'],
              ['+ water, stir', 'Back to pink', 'Dilution/excess H₂O (product) → shift left'],
              ['1 mL 1 M CoCl₂ in boiling bath', 'Pink → violet/blue (hot)', 'Forward reaction endothermic; heat added → shift right; K increases'],
              ['Cool again', 'Returns to pink', 'Heat removed → shift left']
            ]}
          />
          <Callout kind="warn" title="Manual typo (pp. 47 and 59)">
            The manual writes the blue complex as "[COCl₄]²⁻". It is cobalt, <strong>[CoCl₄]²⁻</strong> (tetrachlorocobaltate(II)) — "CO" would be
            carbon monoxide. (The manual also spells the principle "LeChatlier"; the name is Le Chatelier / Le Châtelier.)
          </Callout>
        </>
      )
    },
    {
      id: 'report',
      title: 'Report sheet checklist, errors & big picture',
      images: [],
      content: (
        <>
          <p>
            The note for the report says: if asked to "account" or "explain", say <strong>why</strong> you saw the result and include the
            reaction. A complete answer has three parts: (1) the observation (colour, precipitate, gas), (2) the net ionic equation, (3) the
            direction of shift and what was added or removed.
          </p>
          <Table
            headers={['Report item', 'Short answer']}
            rows={[
              ['Objective', 'Observe and explain shifts in equilibria under concentration and temperature stresses using Le Chatelier’s principle.'],
              ['Metal–ammonia colours 1→2→3', 'Cu: light blue → deep blue → light blue (Ni: green → blue-violet → green)'],
              ['Brønsted equation for CH₃COOH', 'CH₃COOH + H₂O ⇌ H₃O⁺ + CH₃COO⁻'],
              ['Effect of NaCH₃CO₂', 'Common ion → shift left; [H₃O⁺] falls; pH rises (~2.9 → ~4.7)'],
              ['A tubes vs B tubes', 'Buffered A1/A2 change by ≈ 0.1 pH unit; unbuffered B1/B2 change by ≈ 4 units'],
              ['CoCl₂ + conc HCl', 'Pink → blue; Cl⁻ is a common ion → shift right'],
              ['Heat on CoCl₂', 'Shifts right (blue/violet) — forward reaction endothermic']
            ]}
          />
          <Table
            headers={['Source of error / difficulty', 'Consequence']}
            rows={[
              ['Adding reagents too quickly (no dropwise addition)', 'Miss intermediate changes (e.g., transient Cu(OH)₂ precipitate)'],
              ['Contaminated droppers / test tubes', 'Unexpected precipitates or colours'],
              ['Subjective colour judgement of universal indicator', 'Approximate pH only (± 1 unit)'],
              ['Not enough HNO₃ to re-acidify', 'AgCl does not reappear']
            ]}
          />
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Concentration stresses shift the position of equilibrium but never change K; temperature changes K.</li>
            <li>"Removing" a species is done by reacting it away: H⁺ removes NH₃ and CO₃²⁻; NH₃ removes Ag⁺; I⁻ and S²⁻ remove Ag⁺.</li>
            <li>Other waste: cobalt and copper/nickel solutions → "Waste Salt Solutions"; silver → "waste silver salts".</li>
          </ul>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Dynamic equilibrium', def: 'Forward rate = reverse rate; concentrations constant.', tag: 'core', tagColor: 'sky' },
      { term: 'Le Chatelier’s principle', def: 'A system at equilibrium shifts to minimize an applied stress.', tag: 'core', tagColor: 'sky' },
      { term: 'Stress', def: 'A change in concentration, temperature (or pressure/volume for gases).' },
      { term: 'Complex ion', def: 'Metal ion bonded to ligands, written in brackets with charge outside, e.g. [Cu(NH₃)₄]²⁺.' },
      { term: 'Ligand', def: 'Molecule or anion donating a lone pair to a metal (H₂O, NH₃, Cl⁻).' },
      { term: 'Common-ion effect', def: 'Shift caused by adding an ion already present in the equilibrium (Cl⁻ to CoCl₂; acetate to acetic acid).' },
      { term: 'Buffer', def: 'Weak acid + conjugate base (or weak base + conjugate acid); resists pH change.' },
      { term: 'Diamminesilver(I)', def: '[Ag(NH₃)₂]⁺ — soluble, colourless; dissolves AgCl.' },
      { term: 'Tetrachlorocobaltate(II)', def: '[CoCl₄]²⁻ — blue; favoured by excess Cl⁻ and high temperature.' },
      { term: 'Universal indicator', def: 'Mixed indicator: red (acid) → orange → yellow → green (≈7) → blue → violet (basic).' },
      { term: 'Exothermic / endothermic shift', def: 'Treat heat as a product (exo) or reactant (endo); adding heat shifts away from / toward it.' }
    ],
    laws: [
      { name: 'Cu–NH₃', desc: '[Cu(H₂O)₄]²⁺ (light blue) + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺ (deep blue) + 4H₂O' },
      { name: 'Ni–NH₃', desc: '[Ni(H₂O)₆]²⁺ (green) + 6NH₃ ⇌ [Ni(NH₃)₆]²⁺ (blue-violet) + 6H₂O' },
      { name: 'Acid removes NH₃', desc: 'NH₃ + H⁺ → NH₄⁺' },
      { name: 'Silver sequence', desc: 'Ag₂CO₃ (pale yellow) → Ag⁺ + CO₂ → AgCl (white) → [Ag(NH₃)₂]⁺ (clear) → AgI (pale yellow) → Ag₂S (black)' },
      { name: 'Cobalt', desc: '[Co(H₂O)₆]²⁺ (pink) + 4Cl⁻ ⇌ [CoCl₄]²⁻ (blue) + 6H₂O; endothermic forward' },
      { name: 'NO₂/N₂O₄', desc: '2NO₂ (brown) ⇌ N₂O₄ (colourless) + 58 kJ; cooling → right' }
    ],
    methods: [
      { name: 'Explain any observation', expand: 'See · Equation · Shift', desc: 'State what you saw, write the net ionic equation, then say which species was added/removed and which way the equilibrium shifted.' },
      { name: 'Heat as a reagent', expand: 'exo: heat on product side', desc: 'Write heat into the equation; adding heat shifts away from the side with heat.' },
      { name: 'Precipitate competition', expand: 'less soluble wins', desc: 'An anion that forms a LESS soluble Ag salt (or a ligand forming a stable complex) pulls Ag⁺ out of the previous solid.' }
    ],
    diagrams: [
      { title: 'Silver precipitate ladder', visual: <SilverLadder maxWidth={520} />, caption: 'Order of additions and colours.' },
      { title: 'Buffered vs unbuffered', visual: <BufferBars maxWidth={380} />, caption: 'Buffers change ≈ 0.1 pH unit; water changes several.' }
    ]
  },
  questions: [
    {
      q: 'For 2NO₂(g) ⇌ N₂O₄(g) + 58 kJ, what happens when the equilibrium mixture is heated?',
      type: 'mcq',
      choices: [
        'It shifts right and becomes more colourless',
        'It shifts left and becomes browner',
        'Nothing; temperature does not affect equilibrium',
        'It shifts right and K increases'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Heat is a product (exothermic forward reaction). Adding heat shifts the equilibrium left, toward brown NO₂, and K decreases.'
    },
    {
      q: 'Concentrated NH₃ is added dropwise to light-blue CuSO₄ solution until it is clear. What colour results and why?',
      type: 'mcq',
      choices: [
        'Colourless, because Cu²⁺ is removed as a precipitate',
        'Green, because Cu²⁺ is oxidized',
        'Deep royal blue, because NH₃ replaces water ligands forming [Cu(NH₃)₄]²⁺',
        'Pink, because the pH rises'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'The metal–ammonia bond is stronger than the metal–water bond; adding NH₃ (a reactant) shifts [Cu(H₂O)₄]²⁺ + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺ + 4H₂O to the right. "Clear" means transparent, not colourless.'
    },
    {
      q: 'After forming [Cu(NH₃)₄]²⁺, 1 M HCl is added and the light-blue colour returns. Which statement explains this?',
      type: 'mcq',
      choices: [
        'H⁺ reacts with NH₃ to form NH₄⁺, removing a reactant, so the equilibrium shifts left',
        'Cl⁻ forms a blue complex with copper',
        'HCl oxidizes Cu²⁺ back to Cu⁺',
        'H⁺ adds a product, shifting the equilibrium right'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'NH₃ + H⁺ → NH₄⁺ lowers [NH₃]. To replace the removed NH₃, the complex dissociates (shift left) and [Cu(H₂O)₄]²⁺ (light blue) re-forms.'
    },
    {
      q: 'Silver carbonate precipitate dissolves with bubbling when 6 M HNO₃ is added. The best explanation is:',
      type: 'mcq',
      choices: [
        'NO₃⁻ forms a soluble complex with Ag⁺',
        'H⁺ oxidizes Ag to Ag⁺',
        'HNO₃ increases [CO₃²⁻], shifting the equilibrium right',
        'H⁺ removes CO₃²⁻ as H₂CO₃ (→ H₂O + CO₂), so Ag₂CO₃(s) ⇌ 2Ag⁺ + CO₃²⁻ shifts right'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'Ag₂CO₃(s) + 2H⁺ → 2Ag⁺ + H₂O + CO₂(g). Removing carbonate drives dissolution; the gas is CO₂ from decomposing carbonic acid.'
    },
    {
      q: 'Why does the white AgCl precipitate dissolve when concentrated NH₃ is added?',
      type: 'mcq',
      choices: [
        'NH₃ is an acid that neutralizes Cl⁻',
        'NH₃ forms the soluble complex [Ag(NH₃)₂]⁺, removing Ag⁺ and shifting AgCl(s) ⇌ Ag⁺ + Cl⁻ to the right',
        'NH₃ raises the temperature, increasing solubility',
        'NH₃ adds a common ion'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'AgCl(s) + 2NH₃ → [Ag(NH₃)₂]⁺ + Cl⁻. Ammonia "ties up" Ag⁺; the solid dissolves to replace it.'
    },
    {
      q: 'KI is added to a solution of [Ag(NH₃)₂]⁺ and a pale-yellow solid forms. Then Na₂S is added and the solid turns black. What does this show?',
      type: 'mcq',
      choices: [
        'Solubility order: Ag₂S < AgI < AgCl — each new precipitate is less soluble and pulls Ag⁺ from the previous species',
        'AgI is more soluble than AgCl',
        'Sulfide oxidizes iodide to iodine',
        'NH₃ is a stronger ligand than I⁻'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'AgI (Ksp ≈ 8.5 × 10⁻¹⁷) is far less soluble than AgCl, so I⁻ can remove Ag⁺ even from the ammine complex. Ag₂S (Ksp ≈ 10⁻⁵⁰) is less soluble still: 2AgI(s) + S²⁻ → Ag₂S(s, black) + 2I⁻.'
    },
    {
      q: 'Concentrated HCl is added to pink CoCl₂ solution and it turns blue. This is an example of:',
      type: 'mcq',
      choices: [
        'A temperature effect',
        'A buffer',
        'Precipitation',
        'The common-ion effect — adding Cl⁻ shifts [Co(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CoCl₄]²⁻ + 6H₂O to the right'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Cl⁻ is already present from CoCl₂; adding more of this common ion pushes the equilibrium toward blue [CoCl₄]²⁻.'
    },
    {
      q: 'A tube of pink CoCl₂ solution turns violet-blue in a boiling-water bath and pink again when cooled. What can you conclude?',
      type: 'mcq',
      choices: [
        'The forward reaction (toward [CoCl₄]²⁻) is exothermic',
        'The forward reaction (toward [CoCl₄]²⁻) is endothermic, and K increases with temperature',
        'Heating removes Cl⁻ from solution',
        'Temperature changes the equilibrium position but not K'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Heat favours the blue side, so heat behaves like a reactant: the forward reaction is endothermic. Temperature changes are the one stress that changes K.'
    },
    {
      q: 'Which combination makes a buffer?',
      type: 'mcq',
      choices: [
        'HCl and NaCl',
        'NaOH and NaCl',
        'CH₃COOH and NaCH₃CO₂',
        'HCl and NaOH'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'A buffer is a weak acid with its conjugate base (or a weak base with its conjugate acid). Acetic acid/acetate is the system used in this lab.'
    },
    {
      q: 'When 1–2 drops of 0.10 M NaOH are added to the acetic acid/acetate buffer (A2), the pH barely changes because:',
      type: 'mcq',
      choices: [
        'NaOH does not dissociate in water',
        'OH⁻ is consumed by CH₃COOH (via H₃O⁺), converting it to CH₃COO⁻; the base/acid ratio changes only slightly',
        'Acetate ions neutralize OH⁻',
        'The universal indicator absorbs the OH⁻'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'OH⁻ removes H₃O⁺, so CH₃COOH + H₂O ⇌ H₃O⁺ + CH₃COO⁻ shifts right: CH₃COOH decreases and CH₃COO⁻ increases by the moles of OH⁻ added. With large reservoirs of both, log(base/acid) barely changes.'
    },
    {
      q: 'Changing the concentration of a species in an equilibrium mixture changes the value of the equilibrium constant K.',
      type: 'tf',
      correct: 1,
      difficulty: 'E',
      explanation: 'False. Concentration (and common-ion) stresses change the position of equilibrium, but K stays the same. Only temperature changes K.'
    },
    {
      q: 'Calculate the pH of 0.10 M acetic acid (Ka = 1.8 × 10⁻⁵) — the solution in tubes A1/A2 before acetate is added.',
      type: 'math',
      correct: 2.87,
      unit: 'pH units',
      tolerance: 0.02,
      difficulty: 'M',
      hint: 'Weak acid: [H₃O⁺] ≈ √(Ka × C).',
      explanation: 'CH₃COOH ⇌ H⁺ + CH₃COO⁻, x² / (0.10 − x) = 1.8 × 10⁻⁵\nx ≈ √(1.8 × 10⁻⁵ × 0.10) = √(1.8 × 10⁻⁶) = 1.34 × 10⁻³ M\npH = −log(1.34 × 10⁻³) = 2.87 (red-orange with universal indicator)'
    },
    {
      q: 'A buffer contains 5.0 × 10⁻⁵ mol CH₃COOH and 5.0 × 10⁻⁵ mol CH₃COO⁻ (pKa = 4.74). One drop of 0.10 M HCl (5.0 × 10⁻⁶ mol H⁺) is added. What is the new pH?',
      type: 'math',
      correct: 4.65,
      unit: 'pH units',
      tolerance: 0.01,
      difficulty: 'H',
      hint: 'H⁺ converts acetate into acetic acid, mole for mole. Then use pH = pKa + log(base/acid).',
      explanation: 'H⁺ + CH₃COO⁻ → CH₃COOH\nCH₃COO⁻: 5.0 × 10⁻⁵ − 0.5 × 10⁻⁵ = 4.5 × 10⁻⁵ mol\nCH₃COOH: 5.0 × 10⁻⁵ + 0.5 × 10⁻⁵ = 5.5 × 10⁻⁵ mol\npH = 4.74 + log(4.5/5.5) = 4.74 − 0.087 = 4.65\nΔpH ≈ 0.09 — the buffer resists the change.'
    },
    {
      q: 'One drop (0.050 mL) of 0.10 M HCl is added to 20 drops (1.00 mL) of distilled water (tube B1). Assuming the water starts at pH 7, what is the new pH?',
      type: 'math',
      correct: 2.32,
      unit: 'pH units',
      tolerance: 0.02,
      difficulty: 'M',
      hint: 'mol H⁺ = M × L; divide by the total volume 1.05 mL.',
      explanation: 'mol H⁺ = 0.10 M × 0.050 × 10⁻³ L = 5.0 × 10⁻⁶ mol\nTotal volume = 1.05 mL = 1.05 × 10⁻³ L\n[H⁺] = 5.0 × 10⁻⁶ / 1.05 × 10⁻³ = 4.76 × 10⁻³ M\npH = −log(4.76 × 10⁻³) = 2.32\nΔpH ≈ 4.7 — compare with ≈ 0.09 for the buffer.'
    },
    {
      q: 'For the silver sequence, write the observation and the net ionic equation for (a) adding HCl to the Ag⁺ solution, (b) adding concentrated NH₃, and (c) re-acidifying with HNO₃. Explain what the HNO₃ does.',
      type: 'short',
      answer:
        '(a) A white curdy precipitate forms: Ag⁺(aq) + Cl⁻(aq) → AgCl(s). (b) The precipitate dissolves to give a clear, colourless solution: AgCl(s) + 2NH₃(aq) → [Ag(NH₃)₂]⁺(aq) + Cl⁻(aq); NH₃ removes Ag⁺ as a complex, so the AgCl equilibrium shifts right. (c) The white precipitate reappears: [Ag(NH₃)₂]⁺ + Cl⁻ + 2H⁺ → AgCl(s) + 2NH₄⁺. HNO₃ supplies H⁺, which converts NH₃ to NH₄⁺. This destroys the complex, frees Ag⁺, and lets it recombine with Cl⁻.',
      keyPoints: [
        'White precipitate AgCl with correct net ionic equation',
        'NH₃ dissolves AgCl by forming [Ag(NH₃)₂]⁺ (shift right)',
        'Acid re-forms AgCl; H⁺ + NH₃ → NH₄⁺ removes the ligand',
        'Uses Le Chatelier language (species removed → shift)'
      ],
      difficulty: 'M'
    },
    {
      q: 'Describe and explain the colour changes of the cobalt(II) chloride system when (a) concentrated HCl is added, (b) water is then added, and (c) the solution is heated. Include the equation.',
      type: 'short',
      answer:
        'Equation: [Co(H₂O)₆]²⁺ (pink) + 4Cl⁻ ⇌ [CoCl₄]²⁻ (blue) + 6H₂O. (a) Conc. HCl adds Cl⁻, a common ion, so the equilibrium shifts right and the solution turns from pink through violet to blue. (b) Adding water dilutes Cl⁻ and adds a product, so the equilibrium shifts left and the solution turns pink again. (c) Heating turns the solution violet/blue: [CoCl₄]²⁻ is favoured at high temperature, so the forward reaction is endothermic. Adding heat shifts it right (and increases K); cooling turns it pink again.',
      keyPoints: [
        'Correct equation with colours (pink aqua complex, blue chloro complex)',
        'HCl: common ion Cl⁻ → shift right → blue',
        'Water: dilution / product added → shift left → pink',
        'Heat → blue; forward reaction endothermic; T changes K'
      ],
      difficulty: 'M'
    },
    {
      q: 'Compare the pH changes in the buffered tubes (A1, A2) with those in the water tubes (B1, B2) when strong acid or base is added, and explain the difference using equations.',
      type: 'short',
      answer:
        'The buffered tubes changed by only about 0.1 pH unit (little or no colour change of universal indicator), whereas the water tubes changed by about 4 pH units (to red with HCl, to blue/violet with NaOH). The buffer contains both a weak acid and its conjugate base. Added H₃O⁺ is consumed by acetate: CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O. Added OH⁻ is consumed by acetic acid: CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O. So the ratio [CH₃COO⁻]/[CH₃COOH], and therefore the pH, barely changes. Water has no acid or base reservoir, so all the added H₃O⁺ or OH⁻ stays in solution.',
      keyPoints: [
        'Quantitative comparison (≈ 0.1 vs ≈ 4 pH units) or colour comparison',
        'Buffer = weak acid + conjugate base',
        'Equation for acetate neutralizing H₃O⁺',
        'Equation for acetic acid neutralizing OH⁻; ratio nearly constant'
      ],
      difficulty: 'M'
    },
    {
      q: 'ESSAY: State Le Chatelier’s principle and use THREE different systems from Experiment 6 to show how an equilibrium can be shifted (1) by removing a reactant through a side reaction, (2) by adding a common ion, and (3) by changing temperature. For each, give the equation, the observation, and the direction of the shift, and state in which case(s) the equilibrium constant changes.',
      type: 'essay',
      answer:
        'Le Chatelier’s principle: when a stress is applied to a system at dynamic equilibrium, the system shifts in the direction that minimizes the stress. (1) Removing a reactant: [Cu(H₂O)₄]²⁺ + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺ + 4H₂O. After NH₃ makes the deep-blue complex, adding HCl removes NH₃ (NH₃ + H⁺ → NH₄⁺), so the equilibrium shifts left and the light-blue colour returns. Similar examples: HNO₃ removing CO₃²⁻ from Ag₂CO₃, NH₃ removing Ag⁺ from AgCl. (2) Common ion: [Co(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CoCl₄]²⁻ + 6H₂O. Concentrated HCl adds Cl⁻, already present, so the equilibrium shifts right and pink turns blue. Likewise, acetate added to acetic acid shifts its ionization left and raises the pH. (3) Temperature: the cobalt system turns blue when heated, so the forward reaction is endothermic and heat shifts it right. For 2NO₂ ⇌ N₂O₄ + 58 kJ (exothermic), heating shifts left (browner). Concentration changes and common ions change only the position of equilibrium; K is unchanged. A temperature change actually changes K (K increases with T for an endothermic reaction).',
      keyPoints: [
        'Correct statement of Le Chatelier’s principle',
        'Example of removing a reactant via a side reaction (e.g., H⁺ + NH₃) with equation and colour',
        'Common-ion example (Cl⁻/CoCl₂ or acetate/acetic acid) with direction of shift',
        'Temperature example identifying endo/exothermic direction',
        'States that only temperature changes K'
      ],
      difficulty: 'H',
      explanation: 'Organize by stress type and always pair the observation with an equation and a shift direction.'
    }
  ]
};
