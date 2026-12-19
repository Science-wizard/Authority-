import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KeySquare, Hash, Sparkles, UserCheck, Timer, Bug, Fish, ShieldCheck, FlaskConical } from 'lucide-react';
import PasswordStrengthLab from '../labs/PasswordStrengthLab';
import HashingLab from '../labs/HashingLab';
import SaltLab from '../labs/SaltLab';
import MFALab from '../labs/MFALab';
import TOTPLab from '../labs/TOTPLab';
import AttackSimulationLab from '../labs/AttackSimulationLab';
import PhishingLab from '../labs/PhishingLab';
import { Reveal, Eyebrow } from '../components/ui';
import type { Navigate } from '../nav';
import type { ProgressApi } from '../hooks/useProgress';

export const LABS = [
  { id: 'strength', n: 1, title: 'Password Strength Explorer', blurb: 'Entropy, patterns and the reuse trap — locally analysed.', Icon: KeySquare, c: '#FF5A3C' },
  { id: 'hashing', n: 2, title: 'Hashing Playground', blurb: 'SHA-256 avalanche, measured bit by bit.', Icon: Hash, c: '#7C3AED' },
  { id: 'salt', n: 3, title: 'Salt Visualization', blurb: 'Identical passwords, unrelated hashes.', Icon: Sparkles, c: '#9333EA' },
  { id: 'mfa', n: 4, title: 'MFA Simulator', blurb: 'Password → second factor → session. Fictional.', Icon: UserCheck, c: '#059669' },
  { id: 'totp', n: 5, title: 'TOTP Laboratory', blurb: 'Real RFC 6238 maths, rotating every 30s.', Icon: Timer, c: '#0891B2' },
  { id: 'attack', n: 6, title: 'Attack Simulator', blurb: 'Defences vs brute force & spraying, live.', Icon: Bug, c: '#E11D48' },
  { id: 'phishing', n: 7, title: 'Phishing Awareness', blurb: 'Six fictional traps to spot and explain.', Icon: Fish, c: '#DB2777' },
];

const RENDER: Record<string, any> = { strength: PasswordStrengthLab, hashing: HashingLab, salt: SaltLab, mfa: MFALab, totp: TOTPLab, attack: AttackSimulationLab, phishing: PhishingLab };

export default function Labs({ navigate, prog, labId }: { navigate: Navigate; prog: ProgressApi; labId?: string }) {
  const active = LABS.find((l) => l.id === labId) || LABS[0];
  useEffect(() => { prog.visitLab(active.id); }, [active.id]);
  const Comp = RENDER[active.id];
  const go = (r: any) => { navigate(r); window.scrollTo({ top: 0 }); };
  return (
    <main className="pt-[96px]">
      <div className="bg-gradient-to-br from-ink via-[#241243] to-[#3B1354] text-white overflow-hidden relative">
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-violet-500/30 blur-3xl" />
        <div className="absolute -left-20 bottom-0 w-80 h-80 rounded-full bg-coral/20 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 relative">
          <p className="eyebrow !text-violet-300 flex items-center gap-2"><FlaskConical className="w-4 h-4" /> Module 7 · The laboratory wing</p>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold mt-3">Security Lab<span className="italic text-emerald-300">.</span></h1>
          <p className="text-white/70 text-lg leading-relaxed mt-4 max-w-3xl">Visually distinct from the theory lessons on purpose: this is where abstractions become things you can poke. <strong className="text-white">Every simulation is local and fictional</strong> — synthetic secrets, invented accounts, demo credentials printed on the lab bench. Nothing is collected, transmitted or stored beyond your visit log.</p>
          <div className="flex flex-wrap gap-2 mt-6">
            <span className="chip !bg-white/10 !text-white !border-white/20"><ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> No real accounts · No network calls · Web Crypto only</span>
            <span className="chip !bg-white/10 !text-white !border-white/20">{prog.state.labVisits.length} of 7 labs explored</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1" role="tablist" aria-label="Choose a laboratory">
          {LABS.map((l) => { const Icon = l.Icon; const on = l.id === active.id; const seen = prog.state.labVisits.includes(l.id); return (
            <button key={l.id} role="tab" aria-selected={on} onClick={() => go({ page: 'labs', labId: l.id })} className={`shrink-0 flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-bold transition ${on ? 'bg-ink text-white border-ink shadow-lift' : 'bg-paper border-line hover:border-ink/30 shadow-card'}`}>
              <span className="w-6 h-6 rounded-full grid place-items-center text-white text-[11px] font-extrabold" style={{ background: l.c }}>{l.n}</span>
              <Icon className={`w-4 h-4 ${on ? 'text-emerald-300' : ''}`} style={on ? {} : { color: l.c }} />
              {l.title}{seen && !on ? ' ✓' : ''}
            </button>); })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={active.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }} className="mt-6">
            <Reveal><div className="flex items-start gap-4 mb-6">
              <span className="w-12 h-12 rounded-2xl grid place-items-center shrink-0 text-white shadow-lift" style={{ background: active.c }}>{(() => { const I = active.Icon; return <I className="w-5 h-5" />; })()}</span>
              <div><h2 className="font-display text-3xl font-semibold">Lab {active.n} · {active.title}</h2><p className="text-inksoft mt-1">{active.blurb}</p></div>
            </div></Reveal>
            <Comp />
          </motion.div>
        </AnimatePresence>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {LABS.filter((l) => l.id !== active.id).slice(0, 4).map((l) => { const Icon = l.Icon; return (
            <button key={l.id} onClick={() => go({ page: 'labs', labId: l.id })} className="card p-5 text-left hover:-translate-y-1 hover:shadow-lift transition">
              <span className="text-[11px] font-extrabold tracking-wider" style={{ color: l.c }}>LAB {l.n} {prog.state.labVisits.includes(l.id) ? '· VISITED ✓' : ''}</span>
              <span className="flex items-center gap-2 font-bold mt-2"><Icon className="w-4 h-4" style={{ color: l.c }} />{l.title}</span>
              <span className="block text-sm text-inksoft mt-1 leading-relaxed">{l.blurb}</span>
            </button>); })}
        </div>
        <p className="text-center text-sm text-inksoft font-semibold mt-10 pb-4">Finished a lab? <button className="text-violet-700 font-bold hover:underline" onClick={() => go({ page: 'dashboard' })}>See your badges on the dashboard →</button></p>
      </div>
    </main>
  );
}
