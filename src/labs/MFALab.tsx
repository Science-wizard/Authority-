import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KeyRound, Smartphone, CheckCircle2, XCircle, RotateCcw, LifeBuoy, User } from 'lucide-react';
import { totpAt, randomSecretBase32 } from '../utils/crypto';

type Stage = 'password' | 'factor' | 'done' | 'recovery';
export default function MFALab() {
  const [stage, setStage] = useState<Stage>('password');
  const [pw, setPw] = useState('');
  const [code, setCode] = useState('');
  const [rec, setRec] = useState('');
  const [msg, setMsg] = useState('');
  const [secret] = useState(() => randomSecretBase32(10));
  const [expected, setExpected] = useState('');
  const [tries, setTries] = useState(0);

  useEffect(() => {
    const tick = async () => setExpected(await totpAt(secret, Date.now()));
    tick(); const id = setInterval(tick, 3000); return () => clearInterval(id);
  }, [secret]);

  const reset = () => { setStage('password'); setPw(''); setCode(''); setRec(''); setMsg(''); setTries(0); };
  const submitPw = () => {
    if (pw.trim().toLowerCase() === 'correct-horse-battery') { setStage('factor'); setMsg(''); }
    else { setMsg('Incorrect password for this fictional demo.'); setTries((t) => t + 1); }
  };
  const submitCode = async () => {
    const now = await totpAt(secret, Date.now());
    const prev = await totpAt(secret, Date.now() - 30000);
    if (code.replace(/\D/g, '') === now || code.replace(/\D/g, '') === prev) setStage('done');
    else { setMsg('That code does not match the phone in this simulation. Check the authenticator panel →'); setTries((t) => t + 1); }
  };
  const submitRec = () => {
    if (rec.trim().toUpperCase() === 'ORCHID-42-SUNSET') { setStage('done'); setMsg('Recovery code accepted — in production this would force a password reset and alert the user.'); }
    else setMsg('Not a valid recovery code for this fictional account.');
  };

  return (
    <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-6">
      <div className="card p-6 sm:p-8">
        <p className="eyebrow text-emerald2">Lab 04 · Fictional account “maya@example.test”</p>
        <h3 className="font-display text-2xl sm:text-3xl font-semibold mt-2">MFA Simulator</h3>
        <p className="text-sm text-inksoft mt-2 leading-relaxed">A two-stage fictional login. <strong className="text-ink">Demo password:</strong> <code className="font-mono bg-ivory border border-line rounded px-1.5 py-0.5">correct-horse-battery</code> · Recovery code: <code className="font-mono bg-ivory border border-line rounded px-1.5 py-0.5">ORCHID-42-SUNSET</code>. Nothing leaves your browser; no real account exists.</p>

        <div className="flex items-center gap-2 mt-6 mb-6">
          {([['1 · Password', 'password'], ['2 · Second factor', 'factor'], ['3 · Session', 'done']] as const).map(([label, s], i) => (
            <div key={label} className="flex items-center gap-2 flex-1 last:flex-none">
              <span className={`chip ${stage === s || (s === 'password' && stage !== 'password') ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-inksoft'}`}>{label}</span>
              {i < 2 && <span className="flex-1 h-px bg-line" />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {stage === 'password' && (
            <motion.div key="pw" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
              <label className="text-xs font-bold uppercase tracking-wider text-inksoft flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> Username</label>
              <input className="input mt-1.5 mb-4" value="maya@example.test" readOnly aria-label="Fictional username" />
              <label className="text-xs font-bold uppercase tracking-wider text-inksoft flex items-center gap-1.5"><KeyRound className="w-3.5 h-3.5" /> Password (factor 1: something you know)</label>
              <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && submitPw()} className="input mt-1.5 font-mono" placeholder="Enter the demo password" aria-label="Demo password" autoComplete="off" />
              {msg && <p className="mt-3 text-sm font-bold text-rose-600 flex gap-1.5 items-center"><XCircle className="w-4 h-4" />{msg}</p>}
              <button onClick={submitPw} className="btn-primary mt-5 w-full justify-center">Continue to verification →</button>
            </motion.div>
          )}
          {stage === 'factor' && (
            <motion.div key="f" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
              <label className="text-xs font-bold uppercase tracking-wider text-inksoft flex items-center gap-1.5"><Smartphone className="w-3.5 h-3.5" /> Authenticator code (factor 2: something you have)</label>
              <input value={code} onChange={(e) => setCode(e.target.value.replace(/[^\d]/g, '').slice(0, 6))} onKeyDown={(e) => e.key === 'Enter' && submitCode()} className="input mt-1.5 font-mono text-center text-2xl tracking-[0.4em]" placeholder="000000" inputMode="numeric" aria-label="Six digit authenticator code" />
              {msg && <p className="mt-3 text-sm font-bold text-rose-600 flex gap-1.5 items-center"><XCircle className="w-4 h-4" />{msg}</p>}
              <button onClick={submitCode} className="btn-primary mt-5 w-full justify-center !bg-emerald-600">Verify & sign in</button>
              <button onClick={() => { setStage('recovery'); setMsg(''); }} className="mt-3 w-full text-sm font-bold text-violet-700 hover:underline inline-flex items-center justify-center gap-1.5"><LifeBuoy className="w-4 h-4" /> Lost my authenticator — use a recovery code</button>
            </motion.div>
          )}
          {stage === 'recovery' && (
            <motion.div key="r" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
              <label className="text-xs font-bold uppercase tracking-wider text-inksoft">Recovery code (single-use)</label>
              <input value={rec} onChange={(e) => setRec(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && submitRec()} className="input mt-1.5 font-mono uppercase" placeholder="XXXX-##-XXXXXX" aria-label="Recovery code" autoComplete="off" />
              {msg && <p className="mt-3 text-sm font-bold text-violet-700 bg-violet-50 border border-violet-100 rounded-2xl px-3.5 py-2.5">{msg}</p>}
              <button onClick={submitRec} className="btn-primary mt-5 w-full justify-center !bg-violet-600">Use recovery code</button>
              <button onClick={() => setStage('factor')} className="mt-3 w-full text-sm font-bold text-inksoft hover:text-ink">← Back to authenticator</button>
            </motion.div>
          )}
          {stage === 'done' && (
            <motion.div key="d" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4">
              <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
              <h4 className="font-display text-2xl font-semibold mt-4">Authenticated — session issued</h4>
              <p className="text-sm text-inksoft mt-2 max-w-sm mx-auto leading-relaxed">{msg || 'Both factors verified independently. Only now does the server mint the full session cookie (Chapter 18).'} Attempts used: {tries}.</p>
              <button onClick={reset} className="btn-ghost mt-6 !py-3"><RotateCcw className="w-4 h-4" /> Run it again</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="card p-6 sm:p-8 bg-gradient-to-b from-[#0E2A22] to-ink text-white overflow-hidden relative">
        <p className="text-[10px] font-extrabold tracking-[0.22em] text-emerald-300/70 uppercase">maya’s authenticator (simulated phone)</p>
        <div className="mt-5 rounded-3xl border border-white/15 bg-white/5 p-5">
          <div className="flex items-center justify-between">
            <p className="font-bold text-sm">AUTHORITY Bank <span className="text-white/50 font-medium">(fictional)</span></p>
            <Smartphone className="w-5 h-5 text-emerald-300" />
          </div>
          <p className="font-mono font-bold text-4xl tracking-[0.3em] mt-4 text-emerald-300">{expected || '······'}</p>
          <p className="text-xs text-white/50 mt-2">Rotates every ~30 seconds · secret <span className="font-mono">{secret.slice(0, 10)}…</span> (synthetic)</p>
          <div className="h-1.5 rounded-full bg-white/10 mt-4 overflow-hidden"><CountdownBar /></div>
        </div>
        <ul className="mt-6 space-y-2.5 text-[13px] text-white/70 leading-relaxed">
          <li>· The server never sees this secret leave either device — both sides compute the same HMAC (Chapter 19).</li>
          <li>· Type the current code at left. A code from the previous window is also accepted (±1 window), then burned.</li>
          <li>· No SMS, no push, no network: this entire lab is browser-local fiction.</li>
        </ul>
      </div>
    </div>
  );
}
function CountdownBar() {
  const [s, setS] = useState(() => 30 - (Math.floor(Date.now() / 1000) % 30));
  useEffect(() => { const id = setInterval(() => setS(30 - (Math.floor(Date.now() / 1000) % 30)), 500); return () => clearInterval(id); }, []);
  return <div className="h-full bg-emerald-400 rounded-full transition-all duration-500" style={{ width: `${(s / 30) * 100}%` }} />;
}
