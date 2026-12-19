import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Bookmark, CheckCircle2, Circle, Clock, ShieldCheck, Globe2, Lightbulb, Brain, ChevronDown, FlaskConical, Check, X } from 'lucide-react';
import { chapterById, moduleOf, allChapters } from '../data/curriculum';
import ChapterDiagram from '../components/Diagrams';
import { Reveal } from '../components/ui';
import type { Navigate } from '../nav';
import type { ProgressApi } from '../hooks/useProgress';

const LAB_FOR: Record<string, { lab: string; label: string }> = {
  'password-fundamentals': { lab: 'strength', label: 'Explore entropy in Lab 1' },
  'brute-force': { lab: 'strength', label: 'Feel search spaces in Lab 1' },
  dictionary: { lab: 'strength', label: 'Test patterns in Lab 1' },
  hashing: { lab: 'hashing', label: 'Hash something in Lab 2' },
  'salt-pepper': { lab: 'salt', label: 'See salts diverge in Lab 3' },
  'password-hashing': { lab: 'salt', label: 'Watch salted hashes differ (Lab 3)' },
  'two-factor': { lab: 'mfa', label: 'Run the two-stage login (Lab 4)' },
  otp: { lab: 'totp', label: 'Watch real TOTP rotate (Lab 5)' },
  'authenticator-apps': { lab: 'totp', label: 'Generate live codes (Lab 5)' },
  'understanding-mfa': { lab: 'mfa', label: 'Complete a fictional MFA login (Lab 4)' },
  phishing: { lab: 'phishing', label: 'Spot the traps (Lab 7)' },
  spraying: { lab: 'attack', label: 'Watch spraying get caught (Lab 6)' },
  'brute-force-2': { lab: 'attack', label: 'Simulate defences (Lab 6)' },
  stuffing: { lab: 'phishing', label: 'Think like a defender (Lab 7)' },
  'offline-cracking': { lab: 'hashing', label: 'See why fast hashes fall (Lab 2)' },
  'mfa-attacks': { lab: 'phishing', label: 'Spot fatigue & vishing (Lab 7)' },
};

