import { useEffect, useState } from 'react';
import { RefreshCw, ShieldCheck, ShieldX, Timer } from 'lucide-react';
import { totpAt, randomSecretBase32 } from '../utils/crypto';

export default function TOTPLab() {
  const [secret, setSecret] = useState(() => randomSecretBase32());
  const [now, setNow] = useState(() => Date.now());
  const [entry, setEntry] = useState('');
  const [verdict, setVerdict] = useState<null | 'ok' | 'bad'>(null);
  const [code, setCode] = useState('');

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, []);
  useEffect(() => { totpAt(secret, now).then(setCode); }, [secret, now]);
  const counter = Math.floor(now / 1000 / 30);
  const remain = 30 - (Math.floor(now / 1000) % 30);
  const verify = async () => {
    const cur = await totpAt(secret, now);
    const prev = await totpAt(secret, now - 30000);
    const next = await totpAt(secret, now + 30000);
    setVerdict(entry === cur || entry === prev || entry === next ? 'ok' : 'bad');
  };
  return (
    <div className="grid lg:grid-cols-[1fr_1fr] gap-6">
      <div className="card p-6 sm:p-8">
        <p className="eyebrow text-emerald2 flex items-center gap-1.5"><Timer className="w-3.5 h-3.5" /> Lab 05 · RFC 6238 in your browser</p>
        <h3 className="font-display text-2xl sm:text-3xl font-semibold mt-2">TOTP Laboratory</h3>
        <p className="text-sm text-inksoft mt-2 leading-relaxed">A synthetic shared secret, real HMAC-SHA1 mathematics (Web Crypto), and a live 30-second window. Educational only — not connected to any real service.</p>
        <div className="mt-5 rounded-2xl bg-ink p-5 text-center relative overflow-hidden">
          <p className="text-[10px] font-extrabold tracking-[0.22em] text-emerald-300/70 uppercase">Current TOTP code</p>
          <p className="font-mono font-bold text-5xl tracking-[0.25em] mt-2 text-emerald-300">{code || '······'}</p>
          <div className="h-2 rounded-full bg-white/10 mt-4 overflow-hidden"><div className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full transition-all duration-300" style={{ width: `${(remain / 30) * 100}%` }} /></div>
          <p className="text-xs text-white/50 mt-2">{remain}s until the window rolls · counter C = {counter.toLocaleString()}</p>
        </div>
        <label className="block mt-5 text-xs font-bold uppercase tracking-wider text-inksoft">Shared secret (Base32, synthetic)</label>
        <div className="flex gap-2 mt-1.5">
          <input value={secret} onChange={(e) => { setSecret(e.target.value.toUpperCase().replace(/[^A-Z2-7]/g, '').slice(0, 32)); setVerdict(null); }} className="input font-mono text-[13px]" aria-label="Synthetic shared secret" />
          <button onClick={() => { setSecret(randomSecretBase32()); setVerdict(null); }} className="btn-ghost !px-4 shrink-0" title="Generate a new synthetic secret"><RefreshCw className="w-4 h-4" /></button>
        </div>
        <div className="flex gap-2 mt-4">
          <input value={entry} onChange={(e) => { setEntry(e.target.value.replace(/\D/g, '').slice(0, 6)); setVerdict(null); }} className="input font-mono text-center text-xl tracking-[0.35em]" placeholder="000000" inputMode="numeric" aria-label="Enter the current code to verify" />
          <button onClick={verify} className="btn-primary !bg-emerald-600 whitespace-nowrap">Verify (±1 window)</button>
        </div>
        {verdict === 'ok' && <p className="mt-3 flex gap-2 items-center text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-2xl px-4 py-3"><ShieldCheck className="w-4 h-4" /> Match — your entered code is valid in the current ±1 window.</p>}
        {verdict === 'bad' && <p className="mt-3 flex gap-2 items-center text-sm font-bold text-rose-700 bg-rose-50 border border-rose-100 rounded-2xl px-4 py-3"><ShieldX className="w-4 h-4" /> No match in C−1, C, C+1. Is the secret above the same one generating the code?</p>}
      </div>
      <div className="card p-6 sm:p-8">
        <p className="eyebrow text-cyan2">The pipeline, step by step</p>
        <ol className="mt-4 space-y-3.5">
          {[
            ['1 · Provision','At enrolment both sides receive the same random secret S (here: your synthetic Base32 string). It never travels again.'],
            ['2 · Counter','C = ⌊unixTime / 30⌋ = '+counter.toLocaleString()+'. Clocks only need to agree within ±1 window (±30s).'],
            ['3 · HMAC','HS = HMAC-SHA1(S, C as 8-byte big-endian). Computed entirely in your browser via Web Crypto.'],
            ['4 · Truncate','offset = HS[19] & 0x0f; take 4 bytes, mask the sign bit → a 31-bit integer.'],
            ['5 · Modulo','code = value mod 10⁶ → six digits, zero-padded: '+ (code || '······') +' right now.'],
            ['6 · Verify','Server recomputes for C−1, C, C+1 and burns accepted counters — replay within a window fails.'],
          ].map(([t, d]) => (
            <li key={t} className="flex gap-3"><span className="w-7 h-7 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 grid place-items-center text-xs font-extrabold shrink-0 mt-0.5">{t[0]}</span><p className="text-sm leading-relaxed"><strong>{t.slice(4)}.</strong> <span className="text-inksoft">{d}</span></p></li>
          ))}
        </ol>
        <div className="mt-5 rounded-2xl bg-ivory border border-line p-4 font-mono text-[12px] leading-relaxed text-inksoft overflow-x-auto whitespace-nowrap">
          TOTP(K, T) = Truncate(HMAC-SHA1(K, ⌊T/30⌋)) mod 10<sup>6</sup>
        </div>
        <p className="text-[13px] text-inksoft mt-4 leading-relaxed">HOTP (RFC 4226) increments a counter instead of reading a clock; TOTP (RFC 6238) trades sync for convenience. SMS codes, authenticator apps and hardware tokens are all flavours of this one construction — passkeys replace it entirely (Chapter 26).</p>
      </div>
    </div>
  );
}
