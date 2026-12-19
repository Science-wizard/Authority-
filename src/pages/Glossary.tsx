import { useMemo, useState } from 'react';
import { Search, BookOpen, Lightbulb, Link2, ChevronDown } from 'lucide-react';
import { GLOSSARY, GLOSSARY_TAGS } from '../data/glossary';
import { Eyebrow } from '../components/ui';

export default function Glossary() {
  const [q, setQ] = useState('');
  const [tag, setTag] = useState('All');
  const [open, setOpen] = useState<string | null>('Authentication');
  const filtered = useMemo(() => GLOSSARY.filter((g) => (tag === 'All' || g.tag === tag) && (!q || (g.term + g.def + g.why).toLowerCase().includes(q.toLowerCase()))).sort((a, b) => a.term.localeCompare(b.term)), [q, tag]);
  const letters = useMemo(() => Array.from(new Set(filtered.map((g) => g.term[0]))), [filtered]);
  const jump = (ch: string) => document.getElementById('gl-' + ch)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return (
    <main className="pt-[104px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Eyebrow color="#DB2777">Reference · A–Z</Eyebrow>
        <h1 className="h-display text-4xl sm:text-6xl mt-3">Glossary<span className="italic text-pink-500">.</span></h1>
        <p className="text-lg text-inksoft leading-relaxed mt-4 max-w-3xl">Every term that matters, alphabetical. Each entry: what it is, why it matters, a concrete example, and where to go deeper in the curriculum.</p>

        <div className="flex flex-col md:flex-row gap-3 mt-8 sticky top-[76px] z-30 bg-ivory/90 backdrop-blur-md py-3 -mx-1 px-1">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-inksoft" />
            <input value={q} onChange={(e) => setQ(e.target.value)} className="input !pl-11 !rounded-full shadow-card" placeholder="Search 35 terms — “salt”, “passkey”, “TOTP”…" aria-label="Search glossary" />
          </div>
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar items-center">
            {GLOSSARY_TAGS.map((t) => <button key={t} onClick={() => setTag(t)} className={`chip whitespace-nowrap ${tag === t ? 'bg-ink text-white border-ink' : 'bg-white'}`}>{t}</button>)}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-2">
          {letters.map((l) => <button key={l} onClick={() => jump(l)} className="w-9 h-9 rounded-full bg-white border border-line font-display font-bold hover:border-ink/40 hover:-translate-y-0.5 transition shadow-card">{l}</button>)}
          <span className="self-center text-xs font-bold text-inksoft ml-2">{filtered.length} terms shown</span>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-8 pb-6">
          {filtered.map((g, i) => {
            const isOpen = open === g.term;
            const newLetter = i === 0 || filtered[i - 1].term[0] !== g.term[0];
            return (
              <div key={g.term} id={newLetter ? 'gl-' + g.term[0] : undefined} className="scroll-mt-48">
                <article className="card overflow-hidden hover:shadow-lift transition-shadow">
                  <button onClick={() => setOpen(isOpen ? null : g.term)} className="w-full flex items-start gap-3 p-5 text-left" aria-expanded={isOpen}>
                    <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-pink-500 to-violet-500 text-white grid place-items-center font-display font-bold shrink-0">{g.term[0]}</span>
                    <span className="flex-1 min-w-0">
                      <span className="flex items-center gap-2 flex-wrap"><span className="font-display text-xl font-semibold">{g.term}</span><span className="chip !py-0.5 !px-2.5 !text-[10px] bg-pink-50 text-pink-700 border-pink-100">{g.tag}</span></span>
                      <span className="block text-sm text-inksoft leading-relaxed mt-1">{g.def}</span>
                    </span>
                    <ChevronDown className={`w-5 h-5 shrink-0 mt-1 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 -mt-1 space-y-3.5">
                      <div className="rounded-2xl bg-ivory border border-line p-4"><p className="eyebrow !text-[10px] text-violet-600 flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" /> Why it matters</p><p className="text-sm leading-relaxed mt-1.5">{g.why}</p></div>
                      <div className="rounded-2xl bg-[#FFFBEB] border border-amber-100 p-4"><p className="eyebrow !text-[10px] text-amber-600 flex items-center gap-1.5"><Lightbulb className="w-3.5 h-3.5" /> Example</p><p className="text-sm leading-relaxed mt-1.5">{g.example}</p></div>
                      <div className="flex flex-wrap items-center gap-1.5"><Link2 className="w-3.5 h-3.5 text-inksoft" />{g.related.map((r) => <button key={r} onClick={() => { setQ(r); setTag('All'); }} className="chip bg-white hover:border-violet-400 !text-[11px]">{r}</button>)}</div>
                    </div>
                  )}
                </article>
              </div>
            );
          })}
        </div>
        {!filtered.length && <div className="card p-10 text-center mb-10"><p className="font-display text-2xl font-semibold">No terms match “{q}”.</p><button onClick={() => { setQ(''); setTag('All'); }} className="btn-primary mt-5 !py-3">Clear search</button></div>}
      </div>
    </main>
  );
}
