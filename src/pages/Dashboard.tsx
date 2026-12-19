import { Trophy, Flame, Bookmark, CheckCircle2, FlaskConical, RotateCcw, Clock, ChevronRight, Award, Target, BookOpen } from 'lucide-react';
import { MODULES, allChapters, chapterById } from '../data/curriculum';
import { LABS } from './Labs';
import { Reveal, Eyebrow, Bar, ProgressRing } from '../components/ui';
import type { Navigate } from '../nav';
import type { ProgressApi } from '../hooks/useProgress';

function badgesFor(s: any, done: number, labs: number, quizzes: number) {
  const modDone = (i: number) => MODULES[i].chapters.every((c) => s.completed.includes(c.id));
  return [
    { name: 'First Contact', desc: 'Complete your first chapter', Icon: BookOpen, earned: done >= 1, c: '#2563EB' },
    { name: 'Attack Analyst', desc: 'Finish Module 2 (Password Attacks)', Icon: Target, earned: modDone(1), c: '#FF5A3C' },
    { name: 'Crypto Keeper', desc: 'Finish Module 3 (Storage & Crypto)', Icon: Award, earned: modDone(2), c: '#7C3AED' },
    { name: 'MFA Guardian', desc: 'Finish Module 4 (MFA)', Icon: Trophy, earned: modDone(3), c: '#059669' },
    { name: 'Lab Explorer', desc: 'Visit all 7 security labs', Icon: FlaskConical, earned: labs >= 7, c: '#9333EA' },
    { name: 'Knowledge Seeker', desc: 'Answer 5 knowledge checks correctly', Icon: Target, earned: quizzes >= 5, c: '#0891B2' },
    { name: 'Halfway There', desc: 'Complete 15 of 30 chapters', Icon: Award, earned: done >= 15, c: '#DB2777' },
    { name: 'Authority', desc: 'Complete all 30 chapters', Icon: Trophy, earned: done >= 30, c: '#18122E' },
  ];
}

