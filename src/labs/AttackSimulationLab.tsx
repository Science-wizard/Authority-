import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, ShieldCheck, Siren, Lock, Eye, Gauge } from 'lucide-react';

interface Event { id: number; t: string; kind: 'bad' | 'lock' | 'detect' | 'mfa' | 'ok' | 'info'; text: string }
const ACCOUNTS = ['priya@corp.test', 'sam@corp.test', 'lee@corp.test', 'nora@corp.test', 'omar@corp.test', 'ivy@corp.test'];

export default function AttackSimulationLab() {
  const [events, setEvents] = useState<Event[]>([{ id: 0, t: '', kind: 'info', text: 'Defence console ready. Fictional accounts only.' }]);
  const [running, setRunning] = useState(false);
  const [fails, setFails] = useState(0);
  const [locked, setLocked] = useState(false);
  const [sprayHits, setSprayHits] = useState<number[]>([]);
  const [delay, setDelay] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const step = useRef(0);

  const stamp = () => new Date().toLocaleTimeString([], { hour12: false });
  const push = (kind: Event['kind'], text: string) => setEvents((e) => [{ id: Date.now() + Math.random(), t: stamp(), kind, text }, ...e].slice(0, 30));

  const stop = () => { if (timer.current) clearInterval(timer.current); timer.current = null; setRunning(false); };
  const reset = () => { stop(); setEvents([{ id: 0, t: '', kind: 'info', text: 'Defence console ready. Fictional accounts only.' }]); setFails(0); setLocked(false); setSprayHits([]); setDelay(0); step.current = 0; };

  const runBrute = () => {
    reset();
    setRunning(true);
    let f = 0;
    timer.current = setInterval(() => {
      step.current++;
      if (f >= 5) {
        push('lock', 'Account lockout engaged after 5 failures — further attempts blocked & alerted.');
        setLocked(true); stop(); return;
      }
      f++; setFails(f);
      const d = Math.min(8, Math.pow(2, f - 1));
      setDelay(d);
      push('bad', `Failed login #${f} for priya@corp.test — progressive delay now ${d}s, attempt logged.`);
      if (f === 3) push('detect', 'Detection: failure velocity breach — SOC notified, IP reputation scored.');
    }, 1100);
  };

  const runSpray = () => {
    reset();
    setRunning(true);
    let i = 0;
    const hits: number[] = [];
    timer.current = setInterval(() => {
      if (i >= ACCOUNTS.length) {
        push(hits.length ? 'mfa' : 'detect', hits.length ? `Spray stopped: ${hits.length} valid password(s) lack MFA — those logins get step-up MFA challenges.` : 'Spray complete: zero hits — MFA + blocklisted password held.');
        if (hits.length) push('ok', `Defence verdict: 1 common password tried everywhere was correlated across accounts in <60s.`);
        stop(); return;
      }
      const idx = i;
      push('bad', `One attempt: “Welcome1” against ${ACCOUNTS[idx]} — single failure, under any lockout’s radar.`);
      if (idx === 2 || idx === 4) { hits.push(idx); setSprayHits([...hits]); push('mfa', `${ACCOUNTS[idx]}: password matched — MFA challenge issued (attack stalls here).`); }
      if (idx === 3) push('detect', 'Correlation alert: same weak password across 4+ accounts from one IP — spraying signature fired.');
      i++;
    }, 1300);
  };

  useEffect(() => () => stop(), []);
  const kindStyle: Record<Event['kind'], string> = { bad: 'border-rose-100 bg-rose-50 text-rose-800', lock: 'border-amber-200 bg-amber-50 text-amber-800', detect: 'border-violet-100 bg-violet-50 text-violet-800', mfa: 'border-emerald-100 bg-emerald-50 text-emerald-800', ok: 'border-emerald-100 bg-emerald-50 text-emerald-800', info: 'border-line bg-ivory text-inksoft' };

  return (
    <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-6">
      <div className="card p-6 sm:p-8">
        <p className="eyebrow text-coral">Lab 06 · Defensive simulation</p>
        <h3 className="font-display text-2xl sm:text-3xl font-semibold mt-2">Attack Simulation Console</h3>
        <p className="text-sm text-inksoft mt-2 leading-relaxed">Watch defences respond to two fictional attacks: single-account brute force (throttling, delays, lockout) and directory-wide spraying (cross-account correlation, MFA step-up). All accounts and events are synthetic.</p>
        <div className="flex flex-wrap gap-3 mt-5">
          <button onClick={runBrute} disabled={running} className="btn-primary !bg-coral disabled:opacity-50 !py-3"><Play className="w-4 h-4" /> Simulate brute force</button>
          <button onClick={runSpray} disabled={running} className="btn-primary !bg-violet-600 disabled:opacity-50 !py-3"><Play className="w-4 h-4" /> Simulate spraying</button>
          <button onClick={reset} className="btn-ghost !py-3"><RotateCcw className="w-4 h-4" /> Reset</button>
        </div>
        <div className="grid grid-cols-3 gap-3 mt-6 text-center">
          <div className="rounded-2xl border border-line bg-ivory p-3.5"><Gauge className="w-4 h-4 mx-auto text-coral" /><p className="font-display text-2xl font-semibold mt-1">{fails}</p><p className="text-[10px] font-bold text-inksoft uppercase tracking-wide">failures (target acct)</p></div>
          <div className="rounded-2xl border border-line bg-ivory p-3.5"><Timer className="w-4 h-4 mx-auto text-amber-500" /><p className="font-display text-2xl font-semibold mt-1">{delay}s</p><p className="text-[10px] font-bold text-inksoft uppercase tracking-wide">progressive delay</p></div>
          <div className="rounded-2xl border border-line bg-ivory p-3.5">{locked ? <Lock className="w-4 h-4 mx-auto text-amber-600" /> : <ShieldCheck className="w-4 h-4 mx-auto text-emerald-500" />}<p className="font-display text-2xl font-semibold mt-1">{locked ? 'LOCKED' : 'OPEN'}</p><p className="text-[10px] font-bold text-inksoft uppercase tracking-wide">account state</p></div>
        </div>
        <div className="mt-5 rounded-2xl border border-line bg-ivory p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-inksoft flex items-center gap-1.5"><Eye className="w-3.5 h-3.5" /> Fictional directory</p>
          <div className="flex flex-wrap gap-2 mt-2.5">
            {ACCOUNTS.map((a, i) => <span key={a} className={`chip font-mono text-[11px] ${sprayHits.includes(i) ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white'}`}>{a}{sprayHits.includes(i) ? ' · MFA challenged' : ''}</span>)}
          </div>
        </div>
        <p className="text-[13px] text-inksoft leading-relaxed mt-4">Lesson: lockouts stop depth (brute force); correlation + MFA stop breadth (spraying). Neither control alone covers both — Chapter 28 layers them.</p>
      </div>
      <div className="card p-6 sm:p-8">
        <p className="eyebrow text-inksoft flex items-center gap-1.5"><Siren className="w-3.5 h-3.5" /> Live event feed (newest first)</p>
        <div className="mt-4 space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
          <AnimatePresence initial={false}>
            {events.map((e) => (
              <motion.div key={e.id} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className={`border rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${kindStyle[e.kind]}`}>
                {e.t && <span className="font-mono text-[11px] opacity-60 mr-2">{e.t}</span>}{e.text}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
function Timer(props: any) { return <span {...props}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mx-auto"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></svg></span>; }
