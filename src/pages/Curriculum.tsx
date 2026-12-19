import { useEffect, useRef, useState } from 'react';
import { Search, Bookmark, CheckCircle2, Clock, ChevronRight, GraduationCap, Swords, Vault, ShieldCheck, KeySquare } from 'lucide-react';
import { MODULES } from '../data/curriculum';
import { Reveal, Eyebrow, Bar } from '../components/ui';
import type { Navigate } from '../nav';
import type { ProgressApi } from '../hooks/useProgress';
const ICONS: Record<string, any> = { compass: GraduationCap, swords: Swords, vault: Vault, shield: ShieldCheck, key: KeySquare, hammer: ShieldCheck };

export default function Curriculum({ navigate, prog, focusModule }: { navigate: Navigate; prog: ProgressApi; focusModule?: string }) {
  const [q, setQ] = useState('');
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);
  const refs = useRef<Record<string, HTMLElement | null>>({});
  useEffect(() => {
    if (focusModule) setTimeout(() => refs.current[focusModule]?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
  }, [focusModule]);
  const go = (r: any) => { navigate(r); window.scrollTo({ top: 0 }); };
  const matches = (title: string, sub: string) => !q || (title + sub).toLowerCase().includes(q.toLowerCase());
  const totalMinutes = MODULES.flatMap((m) => m.chapters).reduce((s, c) => s + c.minutes, 0);

  return (
    <main className="pt-[104px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Eyebrow>The curriculum · {Math.round(totalMinutes / 60)}h of reading + 7 labs</Eyebrow>
        <h1 className="h-display text-4xl sm:text-6xl mt-3">From first password<br />to <span className="italic text-violet2">passkeys.</span></h1>
        <p className="text-lg text-inksoft leading-relaxed mt-4 max-w-3xl">Every chapter follows the same rhythm: <strong className="text-ink">Understand → Visualize → Explore → Deep Dive → Real-World → Security Perspective → Knowledge Check</strong>. Bookmark chapters, tick them off, and watch the dashboard fill in.</p>

        <div className="flex flex-col sm:flex-row gap-3 mt-8 sticky top-[76px] z-30 bg-ivory/90 backdrop-blur-md py-3 -mx-1 px-1">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-inksoft" />
            <input value={q} onChange={(e) => setQ(e.target.value)} className="input !pl-11 !rounded-full shadow-card" placeholder="Search chapters — try “spraying”, “Argon2id”, “TOTP”…" aria-label="Search chapters" />
          </div>
          <button onClick={() => setOnlyBookmarks(!onlyBookmarks)} className={`btn-ghost !rounded-full shrink-0 ${onlyBookmarks ? '!bg-ink !text-white !border-ink' : ''}`}><Bookmark className="w-4 h-4" /> Bookmarks ({prog.state.bookmarks.length})</button>
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar items-center">
            {MODULES.map((m) => <button key={m.id} onClick={() => refs.current[m.id]?.scrollIntoView({ behavior: 'smooth' })} className="chip bg-white whitespace-nowrap hover:border-ink/30"><span className="w-2 h-2 rounded-full" style={{ background: m.hex }} />M{m.num} {m.title.split(' ')[0]}</button>)}
          </div>
        </div>

        <div className="space-y-20 mt-8 pb-4">
          {MODULES.map((m) => {
            const Icon = ICONS[m.icon] || GraduationCap;
            const visible = m.chapters.filter((c) => matches(c.title, c.subtitle) && (!onlyBookmarks || prog.state.bookmarks.includes(c.id)));
            if (!visible.length && (q || onlyBookmarks)) return null;
            const done = m.chapters.filter((c) => prog.state.completed.includes(c.id)).length;
            const pct = Math.round((done / m.chapters.length) * 100);
            return (
              <section key={m.id} ref={(el) => { refs.current[m.id] = el; }} className="scroll-mt-40">
                <Reveal>
                  <div className="card overflow-hidden">
                    <div className={`bg-gradient-to-r ${m.gradient} text-white p-6 sm:p-8`}>
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span className="w-14 h-14 rounded-2xl bg-white/20 grid place-items-center shrink-0"><Icon className="w-6 h-6" /></span>
                          <div>
                            <p className="text-[11px] font-extrabold tracking-[0.22em] uppercase opacity-80">Module {m.num} · {m.level} · {m.chapters.length} chapters</p>
                            <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-1">{m.title}</h2>
                            <p className="text-white/80 mt-1 max-w-xl">{m.tagline}</p>
                          </div>
                        </div>
                        <div className="bg-white/15 rounded-2xl px-4 py-3 text-right min-w-[130px]">
                          <p className="font-display text-2xl font-semibold">{pct}%</p>
                          <p className="text-[11px] font-bold uppercase tracking-wider opacity-80">{done} of {m.chapters.length} done</p>
                        </div>
                      </div>
                      <div className="h-2 rounded-full bg-white/20 mt-5 overflow-hidden"><div className="h-full bg-white rounded-full transition-all duration-700" style={{ width: `${pct}%` }} /></div>
                    </div>
                    <div className="p-4 sm:p-6 grid sm:grid-cols-2 xl:grid-cols-3 gap-4" style={{ background: m.soft + '66' }}>
                      {(q || onlyBookmarks ? visible : m.chapters).map((c, idx) => {
                        const isDone = prog.state.completed.includes(c.id);
                        const isBm = prog.state.bookmarks.includes(c.id);
                        const quizOk = prog.state.quiz[c.id];
                        return (
                          <article key={c.id} className="bg-paper border border-line rounded-3xl p-5 shadow-card hover:-translate-y-1 hover:shadow-lift transition-all duration-300 flex flex-col relative overflow-hidden group">
                            <span className="absolute top-0 left-0 right-0 h-1" style={{ background: m.hex }} />
                            <div className="flex items-start justify-between gap-2">
                              <span className="chip !text-[11px]" style={{ background: m.soft, color: m.hex, borderColor: m.hex + '30' }}>Chapter {c.num}</span>
                              <div className="flex items-center gap-1.5">
                                {isDone && <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600"><CheckCircle2 className="w-3.5 h-3.5" /> Done</span>}
                                {quizOk && <span className="chip !py-0.5 !px-2 !text-[10px] bg-emerald-50 text-emerald-700 border-emerald-100">Quiz ✓</span>}
                                <button onClick={(e) => { e.stopPropagation(); prog.toggleBookmark(c.id); }} className={`w-8 h-8 rounded-full grid place-items-center border transition ${isBm ? 'bg-amber-400 border-amber-400 text-white' : 'bg-white border-line hover:border-amber-400'}`} aria-label={isBm ? 'Remove bookmark' : 'Bookmark chapter'}><Bookmark className="w-3.5 h-3.5" fill={isBm ? 'currentColor' : 'none'} /></button>
                              </div>
                            </div>
                            <button onClick={() => go({ page: 'chapter', id: c.id })} className="text-left mt-3 flex-1">
                              <h3 className="font-display text-[19px] font-semibold leading-snug group-hover:text-ink">{c.title}</h3>
                              <p className="text-[13px] text-inksoft leading-relaxed mt-1">{c.subtitle}</p>
                            </button>
                            <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-line">
                              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-inksoft"><Clock className="w-3.5 h-3.5" />{c.minutes} min · {c.level}</span>
                              <button onClick={() => go({ page: 'chapter', id: c.id })} className="inline-flex items-center gap-1 text-[13px] font-extrabold" style={{ color: m.hex }}>Read <ChevronRight className="w-4 h-4" /></button>
                            </div>
                            <span className="sr-only">Chapter index {idx + 1}</span>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                </Reveal>
              </section>
            );
          })}
          {!MODULES.some((m) => m.chapters.some((c) => matches(c.title, c.subtitle) && (!onlyBookmarks || prog.state.bookmarks.includes(c.id)))) && (
            <div className="card p-10 text-center"><p className="font-display text-2xl font-semibold">Nothing matches that search.</p><p className="text-inksoft mt-2 text-sm">Try “hashing”, “phishing” or clear the bookmark filter.</p><button onClick={() => { setQ(''); setOnlyBookmarks(false); }} className="btn-primary mt-5 !py-3">Reset filters</button></div>
          )}
        </div>

        <Reveal>
          <div className="card p-8 sm:p-10 flex flex-col md:flex-row items-center gap-6 bg-gradient-to-br from-ink to-[#2A1650] !text-white border-ink mb-6">
            <div className="flex-1">
              <p className="eyebrow !text-violet-300">Module 7 · Interactive Security Lab</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-2">Theory is half the story.<br /><span className="italic text-emerald-300">Touch the mechanisms.</span></h2>
              <p className="text-white/70 mt-3 leading-relaxed max-w-xl">Seven labs convert abstraction into observation: entropy you can feel, hashes that avalanche, codes that rotate, attacks that get stopped.</p>
            </div>
            <button onClick={() => go({ page: 'labs' })} className="inline-flex items-center gap-2 rounded-full bg-white text-ink px-7 py-4 font-bold hover:-translate-y-0.5 transition shrink-0">Enter the laboratory →</button>
          </div>
        </Reveal>
        <div className="pb-10"><Bar pct={Math.round((prog.state.completed.length / 30) * 100)} color="#7C3AED" /><p className="text-xs font-bold text-inksoft mt-2">Overall course progress: {prog.state.completed.length}/30 chapters ({Math.round((prog.state.completed.length / 30) * 100)}%)</p></div>
      </div>
    </main>
  );
}
