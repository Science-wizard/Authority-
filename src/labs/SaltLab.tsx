import { useEffect, useState } from 'react';
import { RefreshCw, Sparkles } from 'lucide-react';
import { sha256Hex } from '../utils/crypto';

const randSalt = () => [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, '0')).join('');

export default function SaltLab() {
  const [pw, setPw] = useState('sunset42');
  const [users, setUsers] = useState<{ name: string; salt: string; hash: string }[]>([]);
  const [plain, setPlain] = useState('');
  useEffect(() => { sha256Hex(pw).then(setPlain); }, [pw]);
  const generate = async () => {
    const names = ['Amara', 'Ben', 'Chloe', 'Dev'];
    const rows = [];
    for (const name of names) {
      const salt = randSalt();
      const hash = await sha256Hex(salt + ':' + pw);
      rows.push({ name, salt, hash });
    }
    setUsers(rows);
  };
  useEffect(() => { generate(); }, []);
  return (
    <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-6">
      <div className="card p-6 sm:p-8">
        <p className="eyebrow text-violet2">Lab 03 · Simplified model</p>
        <h3 className="font-display text-2xl sm:text-3xl font-semibold mt-2">Salt Visualization</h3>
        <p className="text-sm text-inksoft mt-2 leading-relaxed">Four fictional users share the <strong>exact same password</strong>. Unsalted, they share one hash — one crack reveals all four. Salted uniquely, every stored hash differs. (Simplified SHA-256 model for teaching; production uses Argon2id — Chapter 15.)</p>
        <label className="block mt-5 text-xs font-bold uppercase tracking-wider text-inksoft">Shared fictional password</label>
        <input value={pw} onChange={(e) => { setPw(e.target.value); }} onBlur={generate} className="input mt-2 font-mono" aria-label="Shared fictional password" />
        <button onClick={generate} className="btn-primary mt-4 !py-3"><RefreshCw className="w-4 h-4" /> Regenerate salts</button>
        <div className="mt-5 rounded-2xl bg-rose-50 border border-rose-100 p-4">
          <p className="text-[11px] font-bold text-rose-600 uppercase tracking-wider">Without salt — identical for all four users</p>
          <p className="font-mono text-[12px] break-all mt-1.5 text-rose-800">{plain.slice(0, 48)}…</p>
        </div>
      </div>
      <div className="card p-6 sm:p-8 overflow-hidden">
        <p className="eyebrow text-emerald2 flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5" /> With a unique random salt per user</p>
        <div className="mt-4 space-y-3">
          {users.map((u) => (
            <div key={u.name} className="rounded-2xl border border-line bg-ivory p-4">
              <div className="flex flex-wrap items-center gap-2 justify-between">
                <p className="font-bold text-sm">{u.name}</p>
                <p className="font-mono text-[11px] text-inksoft">salt <span className="text-violet-700 font-bold">{u.salt}</span></p>
              </div>
              <p className="font-mono text-[11px] sm:text-xs break-all mt-1.5 text-inksoft">SHA256(salt:pw) = <span className="text-ink">{u.hash.slice(0, 40)}…</span></p>
            </div>
          ))}
        </div>
        <p className="text-sm text-inksoft leading-relaxed mt-5">Rainbow tables precompute unsalted hashes once and crack everyone at once. Unique salts force attackers to start over <strong className="text-ink">per user</strong> — and reveal nothing about who shares a password. A <strong className="text-ink">pepper</strong> (Chapter 14) adds a separate server secret on top.</p>
      </div>
    </div>
  );
}