export default function Dashboard({ navigate, prog }: { navigate: Navigate; prog: ProgressApi }) {
  const s = prog.state;
  const go = (r: any) => { navigate(r); window.scrollTo({ top: 0 }); };
  const done = s.completed.length;
  const pct = Math.round((done / 30) * 100);
  const quizCorrect = Object.values(s.quiz).filter(Boolean).length;
  const quizTried = Object.keys(s.quiz).length;
  const badges = badgesFor(s, done, s.labVisits.length, quizCorrect);
  const minutesDone = s.completed.reduce((sum, id) => sum + (chapterById(id)?.minutes || 0), 0);
  const last14 = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (13 - i)); return d.toISOString().slice(0, 10); });
  const nextId = allChapters.find((c) => !s.completed.includes(c.id))?.id;

  return (
    <main className="pt-[104px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Eyebrow color="#9333EA">Your learning dashboard · stored locally</Eyebrow>
        <h1 className="h-display text-4xl sm:text-6xl mt-3">Progress, <span className="italic text-purple2">in plain sight.</span></h1>
        <p className="text-lg text-inksoft mt-4 max-w-2xl leading-relaxed">No account, no sync — this is your browser remembering your chapters, checks, labs, bookmarks and streak.</p>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4 mt-10">
          <Reveal><div className="card p-6 flex items-center gap-4 h-full">
            <div className="relative shrink-0"><ProgressRing pct={pct} size={72} stroke={7} color="#7C3AED" /><span className="absolute inset-0 grid place-items-center font-display font-bold">{pct}%</span></div>
            <div><p className="font-bold text-lg leading-tight">Overall progress</p><p className="text-sm text-inksoft mt-1">{done} of 30 chapters complete</p><p className="text-xs font-bold text-violet-600 mt-1">≈{minutesDone} min of learning logged</p></div>
          </div></Reveal>
          <Reveal delay={0.05}><div className="card p-6 h-full">
            <p className="flex items-center gap-2 font-bold"><Target className="w-5 h-5 text-emerald-500" /> Knowledge checks</p>
            <p className="font-display text-4xl font-semibold mt-2">{quizCorrect}<span className="text-lg text-inksoft"> / {quizTried} recorded</span></p>
            <p className="text-sm text-inksoft mt-1">{quizTried ? `${Math.round((quizCorrect / Math.max(1, quizTried)) * 100)}% accuracy across attempted chapters` : 'Answer a chapter question to record a score.'}</p>
          </div></Reveal>
          <Reveal delay={0.1}><div className="card p-6 h-full">
            <p className="flex items-center gap-2 font-bold"><FlaskConical className="w-5 h-5 text-violet-500" /> Labs explored</p>
            <p className="font-display text-4xl font-semibold mt-2">{s.labVisits.length}<span className="text-lg text-inksoft"> / 7</span></p>
            <div className="flex gap-1.5 mt-2.5">{LABS.map((l) => <span key={l.id} title={l.title} className={`h-2.5 flex-1 rounded-full ${s.labVisits.includes(l.id) ? '' : 'bg-line'}`} style={s.labVisits.includes(l.id) ? { background: l.c } : {}} />)}</div>
          </div></Reveal>
          <Reveal delay={0.15}><div className="card p-6 h-full">
            <p className="flex items-center gap-2 font-bold"><Flame className="w-5 h-5 text-orange-500" /> Visit streak</p>
            <p className="font-display text-4xl font-semibold mt-2">{s.streak.length}<span className="text-lg text-inksoft"> days</span></p>
            <div className="flex gap-1 mt-2.5">{last14.map((d) => <span key={d} title={d} className={`h-2.5 flex-1 rounded-full ${s.streak.includes(d) ? 'bg-gradient-to-r from-orange-400 to-rose-400' : 'bg-line'}`} />)}</div>
            <p className="text-[11px] text-inksoft font-semibold mt-1.5">Last 14 days</p>
          </div></Reveal>
        </div>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6 mt-6">
          <div className="space-y-6">
            <Reveal><section className="card p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold">Module completion</h2>
              <div className="space-y-4 mt-5">
                {MODULES.map((m) => { const d = m.chapters.filter((c) => s.completed.includes(c.id)).length; const p = Math.round((d / m.chapters.length) * 100); return (
                  <button key={m.id} onClick={() => go({ page: 'curriculum', moduleId: m.id })} className="w-full text-left group">
                    <span className="flex items-center justify-between gap-3"><span className="font-bold text-sm"><span className="inline-block w-2.5 h-2.5 rounded-full mr-2" style={{ background: m.hex }} />M{m.num} · {m.title}</span><span className="text-xs font-bold text-inksoft">{d}/{m.chapters.length} · {p}%</span></span>
                    <span className="block mt-1.5"><Bar pct={p} color={m.hex} /></span>
                  </button>); })}
              </div>
            </section></Reveal>

            <Reveal><section className="card p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold flex items-center gap-2"><Trophy className="w-5 h-5 text-amber-500" /> Achievement badges</h2>
              <div className="grid sm:grid-cols-2 gap-3 mt-5">
                {badges.map((b) => { const Icon = b.Icon; return (
                  <div key={b.name} className={`rounded-2xl border p-4 flex gap-3 items-center ${b.earned ? 'bg-amber-50 border-amber-200' : 'bg-ivory border-line opacity-60 grayscale'}`}>
                    <span className="w-11 h-11 rounded-2xl grid place-items-center shrink-0 text-white" style={{ background: b.earned ? b.c : '#9CA3AF' }}><Icon className="w-5 h-5" /></span>
                    <span><span className="block font-bold text-sm">{b.name} {b.earned ? '✓' : ''}</span><span className="block text-xs text-inksoft mt-0.5">{b.desc}</span></span>
                  </div>); })}
              </div>
            </section></Reveal>

            <Reveal><section className="card p-6 sm:p-7">
              <div className="flex items-center justify-between"><h2 className="font-display text-2xl font-semibold">Completed chapters</h2>{nextId && <button onClick={() => go({ page: 'chapter', id: nextId })} className="btn-primary !py-2.5 !px-4 text-sm">Continue → Ch {chapterById(nextId)?.num}</button>}</div>
              {s.completed.length ? <ul className="mt-4 divide-y divide-line">{s.completed.map((id) => { const c = chapterById(id); if (!c) return null; return <li key={id}><button onClick={() => go({ page: 'chapter', id })} className="w-full flex items-center gap-3 py-3 text-left hover:pl-1 transition-all"><CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" /><span className="flex-1 min-w-0"><span className="block font-bold text-sm truncate">Ch {c.num} · {c.title}</span><span className="block text-xs text-inksoft">{c.module.title} · {c.minutes} min</span></span><ChevronRight className="w-4 h-4 text-inksoft" /></button></li>; })}</ul>
              : <div className="text-center py-8"><p className="font-display text-xl">No chapters completed yet.</p><p className="text-sm text-inksoft mt-1.5">Start with Chapter 1 — nine minutes to your first badge.</p><button onClick={() => go({ page: 'chapter', id: 'identity' })} className="btn-primary mt-5 !py-3">Start Chapter 1 →</button></div>}
            </section></Reveal>
          </div>

          <div className="space-y-6">
            <Reveal><section className="card p-6">
              <h2 className="font-display text-xl font-semibold flex items-center gap-2"><Clock className="w-5 h-5 text-violet-500" /> Recently visited</h2>
              {s.recent.length ? <ul className="mt-3 space-y-1">{s.recent.map((id) => { const c = chapterById(id); return c ? <li key={id}><button onClick={() => go({ page: 'chapter', id })} className="w-full text-left rounded-xl px-3 py-2.5 hover:bg-ivory text-sm font-semibold flex justify-between gap-2"><span className="truncate">Ch {c.num} · {c.title}</span><ChevronRight className="w-4 h-4 text-inksoft shrink-0" /></button></li> : null; })}</ul>
              : <p className="text-sm text-inksoft mt-3">Chapters you open will appear here.</p>}
            </section></Reveal>

            <Reveal delay={0.05}><section className="card p-6">
              <h2 className="font-display text-xl font-semibold flex items-center gap-2"><Bookmark className="w-5 h-5 text-amber-500" /> Bookmarked topics</h2>
              {s.bookmarks.length ? <ul className="mt-3 space-y-1">{s.bookmarks.map((id) => { const c = chapterById(id); return c ? <li key={id}><button onClick={() => go({ page: 'chapter', id })} className="w-full text-left rounded-xl px-3 py-2.5 hover:bg-amber-50 text-sm font-semibold flex justify-between gap-2"><span className="truncate">Ch {c.num} · {c.title}</span></button></li> : null; })}</ul>
              : <p className="text-sm text-inksoft mt-3">Tap the bookmark on any chapter card to pin it here.</p>}
            </section></Reveal>

            <Reveal delay={0.1}><section className="card p-6">
              <h2 className="font-display text-xl font-semibold flex items-center gap-2"><FlaskConical className="w-5 h-5 text-purple-500" /> Laboratory visits</h2>
              <ul className="mt-3 space-y-1">{LABS.map((l) => { const seen = s.labVisits.includes(l.id); return <li key={l.id}><button onClick={() => go({ page: 'labs', labId: l.id })} className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2.5 hover:bg-ivory text-sm font-semibold text-left"><span className={`w-5 h-5 rounded-full grid place-items-center text-[10px] font-extrabold text-white shrink-0 ${seen ? '' : 'opacity-30'}`} style={{ background: l.c }}>{seen ? '✓' : l.n}</span><span className="flex-1">{l.title}</span></button></li>; })}</ul>
            </section></Reveal>

            <Reveal delay={0.15}><section className="card p-6 !bg-rose-50/70 !border-rose-100">
              <h2 className="font-display text-xl font-semibold text-rose-700">Reset progress</h2>
              <p className="text-sm text-inksoft mt-2 leading-relaxed">Clears completions, bookmarks, quiz scores, labs and streak stored in this browser.</p>
              <button onClick={() => { if (confirm('Reset all AUTHORITY progress on this device?')) prog.reset(); }} className="mt-4 inline-flex items-center gap-2 rounded-full border border-rose-300 bg-white px-5 py-2.5 text-sm font-bold text-rose-600 hover:bg-rose-600 hover:text-white transition"><RotateCcw className="w-4 h-4" /> Reset everything</button>
            </section></Reveal>
          </div>
        </div>
      </div>
    </main>
  );
}
