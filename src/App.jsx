import React, { useEffect, useState } from 'react';
import ChapterView from './components/ChapterView.jsx';
import ExamView from './components/ExamView.jsx';
import ReviewLaterView from './components/ReviewLaterView.jsx';
import OverviewView from './components/OverviewView.jsx';
import { chapters } from './data/chapters.js';
import { exam, examConfig } from './data/exam.js';
import { storage, resetAll, pref } from './storage';

export default function App() {
  const [active, setActive] = useState(() => pref.get('activeTab', 'home'));
  const [progress, setProgress] = useState({});
  const [noteCount, setNoteCount] = useState(0);
  const [showReset, setShowReset] = useState(false);

  useEffect(() => { pref.set('activeTab', active); window.scrollTo(0, 0); }, [active]);

  const refreshProgress = async () => {
    const p = {};
    await Promise.all(chapters.map(async (ch) => {
      const reviewed = await Promise.all(ch.blocks.map((b) =>
        storage.get(`studyguide:ch${ch.id}:block${b.id}:reviewed`)
      ));
      const qs = await Promise.all(ch.questions.map((_, i) => storage.get(`studyguide:ch${ch.id}:q${i}`)));
      p[`ch${ch.id}`] = {
        reviewed: reviewed.filter(Boolean).length,
        total: ch.blocks.length,
        answered: qs.filter((s) => s && s.submitted).length,
        correct: qs.filter((s) => s && s.correct).length,
        qTotal: ch.questions.length
      };
    }));
    const examAns = await Promise.all(exam.map((_, i) => storage.get(`studyguide:exam:q${i}`)));
    p['exam'] = { reviewed: examAns.filter((s) => s && s.submitted).length, total: exam.length };
    setProgress(p);

    const allKeys = await storage.keys();
    const commentKeys = allKeys.filter((k) => k.endsWith(':comment'));
    const count = (await Promise.all(commentKeys.map((k) => storage.get(k))))
      .filter((v) => v && String(v).trim()).length;
    setNoteCount(count);
  };

  useEffect(() => {
    refreshProgress();
    const interval = setInterval(refreshProgress, 2000);
    return () => clearInterval(interval);
  }, []);

  const currentChapter = chapters.find((c) => `ch${c.id}` === active);

  const navigate = (target, anchor) => {
    setActive(target);
    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(`block-${anchor}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 200);
    }
  };

  const navBtn = (key, activeCls, icon, title, sub) => (
    <button
      onClick={() => setActive(key)}
      className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition flex items-start gap-3 ${
        active === key ? `${activeCls} text-white shadow` : 'text-slate-300 hover:bg-slate-800'
      }`}
    >
      <span className="text-base">{icon}</span>
      <span className="flex-1">
        <div className="font-semibold">{title}</div>
        {sub && <div className={`text-[10px] mt-0.5 ${active === key ? 'text-white/80' : 'text-slate-500'}`}>{sub}</div>}
      </span>
    </button>
  );

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-72 bg-slate-900 text-slate-200 min-h-screen sticky top-0 max-h-screen overflow-y-auto scrollbar-thin">
        <div className="p-5 border-b border-slate-800">
          <div className="text-xs uppercase tracking-wider text-sky-400 font-bold">CHML 1046 · Lab Final</div>
          <div className="text-xl font-bold text-white mt-1">{examConfig?.subject || 'Course'}</div>
          <div className="text-xs text-slate-400 mt-1">Interactive review · saves your progress</div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {navBtn('home', 'bg-indigo-600', '🏠', 'Start Here', 'Exam format · formula sheet · plan')}
          <div className="my-2 border-t border-slate-800" />
          {chapters.map((ch) => {
            const p = progress[`ch${ch.id}`] || { reviewed: 0, total: ch.blocks.length, answered: 0, qTotal: ch.questions.length };
            const isActive = active === `ch${ch.id}`;
            return (
              <button
                key={ch.id}
                onClick={() => setActive(`ch${ch.id}`)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition flex items-start gap-3 ${
                  isActive ? 'bg-sky-600 text-white shadow' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span className={`text-[10px] font-bold mt-0.5 w-9 shrink-0 ${isActive ? 'text-sky-100' : 'text-slate-500'}`}>{ch.label}</span>
                <span className="flex-1">
                  <div className="font-semibold leading-tight">{ch.title}</div>
                  <div className={`text-[10px] mt-0.5 ${isActive ? 'text-sky-100' : 'text-slate-500'}`}>
                    {p.reviewed}/{p.total} reviewed · {p.answered}/{p.qTotal} Qs
                  </div>
                </span>
              </button>
            );
          })}
          <div className="my-2 border-t border-slate-800" />
          {navBtn('exam', 'bg-emerald-600', '🎯', 'Practice Lab Final', `${progress.exam?.reviewed || 0}/${exam.length} answered`)}
          {navBtn('review', 'bg-amber-500', '📝', 'Review Later', `${noteCount} note${noteCount === 1 ? '' : 's'}`)}
        </nav>
        <div className="p-3 border-t border-slate-800">
          <button
            onClick={() => setShowReset(true)}
            className="w-full px-3 py-2 text-xs font-semibold bg-red-900/40 text-red-300 rounded hover:bg-red-900/70"
          >
            Reset All Progress
          </button>
        </div>
      </aside>

      {/* Mobile top nav */}
      <div className="md:hidden fixed top-0 inset-x-0 z-20 bg-slate-900 text-white overflow-x-auto scrollbar-thin flex gap-1 px-2 py-2 border-b border-slate-800">
        <button
          onClick={() => setActive('home')}
          className={`whitespace-nowrap px-3 py-1.5 rounded text-xs font-semibold ${active === 'home' ? 'bg-indigo-600' : 'bg-slate-800'}`}
        >
          🏠 Start
        </button>
        {chapters.map((ch) => {
          const p = progress[`ch${ch.id}`] || { reviewed: 0, total: ch.blocks.length };
          const isActive = active === `ch${ch.id}`;
          return (
            <button
              key={ch.id}
              onClick={() => setActive(`ch${ch.id}`)}
              className={`whitespace-nowrap px-3 py-1.5 rounded text-xs font-semibold ${isActive ? 'bg-sky-600' : 'bg-slate-800'}`}
            >
              {ch.label} · {p.reviewed}/{p.total}
            </button>
          );
        })}
        <button
          onClick={() => setActive('exam')}
          className={`whitespace-nowrap px-3 py-1.5 rounded text-xs font-semibold ${active === 'exam' ? 'bg-emerald-600' : 'bg-slate-800'}`}
        >
          🎯 Final
        </button>
        <button
          onClick={() => setActive('review')}
          className={`whitespace-nowrap px-3 py-1.5 rounded text-xs font-semibold ${active === 'review' ? 'bg-amber-500' : 'bg-slate-800'}`}
        >
          📝 {noteCount}
        </button>
        <button
          onClick={() => setShowReset(true)}
          className="whitespace-nowrap px-3 py-1.5 rounded text-xs font-semibold bg-red-900/60 text-red-200"
        >
          Reset
        </button>
      </div>

      {/* Main */}
      <main className="flex-1 min-w-0 md:pt-0 pt-14">
        {active === 'home' ? (
          <OverviewView chapters={chapters} progress={progress} onNavigate={navigate} examCount={exam.length} />
        ) : active === 'exam' ? (
          <ExamView exam={exam} chapters={chapters} config={examConfig} />
        ) : active === 'review' ? (
          <ReviewLaterView chapters={chapters} exam={exam} onNavigate={navigate} />
        ) : currentChapter ? (
          <ChapterView key={currentChapter.id} chapter={currentChapter} />
        ) : (
          <div className="p-10 text-slate-500">Select a lab from the menu.</div>
        )}
        <footer className="max-w-5xl mx-auto px-4 py-10 text-center text-xs text-slate-400">
          Built from the CHML 1046 lab manual (EFSC, Chemical Explorations) and the Fall 2026 syllabus · progress saves in this browser
        </footer>
      </main>

      {showReset && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Reset all progress?</h3>
            <p className="text-sm text-slate-600 mb-5">
              This clears every review checkbox, confidence rating, note, practice answer, and exam answer.
              This cannot be undone.
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowReset(false)}
                className="px-4 py-2 text-sm font-semibold bg-slate-200 text-slate-700 rounded hover:bg-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={async () => { await resetAll(); setShowReset(false); window.location.reload(); }}
                className="px-4 py-2 text-sm font-semibold bg-red-600 text-white rounded hover:bg-red-700"
              >
                Reset Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
