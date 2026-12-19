import { useMemo, useState } from 'react';
import { User, Globe, Lock, Server, ShieldCheck, KeyRound, Smartphone, Fingerprint, ArrowRight, Building2, Mail, Landmark, TriangleAlert } from 'lucide-react';
import { sci, crackTime } from '../utils/crypto';

function Flow({ items }: { items: { Icon: any; label: string; sub: string; color: string }[] }) {
  return (
    <div className="flex items-stretch gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-2">
      {items.map((it, i) => { const Icon = it.Icon; return (
        <div key={it.label} className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="bg-paper border border-line rounded-2xl px-3.5 py-3 text-center min-w-[104px] shadow-card">
            <span className="w-9 h-9 mx-auto rounded-xl grid place-items-center" style={{ background: it.color + '1A', color: it.color }}><Icon className="w-4.5 h-4.5" /></span>
            <p className="text-[11px] font-extrabold mt-1.5 leading-tight">{it.label}</p>
            <p className="text-[10px] text-inksoft leading-tight mt-0.5">{it.sub}</p>
          </div>
          {i < items.length - 1 && <ArrowRight className="w-4 h-4 text-inksoft/60 shrink-0" />}
        </div>
      ); })}
    </div>
  );
}

export function BruteForceSim() {
  const [len, setLen] = useState(10);
  const [pool, setPool] = useState(26);
  const space = useMemo(() => Math.pow(pool, len), [len, pool]);
  const entropy = len * Math.log2(pool);
  return (
    <div className="card p-6">
      <p className="eyebrow text-coral">Interactive · Brute-force complexity simulator</p>
      <p className="text-sm text-inksoft mt-1.5">Drag the hypotheticals. This is theory-of-search-space only — no guessing against any real system.</p>
      <div className="grid sm:grid-cols-2 gap-6 mt-5">
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-inksoft flex justify-between">Password length <span className="text-ink">{len} chars</span></label>
          <input type="range" min={4} max={24} value={len} onChange={(e) => setLen(+e.target.value)} className="w-full mt-2.5" aria-label="Password length" />
          <label className="text-xs font-bold uppercase tracking-wider text-inksoft flex justify-between mt-5">Character pool <span className="text-ink">{pool} ({pool === 26 ? 'lowercase' : pool === 52 ? 'letters' : pool === 62 ? 'alphanumeric' : 'printable'})</span></label>
          <input type="range" min={10} max={95} step={1} value={pool} onChange={(e) => setPool(+e.target.value)} className="w-full mt-2.5" aria-label="Character pool size" />
          <div className="flex gap-2 mt-4 flex-wrap">
            {[['26 lower', 26], ['52 letters', 52], ['62 alnum', 62], ['95 printable', 95]].map(([l, v]) => (
              <button key={l as string} onClick={() => setPool(v as number)} className={`chip font-mono text-[11px] ${pool === v ? 'bg-ink text-white border-ink' : 'bg-white'}`}>{l}</button>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-ink text-white p-5">
          <p className="text-[10px] font-extrabold tracking-[0.2em] text-white/50 uppercase">Search space = pool<sup>length</sup></p>
          <p className="font-mono font-bold text-xl sm:text-2xl mt-2 break-all">{sci(space)} candidates</p>
          <p className="text-sm text-white/70 mt-1">≈ {entropy.toFixed(1)} bits of theoretical entropy</p>
          <div className="grid grid-cols-2 gap-3 mt-4 text-[13px]">
            <div className="bg-white/10 rounded-xl p-3"><p className="text-white/50 text-[10px] font-bold uppercase tracking-wider">Online (throttled)</p><p className="font-bold mt-0.5">{crackTime(10, space)}</p></div>
            <div className="bg-white/10 rounded-xl p-3"><p className="text-white/50 text-[10px] font-bold uppercase tracking-wider">Offline GPU*</p><p className="font-bold mt-0.5">{crackTime(1e10, space)}</p></div>
          </div>
          <p className="text-[11px] text-white/40 mt-3 leading-relaxed">*Average-case (half-space) against a fast hash. Argon2id slows the offline number by ~6 orders of magnitude; throttling owns the online one.</p>
        </div>
      </div>
    </div>
  );
}

export default function ChapterDiagram({ id }: { id: string }) {
  if (id === 'brute-force') return <BruteForceSim />;
  if (id === 'how-auth-works') return (
    <div className="card p-6">
      <p className="eyebrow text-electric">Visualize · The authentication lifecycle</p>
      <Flow items={[
        { Icon: User, label: 'User', sub: 'types credentials', color: '#2563EB' },
        { Icon: Globe, label: 'Browser', sub: 'builds request', color: '#0891B2' },
        { Icon: Lock, label: 'HTTPS / TLS', sub: 'encrypts + authenticates server', color: '#059669' },
        { Icon: Server, label: 'Auth server', sub: 'hashes & compares', color: '#7C3AED' },
        { Icon: ShieldCheck, label: 'Session issued', sub: 'cookie set, HttpOnly', color: '#9333EA' },
      ]} />
      <p className="text-sm text-inksoft leading-relaxed mt-2">Each hop has its own failure mode: phishing at the browser, MitM on the channel, weak hashing at the server, fixation/hijacking at the session. Defence in depth means hardening every arrow, not just the password.</p>
    </div>
  );
  if (id === 'stuffing') return (
    <div className="card p-6">
      <p className="eyebrow text-coral">Visualize · One breach → cascade (fictional)</p>
      <Flow items={[
        { Icon: TriangleAlert, label: 'Forum breach', sub: 'emails + passwords leak', color: '#FF5A3C' },
        { Icon: Mail, label: 'Your email', sub: 'same password replayed', color: '#F59E0B' },
        { Icon: KeyRound, label: 'Password reset', sub: '“forgot password” everywhere', color: '#7C3AED' },
        { Icon: Landmark, label: 'Bank account', sub: 'reset via compromised inbox', color: '#059669' },
      ]} />
      <p className="text-sm text-inksoft leading-relaxed mt-2">Email is the master key because resets flow through it. Unique passwords + MFA break the chain at the first replay.</p>
    </div>
  );
  if (id === 'mitm') return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="card p-5 !border-rose-200">
        <p className="font-bold text-rose-600 text-sm uppercase tracking-wide">HTTP — insecure</p>
        <div className="flex items-center gap-2 mt-3 font-mono text-[12px] flex-wrap"><span className="chip bg-white">Browser</span>→<span className="chip bg-rose-600 text-white border-rose-600">Attacker reads/edits</span>→<span className="chip bg-white">Server</span></div>
        <p className="text-sm text-inksoft mt-3 leading-relaxed">Passwords and session cookies travel in plaintext. Anyone on the path can read or modify them.</p>
      </div>
      <div className="card p-5 !border-emerald-200">
        <p className="font-bold text-emerald-600 text-sm uppercase tracking-wide">HTTPS — protected</p>
        <div className="flex items-center gap-2 mt-3 font-mono text-[12px] flex-wrap"><span className="chip bg-white">Browser</span>→<span className="chip bg-emerald-600 text-white border-emerald-600">Encrypted 🔒 + cert verified</span>→<span className="chip bg-white">Server</span></div>
        <p className="text-sm text-inksoft mt-3 leading-relaxed">TLS authenticates the server by certificate and encrypts content with forward-secret keys — a MitM gets ciphertext and a warning.</p>
      </div>
    </div>
  );
  if (id === 'otp' || id === 'authenticator-apps') return (
    <div className="card p-6">
      <p className="eyebrow text-emerald2">Visualize · TOTP pipeline</p>
      <Flow items={[
        { Icon: KeyRound, label: 'Shared secret S', sub: 'provisioned by QR', color: '#059669' },
        { Icon: Smartphone, label: 'Counter C', sub: '⌊time ÷ 30⌋', color: '#0891B2' },
        { Icon: Lock, label: 'HMAC-SHA1', sub: 'HMAC(S, C)', color: '#7C3AED' },
        { Icon: ShieldCheck, label: '6-digit code', sub: 'truncate mod 10⁶', color: '#9333EA' },
      ]} />
      <p className="text-sm text-inksoft mt-2">Both devices compute independently — the code itself is proof of seed possession. Live version in the TOTP Lab.</p>
    </div>
  );
  if (id === 'fido2' || id === 'passkeys' || id === 'passwordless' || id === 'hardware-keys') return (
    <div className="card p-6">
      <p className="eyebrow text-purple2">Visualize · WebAuthn ceremony</p>
      <Flow items={[
        { Icon: Building2, label: 'Relying party', sub: 'sends fresh challenge', color: '#0891B2' },
        { Icon: Globe, label: 'Browser', sub: 'binds real origin / RP ID', color: '#2563EB' },
        { Icon: Fingerprint, label: 'Authenticator', sub: 'presence + verification, signs', color: '#9333EA' },
        { Icon: ShieldCheck, label: 'Server verifies', sub: 'signature vs stored public key', color: '#059669' },
      ]} />
      <p className="text-sm text-inksoft mt-2">A phishing clone gets a signature scoped to its own origin — cryptographically useless on the real site. That is phishing resistance by construction.</p>
    </div>
  );
  if (id === 'enterprise') return (
    <div className="card p-6">
      <p className="eyebrow text-cyan2">Visualize · Federation & tokens</p>
      <Flow items={[
        { Icon: User, label: 'User', sub: 'signs in once (SSO)', color: '#0891B2' },
        { Icon: ShieldCheck, label: 'Identity provider', sub: 'MFA + risk checks, issues tokens', color: '#7C3AED' },
        { Icon: KeyRound, label: 'ID + access tokens', sub: 'OIDC identity · OAuth scoped access', color: '#059669' },
        { Icon: Building2, label: 'Apps verify', sub: 'signature, expiry, audience', color: '#2563EB' },
      ]} />
    </div>
  );
  return (
    <div className="card p-6">
      <p className="eyebrow text-violet2">Visualize · The three factor families</p>
      <div className="grid sm:grid-cols-3 gap-3 mt-4">
        {[
          { Icon: KeyRound, t: 'Something you know', d: 'Password, PIN, passphrase', c: '#2563EB' },
          { Icon: Smartphone, t: 'Something you have', d: 'Phone, security key, authenticator', c: '#059669' },
          { Icon: Fingerprint, t: 'Something you are', d: 'Fingerprint, face, iris', c: '#9333EA' },
        ].map(({ Icon, t, d, c }) => (
          <div key={t} className="rounded-2xl border border-line bg-ivory p-4 text-center">
            <span className="w-11 h-11 mx-auto rounded-2xl grid place-items-center" style={{ background: c + '1A', color: c }}><Icon className="w-5 h-5" /></span>
            <p className="font-bold text-sm mt-2.5">{t}</p><p className="text-[13px] text-inksoft mt-0.5">{d}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-inksoft mt-4 leading-relaxed">MFA works only when factors are <strong className="text-ink">independent</strong> — two passwords are still one category. Chapter 17 develops the test.</p>
    </div>
  );
}
