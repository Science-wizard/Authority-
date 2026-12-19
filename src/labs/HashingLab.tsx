import { useEffect, useState } from 'react';
import { Zap, MousePointerClick } from 'lucide-react';
import { sha256Hex } from '../utils/crypto';

function bitsDiff(a: string, b: string) {
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    let x = parseInt(a[i], 16) ^ parseInt(b[i], 16);
    while (x) { diff += x & 1; x >>= 1; }
  }
  return diff;
}
export default function HashingLab() {
  const [input, setInput] = useState('Authority');
  const [hash, setHash] = useState('');
  const [mutatedHash, setMutatedHash] = useState('');
  useEffect(() => { sha256Hex(input).then(setHash); }, [input]);
  useEffect(() => { if (input) sha256Hex(input.slice(0, -1) + (input.slice(-1) === 'x' ? 'y' : 'x')).then(setMutatedHash); }, [input]);
  const muted = input ? input.slice(0, -1) + (input.slice(-1) === 'x' ? 'y' : 'x') : '';
  const diff = hash && mutatedHash ? bitsDiff(hash, mutatedHash) : 0;
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="card p-6 sm:p-8">
        <p className="eyebrow text-violet2">Lab 02 · Web Crypto API</p>
        <h3 className="font-display text-2xl sm:text-3xl font-semibold mt-2">Hashing Playground</h3>
        <p className="text-sm text-inksoft mt-2 leading-relaxed">Type any educational string. Its SHA-256 fingerprint is computed locally with the Web Crypto API. Then flip one character and watch the avalanche.</p>
        <input value={input} onChange={(e) => setInput(e.target.value.slice(0, 80))} className="input mt-5 font-mono" placeholder="Enter an educational sample string…" aria-label="Sample string to hash" />
        <div className="mt-4 rounded-2xl bg-ink text-emerald-300 p-4 overflow-hidden">
          <p className="text-[10px] font-bold tracking-[0.18em] text-white/40 uppercase mb-1.5">SHA-256(input)</p>
          <p className="font-mono text-[12px] sm:text-[13px] break-all leading-relaxed">{hash || '…'}</p>
        </div>
        <button onClick={() => setInput(muted || 'Authorityx')} className="btn-primary mt-5 !py-3"><MousePointerClick className="w-4 h-4" /> Flip the last character</button>
        <p className="text-xs text-inksoft mt-3">“{input}” → “{muted}” — one character differs; every output bit is (on average) a coin flip.</p>
      </div>
      <div className="card p-6 sm:p-8">
        <p className="eyebrow text-coral flex items-center gap-1.5"><Zap className="w-3.5 h-3.5" /> Avalanche effect</p>
        <div className="mt-4 rounded-2xl bg-[#FFF1ED] border border-orange-100 p-4 overflow-hidden">
          <p className="text-[10px] font-bold tracking-[0.18em] text-inksoft uppercase mb-1.5">Mutated: “{muted}”</p>
          <p className="font-mono text-[12px] sm:text-[13px] break-all leading-relaxed text-rose-700">{mutatedHash || '…'}</p>
        </div>
        <div className="grid grid-cols-3 gap-3 mt-5 text-center">
          <div className="rounded-2xl border border-line bg-ivory p-3.5"><p className="font-display text-2xl font-semibold">{diff}<span className="text-sm text-inksoft">/256</span></p><p className="text-[11px] font-bold text-inksoft uppercase tracking-wide mt-0.5">bits flipped</p></div>
          <div className="rounded-2xl border border-line bg-ivory p-3.5"><p className="font-display text-2xl font-semibold">{hash ? Math.round((diff / 256) * 100) : 0}%</p><p className="text-[11px] font-bold text-inksoft uppercase tracking-wide mt-0.5">of output</p></div>
          <div className="rounded-2xl border border-line bg-ivory p-3.5"><p className="font-display text-2xl font-semibold">64</p><p className="text-[11px] font-bold text-inksoft uppercase tracking-wide mt-0.5">hex chars, always</p></div>
        </div>
        <ul className="mt-5 space-y-2 text-sm leading-relaxed text-inksoft list-none">
          <li><strong className="text-ink">Deterministic:</strong> same input → same hash, everywhere, forever.</li>
          <li><strong className="text-ink">One-way:</strong> you cannot recover “{input}” from its hash except by guessing.</li>
          <li><strong className="text-ink">Not encryption:</strong> hashing has no key and no decryption. Passwords need slow salted KDFs (Chapter 15), not raw SHA-256.</li>
        </ul>
      </div>
    </div>
  );
}
