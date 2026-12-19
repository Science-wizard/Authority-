import { useState } from 'react';
import { ShieldCheck, Menu, X, LayoutDashboard, FlaskConical, BookOpen, Home, LibraryBig } from 'lucide-react';
import type { Navigate, Route } from '../nav';

const LINKS: { label: string; route: Route; icon: any; key: string }[] = [
  { label: 'Home', route: { page: 'home' }, icon: Home, key: 'home' },
  { label: 'Curriculum', route: { page: 'curriculum' }, icon: BookOpen, key: 'curriculum' },
  { label: 'Security Labs', route: { page: 'labs' }, icon: FlaskConical, key: 'labs' },
  { label: 'Glossary', route: { page: 'glossary' }, icon: LibraryBig, key: 'glossary' },
  { label: 'Dashboard', route: { page: 'dashboard' }, icon: LayoutDashboard, key: 'dashboard' },
];
export default function Navbar({ route, navigate, doneCount, total }: { route: Route; navigate: Navigate; doneCount: number; total: number }) {
  const [open, setOpen] = useState(false);
  const activeKey = route.page === 'chapter' ? 'curriculum' : route.page;
  const go = (r: Route) => { setOpen(false); navigate(r); window.scrollTo({ top: 0 }); };
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="bg-ivory/85 backdrop-blur-md border-b border-line/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-4">
          <button onClick={() => go({ page: 'home' })} className="flex items-center gap-3 shrink-0" aria-label="AUTHORITY home">
            <span className="w-10 h-10 rounded-2xl bg-ink text-ivory grid place-items-center shadow-lift"><ShieldCheck className="w-5 h-5" /></span>
            <span className="text-left leading-none">
              <span className="block font-display font-bold text-[19px] tracking-tight">AUTHORITY</span>
              <span className="block text-[10px] font-bold tracking-[0.18em] text-inksoft uppercase mt-0.5">Authentication, decoded</span>
            </span>
          </button>
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {LINKS.map((l) => (
              <button key={l.key} onClick={() => go(l.route)} className={`px-4 py-2 rounded-full text-sm font-semibold transition ${activeKey === l.key ? 'bg-ink text-white shadow-card' : 'text-inksoft hover:text-ink hover:bg-white'}`}>{l.label}</button>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => go({ page: 'dashboard' })} className="hidden sm:flex items-center gap-2.5 bg-white border border-line rounded-full pl-2 pr-4 py-1.5 hover:border-ink/25 transition" title="Open your learning dashboard">
              <span className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-coral text-white grid place-items-center text-[10px] font-extrabold">{doneCount}</span>
              <span className="text-xs font-bold">{total ? Math.round((doneCount / total) * 100) : 0}% <span className="text-inksoft font-medium">complete</span></span>
            </button>
            <button onClick={() => go({ page: 'labs' })} className="hidden md:inline-flex items-center gap-2 rounded-full bg-ink text-white px-4 py-2.5 text-sm font-bold hover:-translate-y-0.5 transition shadow-card">Enter the Lab</button>
            <button className="lg:hidden w-10 h-10 grid place-items-center rounded-full bg-white border border-line" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
          </div>
        </div>
        {open && (
          <nav className="lg:hidden border-t border-line bg-paper px-4 py-3 space-y-1" aria-label="Mobile">
            {LINKS.map((l) => { const Icon = l.icon; return (
              <button key={l.key} onClick={() => go(l.route)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold ${activeKey === l.key ? 'bg-ink text-white' : 'bg-white border border-line'}`}><Icon className="w-4 h-4" />{l.label}</button>
            ); })}
          </nav>
        )}
      </div>
    </header>
  );
}
