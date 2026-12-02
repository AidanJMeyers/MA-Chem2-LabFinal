import React from 'react';
import { Card, Table, Callout, AnchorImage } from './Visual.jsx';

const AT_A_GLANCE = [
  ['Safety', 'Safety rules · graphing', '—', 'Goggles for all, acid → water, waft, waste rules', '“A vs B” → A on y'],
  ['Exp 1', 'Synthesis of a copper compound', 'Cu + 4HNO₃ → Cu²⁺ + 2NO₂ + 2H₂O; + H₂SO₄ → CuSO₄·5H₂O', 'Limiting reagent, theoretical & % yield, ΔG°', '—'],
  ['Exp 2', 'Factors affecting rates', '2HCl + Na₂S₂O₃ → S + SO₂ + 2NaCl + H₂O; 2H₂O₂ → 2H₂O + O₂ (MnO₂)', 'mol HCl/mol Mg', 'T vs t; mol HCl/mol Mg vs t'],
  ['Exp 3', 'Temperature & concentration', 'S₂O₃²⁻ + 2H₃O⁺ → S + SO₂ + 3H₂O', 'M₁V₁ = M₂V₂, orders a & b (initial rates), Eₐ = −slope·R', '1/t vs [ ]; ln(1/t) vs 1/T'],
  ['Exp 4', 'Soaps', 'Triglyceride + 3NaOH → glycerol + 3 RCOO⁻Na⁺', 'Stoichiometry/limiting reagent (excess fat)', '—'],
  ['Exp 5', 'Equilibrium constant', 'Fe³⁺ + SCN⁻ ⇌ FeNCS²⁺ (447 nm)', 'ICE / moles → Kc = [FeNCS²⁺]/([Fe³⁺][SCN⁻])', 'A vs [FeNCS²⁺]'],
  ['Exp 6', 'Le Chatelier', 'Cu–NH₃, Ag⁺ salts, acetate buffer, CoCl₄²⁻ ⇌ Co(H₂O)₆²⁺', 'Predict shifts; net ionic equations', '—'],
  ['Exp 7', 'Strengths of acids', 'HA + H₂O ⇌ A⁻ + H₃O⁺; hydrated metal ions are acids', '[H⁺] = 10⁻ᵖᴴ; [OH⁻] = Kw/[H⁺]', '—'],
  ['Exp 8', 'Weak acids/bases & buffers', 'CH₃COOH/CH₃COO⁻; NH₃/NH₄⁺', 'Degree of ionization, HH equation, buffer capacity', '—'],
  ['Exp 9', 'Titration curve', 'HP⁻ (KHP) + OH⁻ → P²⁻ + H₂O', 'M(NaOH) from KHP; pH = pKa at ½-equivalence', 'pH vs V(NaOH)'],
  ['Exp 11', 'Ksp of Cu(IO₃)₂', 'Cu(IO₃)₂(s) ⇌ Cu²⁺ + 2IO₃⁻', 'Beer’s law, dilution, Ksp = [Cu²⁺][IO₃⁻]² = 4s³', 'A vs M (580 nm)'],
  ['Exp 12', 'Galvanic cells & Nernst', 'Zn + Cu²⁺ → Zn²⁺ + Cu', 'E°cell = E°cat − E°an; E = E° − (0.0592/n)log Q', 'Ecell vs log[Cu²⁺]'],
  ['Exp 13', 'Aspirin & esters', 'Salicylic acid + acetic anhydride → aspirin + acetic acid', 'Theoretical & % yield (salicylic acid limiting)', '—']
];