export default function Chapter({ id, navigate, prog }: { id: string; navigate: Navigate; prog: ProgressApi }) {
  const ch = chapterById(id);
  const [picked, setPicked] = useState<number | null>(null);
  const [openDeep, setOpenDeep] = useState(false);
  useEffect(() => { if (ch) prog.visitChapter(id); setPicked(null); setOpenDeep(false); window.scrollTo({ top: 0 }); }, [id]);
  if (!ch) return <main className="pt-40 max-w-3xl mx-auto px-6 text-center"><h1 className="font-display text-4xl">Chapter not found</h1><button className="btn-primary mt-6" onClick={() => navigate({ page: 'curriculum' })}>Back to curriculum</button></main>;
  const mod = moduleOf(id)!;
  const idx = allChapters.findIndex((c) => c.id === id);
  const prev = allChapters[idx - 1]; const next = allChapters[idx + 1];
  const isDone = prog.state.completed.includes(id);
  const isBm = prog.state.bookmarks.includes(id);
  const correct = picked === ch.quiz.answer;
  const answer = () => { if (picked === null) return; prog.recordQuiz(id, correct); };
  const lab = LAB_FOR[id];
  const go = (r: any) => { navigate(r); };

  return (
    <main className="pt-[96px] pb-6">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <button onClick={() => go({ page: 'curriculum', moduleId: mod.id })} className="inline-flex items-center gap-1.5 text-sm font-bold text-inksoft hover:text-ink"><ArrowLeft className="w-4 h-4" /> Module {mod.num} · {mod.title}</button>

        <motion.header initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip" style={{ background: mod.soft, color: mod.hex, borderColor: mod.hex + '33' }}>Chapter {ch.num} of 30</span>
            <span className="chip bg-white"><Clock className="w-3.5 h-3.5" /> {ch.minutes} min</span>
            <span className="chip bg-white">{ch.level}</span>
            <span className="chip bg-white" style={{ color: mod.hex }}>{mod.title}</span>
          </div>
          <h1 className="h-display text-[40px] sm:text-[56px] mt-5">{ch.title}</h1>
          <p className="font-display italic text-xl sm:text-2xl mt-3" style={{ color: mod.hex }}>{ch.subtitle}</p>
          <p className="text-lg text-inksoft leading-relaxed mt-4">{ch.summary}</p>
          <div className="flex flex-wrap gap-2.5 mt-6">
            <button onClick={() => prog.toggleComplete(id)} className={`btn-primary !py-3 ${isDone ? '!bg-emerald-600' : ''}`}>{isDone ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />} {isDone ? 'Completed — tap to undo' : 'Mark chapter complete'}</button>
            <button onClick={() => prog.toggleBookmark(id)} className={`btn-ghost !py-3 ${isBm ? '!bg-amber-400 !border-amber-400 !text-white' : ''}`}><Bookmark className="w-4 h-4" fill={isBm ? 'currentColor' : 'none'} /> {isBm ? 'Bookmarked' : 'Bookmark'}</button>
            {lab && <button onClick={() => go({ page: 'labs', labId: lab.lab })} className="btn-ghost !py-3"><FlaskConical className="w-4 h-4 text-violet-600" /> {lab.label}</button>}
          </div>
        </motion.header>

        {/* A Understand */}
        <Reveal><section className="card p-6 sm:p-8 mt-10">
          <p className="eyebrow" style={{ color: mod.hex }}>A · Understand — why this exists</p>
          <p className="text-[17px] leading-relaxed mt-3">{ch.why}</p>
        </section></Reveal>

        {/* B Visualize */}
        <Reveal><section className="mt-6">
          <p className="eyebrow text-inksoft mb-3">B · Visualize — the mechanism</p>
          <ChapterDiagram id={id} />
        </section></Reveal>

        {/* Steps */}
        <Reveal><section className="card p-6 sm:p-8 mt-6">
          <p className="eyebrow" style={{ color: mod.hex }}>How it works, step by step</p>
          <ol className="mt-5 space-y-0">
            {ch.steps.map((s, i) => (
              <li key={s.t} className="flex gap-4">
                <div className="flex flex-col items-center"><span className="w-9 h-9 rounded-full grid place-items-center text-white text-sm font-extrabold shrink-0 shadow-card" style={{ background: mod.hex }}>{i + 1}</span>{i < ch.steps.length - 1 && <span className="w-px flex-1 bg-line my-1" />}</div>
                <div className="pb-6"><h3 className="font-bold text-lg leading-snug">{s.t}</h3><p className="text-inksoft leading-relaxed mt-1">{s.d}</p></div>
              </li>
            ))}
          </ol>
        </section></Reveal>

        {/* misconception + defence + realworld */}
        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          <Reveal><div className="card p-6 h-full !border-amber-200 bg-[#FFFBEB]">
            <p className="eyebrow text-amber-600 flex items-center gap-1.5"><Lightbulb className="w-3.5 h-3.5" /> Common misconception</p>
            <p className="font-display italic text-lg mt-3 leading-snug">{ch.misconception.claim}</p>
            <p className="text-sm text-inksoft leading-relaxed mt-2.5"><strong className="text-ink">Reality:</strong> {ch.misconception.reality}</p>
          </div></Reveal>
          <Reveal delay={0.06}><div className="card p-6 h-full !border-emerald-200 bg-emerald-50/60">
            <p className="eyebrow text-emerald-600 flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5" /> F · Security perspective — the defence</p>
            <p className="text-sm leading-relaxed mt-3">{ch.defense}</p>
          </div></Reveal>
        </div>
        <Reveal><div className="card p-6 mt-4 flex gap-4">
          <span className="w-11 h-11 rounded-2xl grid place-items-center shrink-0" style={{ background: mod.soft, color: mod.hex }}><Globe2 className="w-5 h-5" /></span>
          <div><p className="eyebrow" style={{ color: mod.hex }}>E · Real-world context</p><p className="leading-relaxed mt-2 text-[15px]">{ch.realworld}</p></div>
        </div></Reveal>

        {/* D deep dive */}
        <Reveal><section className="card overflow-hidden mt-6">
          <button onClick={() => setOpenDeep(!openDeep)} className="w-full flex items-center gap-3 p-6 text-left hover:bg-ivory transition" aria-expanded={openDeep}>
            <span className="w-11 h-11 rounded-2xl bg-ink text-white grid place-items-center shrink-0"><Brain className="w-5 h-5" /></span>
            <span className="flex-1"><span className="block font-display text-xl font-semibold">D · Technical deep dive</span><span className="block text-sm text-inksoft">The underlying architecture, maths and standards behind {ch.title.toLowerCase()}.</span></span>
            <ChevronDown className={`w-5 h-5 transition-transform ${openDeep ? 'rotate-180' : ''}`} />
          </button>
          {openDeep && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-6 pb-6 -mt-1"><p className="leading-[1.85] text-[15px] text-ink/85 border-t border-line pt-5">{ch.deep}</p></motion.div>}
        </section></Reveal>

        {/* G quiz + H mastery */}
        <Reveal><section className="card p-6 sm:p-8 mt-6" style={{ borderTop: `4px solid ${mod.hex}` }}>
          <p className="eyebrow" style={{ color: mod.hex }}>G · Test your understanding</p>
          <h2 className="font-display text-2xl font-semibold mt-2">{ch.quiz.q}</h2>
          <div className="space-y-2.5 mt-5">
            {ch.quiz.options.map((o, i) => {
              const chosen = picked === i; const right = i === ch.quiz.answer;
              return (
                <button key={i} onClick={() => setPicked(i)} className={`w-full text-left rounded-2xl border px-4 py-3.5 text-sm font-semibold flex gap-3 items-start transition ${picked !== null ? (right ? 'bg-emerald-50 border-emerald-300' : chosen ? 'bg-rose-50 border-rose-300' : 'bg-white border-line opacity-70') : 'bg-white border-line hover:border-ink/30'}`}>
                  <span className={`w-6 h-6 rounded-full grid place-items-center text-[11px] font-extrabold shrink-0 ${picked !== null && right ? 'bg-emerald-500 text-white' : picked !== null && chosen ? 'bg-rose-500 text-white' : 'bg-ivory border border-line'}`}>{picked !== null && right ? <Check className="w-3.5 h-3.5" /> : picked !== null && chosen ? <X className="w-3.5 h-3.5" /> : String.fromCharCode(65 + i)}</span>
                  <span>{o}</span>
                </button>
              );
            })}
          </div>
          {picked === null ? <button className="btn-primary mt-5 opacity-40 pointer-events-none !py-3">Choose an answer to check</button> : (
            <>
              <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`mt-4 rounded-2xl border px-4 py-3.5 text-sm leading-relaxed ${correct ? 'bg-emerald-50 border-emerald-100' : 'bg-amber-50 border-amber-100'}`}>
                <strong>{correct ? 'Correct. ' : 'Not quite. '}</strong>{ch.quiz.explain}
              </motion.p>
              <div className="flex flex-wrap gap-3 mt-4">
                <button onClick={answer} className={`btn-primary !py-3 ${correct ? '!bg-emerald-600' : ''}`}>{prog.state.quiz[id] !== undefined ? 'Update recorded answer' : 'Record answer'}</button>
                {!correct && <button onClick={() => setPicked(null)} className="btn-ghost !py-3">Try again</button>}
                {correct && !isDone && <button onClick={() => prog.toggleComplete(id)} className="btn-ghost !py-3">Mark complete ✓</button>}
              </div>
            </>
          )}
          <div className="mt-6 rounded-2xl bg-ivory border border-line p-4">
            <p className="eyebrow text-inksoft">H · Mastery check — scenario</p>
            <p className="text-sm leading-relaxed mt-2">Imagine you advise a small team rolling out sign-ins next month. Using only this chapter’s mechanism, name the one design choice you would insist on — and the attack it defeats. If you can explain it in one sentence to a non-technical founder, <button className="font-bold underline" onClick={() => prog.toggleComplete(id)}>mark the chapter complete</button>.</p>
          </div>
        </section></Reveal>

        <nav className="flex items-stretch gap-3 mt-8" aria-label="Chapter navigation">
          {prev ? <button onClick={() => go({ page: 'chapter', id: prev.id })} className="card p-4 flex-1 text-left hover:shadow-lift transition"><span className="text-[11px] font-bold text-inksoft uppercase tracking-wider flex items-center gap-1"><ArrowLeft className="w-3.5 h-3.5" /> Previous · Ch {prev.num}</span><span className="block font-bold mt-1 text-sm sm:text-base">{prev.title}</span></button> : <span className="flex-1" />}
          {next ? <button onClick={() => go({ page: 'chapter', id: next.id })} className="card p-4 flex-1 text-right hover:shadow-lift transition" style={{ borderTop: `3px solid ${moduleOf(next.id)?.hex}` }}><span className="text-[11px] font-bold text-inksoft uppercase tracking-wider inline-flex items-center gap-1">Next · Ch {next.num} <ArrowRight className="w-3.5 h-3.5" /></span><span className="block font-bold mt-1 text-sm sm:text-base">{next.title}</span></button> : <button onClick={() => go({ page: 'dashboard' })} className="card p-4 flex-1 text-right hover:shadow-lift transition !bg-emerald-600 !text-white"><span className="block font-bold">Finish — view your dashboard 🏆</span></button>}
        </nav>
      </div>
    </main>
  );
}