const FORMULAS = [
  ['Moles / molarity', 'n = mass / M ;  n = M × V(L)', 'Exp 1, 2, 5, 9, 13'],
  ['Dilution', 'M₁V₁ = M₂V₂  (Mc·Vc = Md·Vd)', 'Exp 3, 5, 8, 11, 12'],
  ['Percent yield', '% yield = actual / theoretical × 100', 'Exp 1, 13'],
  ['Free energy', 'ΔG°rxn = ΣΔG°f(products) − ΣΔG°f(reactants);  ΔG° = −nFE°', 'Exp 1, 12'],
  ['Rate law', 'Rate = k[S₂O₃²⁻]ᵃ[H₃O⁺]ᵇ ;  rate ∝ 1/t', 'Exp 3'],
  ['Initial-rate method', '(C₁/C₂)ᵃ = rate₁/rate₂  →  a = log(rate₁/rate₂) / log(C₁/C₂)', 'Exp 3'],
  ['Arrhenius', 'ln(1/t) = ln A′ − (Eₐ/R)(1/T) ;  slope = −Eₐ/R ;  R = 8.314 J/mol·K', 'Exp 3'],
  ['Equilibrium constant', 'Kc = [C]ᶜ[D]ᵈ / [A]ᵃ[B]ᵇ ;  Kc = [FeNCS²⁺]/([Fe³⁺][SCN⁻])', 'Exp 5'],
  ['pH', 'pH = −log[H₃O⁺] ;  [H₃O⁺] = 10⁻ᵖᴴ ;  pH + pOH = 14 ;  Kw = [H⁺][OH⁻] = 1.0×10⁻¹⁴', 'Exp 7, 8, 9'],
  ['Weak acid', 'Ka = [H₃O⁺][A⁻]/[HA] ;  [H₃O⁺] ≈ √(Ka·C) ;  degree of ionization = [H₃O⁺]/[HA]₀', 'Exp 8, 9'],
  ['Conjugates', 'Ka × Kb = Kw', 'Exp 8, 9'],
  ['Henderson–Hasselbalch', 'pH = pKa + log([base]/[acid])  (use moles after any neutralization)', 'Exp 8, 9'],
  ['Half-equivalence', 'pH = pKa (½ the equivalence volume)', 'Exp 9'],
  ['Beer’s law', 'A = εℓc = kM (straight line through origin)', 'Exp 5, 11'],
  ['Solubility product', 'Ksp = [Cu²⁺][IO₃⁻]² ; with [IO₃⁻] = 2[Cu²⁺] → Ksp = 4s³', 'Exp 11'],
  ['Cell potential', 'E°cell = E°cathode − E°anode (reduction potentials)', 'Exp 12'],
  ['Nernst (25 °C)', 'Ecell = E°cell − (0.0592/n) log Q ;  Zn/Cu: Q = [Zn²⁺]/[Cu²⁺], n = 2', 'Exp 12']
];

export default function OverviewView({ chapters, progress, onNavigate, examCount }) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <div className="bg-gradient-to-r from-indigo-700 via-sky-700 to-emerald-700 text-white rounded-xl p-6 shadow-lg">
        <div className="text-xs uppercase tracking-wider font-bold text-sky-100">CHML 1046 · General Chemistry II Lab · Fall 2026</div>
        <h1 className="text-3xl font-bold mt-1">Lab Final Study Dashboard</h1>
        <p className="text-sky-50 mt-2 max-w-3xl">
          Every experiment from the lab manual, taught step by step: the chemistry, the procedure and why each step
          is done, every report-sheet calculation worked out, and practice questions in the same format as the
          quizzes and the final.
        </p>
      </div>

      <Card title="What the final looks like (from the syllabus)">
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="bg-slate-50 rounded p-3 border border-slate-200">
            <div className="text-xs uppercase font-bold text-slate-500">When</div>
            <div className="font-semibold text-slate-900 mt-1">Week 16 · Thursday, December 3</div>
            <div className="text-slate-600">During lab time, 8:00–10:50 am, PB-2 lab 354</div>
          </div>
          <div className="bg-slate-50 rounded p-3 border border-slate-200">
            <div className="text-xs uppercase font-bold text-slate-500">Scope</div>
            <div className="font-semibold text-slate-900 mt-1">Cumulative</div>
            <div className="text-slate-600">Safety + Experiments 1–9, 11, 12, 13 (Exp 10 is a reflection sheet only)</div>
          </div>
          <div className="bg-slate-50 rounded p-3 border border-slate-200">
            <div className="text-xs uppercase font-bold text-slate-500">Format</div>
            <div className="font-semibold text-slate-900 mt-1">Multiple choice + short answer + essay</div>
            <div className="text-slate-600">“Designed to assess comprehension and application of key concepts”</div>
          </div>
        </div>
        <p className="text-sm text-slate-600 mt-3">
          The weekly quizzes were “a mixture of multiple-choice and free-response questions,” and each lab report asked you
          to explain the objective, write equations, do the calculations, and explain sources of error. Every lab’s
          practice set here mixes those same formats. The <strong>Practice Lab Final</strong> ({examCount} questions)
          is split into Part I multiple choice, Part II short answer/calculations, and Part III essay.
        </p>
      </Card>

      <Callout kind="warn" title="The exam is tomorrow — a focused plan for tonight">
        <ol className="list-decimal ml-5 space-y-1 mt-1">
          <li><strong>30 min:</strong> read the Formula Sheet below and the “At a glance” table. Know which equation belongs to which lab.</li>
          <li><strong>~2 h:</strong> for each lab, read the <em>Key Review</em> tab first, then do its Practice Questions. Only open the full Study Guide blocks for the topics you miss, and rate your confidence there.</li>
          <li><strong>60–90 min:</strong> take the Practice Lab Final in one sitting (turn on the timer). Write out the essays in full sentences.</li>
          <li><strong>Last 20 min:</strong> open <em>Review Later</em> and go over every note you flagged.</li>
        </ol>
      </Callout>

      <Card title="Your progress by lab">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {chapters.map((ch) => {
            const p = progress[`ch${ch.id}`] || { reviewed: 0, total: ch.blocks.length, answered: 0, correct: 0, qTotal: ch.questions.length };
            const pct = p.total ? Math.round((p.reviewed / p.total) * 100) : 0;
            return (
              <button
                key={ch.id}
                onClick={() => onNavigate(`ch${ch.id}`)}
                className="text-left border border-slate-200 rounded-lg p-3 hover:border-sky-400 hover:bg-sky-50 transition"
              >
                <div className="text-[11px] font-bold text-sky-700 uppercase">{ch.label}</div>
                <div className="font-semibold text-slate-900 text-sm leading-tight">{ch.title}</div>
                <div className="w-full h-1.5 bg-slate-100 rounded mt-2 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-sky-500 to-emerald-500" style={{ width: `${pct}%` }} />
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  {p.reviewed}/{p.total} blocks · {p.answered}/{p.qTotal} questions · {p.correct} correct
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      <Card title="All labs at a glance">
        <Table headers={['Lab', 'Topic', 'Key reaction / system', 'Key calculation', 'Graph']} rows={AT_A_GLANCE} />
      </Card>

      <Card title="Cumulative formula sheet">
        <Table headers={['Concept', 'Equation', 'Used in']} rows={FORMULAS.map((r) => [r[0], <span className="font-mono text-[13px]">{r[1]}</span>, r[2]])} />
        <div className="grid md:grid-cols-2 gap-3 mt-4 text-sm">
          <Callout kind="info" title="Constants">
            R = 8.314 J/mol·K · Kw = 1.0 × 10⁻¹⁴ (25 °C) · F = 96,485 C/mol e⁻ · 0.0592 V (= 2.303RT/F at 25 °C) · T(K) = °C + 273.15
          </Callout>
          <Callout kind="tip" title="Molar masses you will need">
            Cu 63.55 · CuSO₄·5H₂O 249.69 · Mg 24.31 · KHP (KHC₈H₄O₄) 204.22 · salicylic acid 138.12 · aspirin 180.16 · acetic anhydride 102.09 g/mol
          </Callout>
        </div>
      </Card>

      <Card title="How to use this dashboard">
        <ul className="list-disc ml-5 text-sm space-y-1 text-slate-700">
          <li>Each lab has three tabs: <strong>Study Guide</strong> (the teaching blocks, each starting with the relevant page from your lab manual), <strong>Key Review</strong> (fast-recall vocab, equations, methods), and <strong>Practice Questions</strong>.</li>
          <li>Multiple choice, true/false, fill-in and calculation questions grade automatically. Calculation answers within a few percent count, so you won’t lose credit for rounding.</li>
          <li>For short-answer and essay questions: write your answer, click <em>Reveal model answer</em>, compare it with the key points, then mark yourself.</li>
          <li>Tick “I’ve reviewed this” and rate your confidence 1–5 on every block. Use the 📝 note box on anything you want to revisit; the notes all collect in <em>Review Later</em>.</li>
          <li>Progress saves in this browser. “Reset All Progress” clears it.</li>
        </ul>
      </Card>

      <Card title="Reference: periodic table (manual p. 96)">
        <AnchorImage src="appendix/A3_periodic_table_p96.png" alt="Periodic table from lab manual page 96" caption="Lab manual p. 96" />
      </Card>
    </div>
  );
}
