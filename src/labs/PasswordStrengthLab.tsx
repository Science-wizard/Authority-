import { useMemo, useState } from 'react';
import { Eye, EyeOff, ShieldAlert, Repeat, CalendarDays, Keyboard, BookOpen } from 'lucide-react';
import { sci, crackTime } from '../utils/crypto';

const COMMON = ['123456','password','123456789','qwerty','letmein','admin','welcome','monkey','dragon','football','iloveyou','sunshine','master','shadow','superman','batman','trustno1','hunter2','summer2024','winter2026'];

function analyse(pw: string) {
  if (!pw) return null;
  let pool = 0; const cats: string[] = [];
  if (/[a-z]/.test(pw)) { pool += 26; cats.push('lowercase'); }
  if (/[A-Z]/.test(pw)) { pool += 26; cats.push('uppercase'); }
  if (/[0-9]/.test(pw)) { pool += 10; cats.push('digits'); }
  if (/[^A-Za-z0-9]/.test(pw)) { pool += 33; cats.push('symbols'); }
  const entropy = pool ? pw.length * Math.log2(pool) : 0;
  const space = Math.pow(pool || 1, pw.length);
  const issues: { icon: any; text: string }[] = [];
  const low = pw.toLowerCase();
  if (COMMON.some((c) => low.includes(c) || c.includes(low)) || low.replace(/0/g,'o').replace(/1/g,'i').replace(/@/g,'a') === 'password') issues.push({ icon: BookOpen, text: 'Matches a common / dictionary pattern — guessed in the first millions of attempts.' });
  if (/19|20\d\d/.test(pw)) issues.push({ icon: CalendarDays, text: 'Contains a year — attackers append years to words systematically.' });
  if (/(.)\1\1/.test(pw)) issues.push({ icon: Repeat, text: 'Repeated characters (“aaa”) shrink the real search space.' });
  if (/abc|bcd|qwerty|asdf|zxcv|123|234/.test(low)) issues.push({ icon: Keyboard, text: 'Keyboard walk or sequence (“abc”, “qwerty”) — early in every guess list.' });
  if (pw.length < 8) issues.push({ icon: ShieldAlert, text: 'Under 8 characters — length is the strongest lever you control.' });
  if (/^(19|20)\d\d/.test(pw) || /(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i.test(pw)) issues.push({ icon: CalendarDays, text: 'Looks like a date — a favourite human pattern attackers try early.' });
  return { pool, cats, entropy, space, issues, len: pw.length };
}

export default function PasswordStrengthLab() {
  const [pw, setPw] = useState('correct-horse-battery');
  const [show, setShow] = useState(false);
  const [reused, setReused] = useState(false);
  const a = useMemo(() => analyse(pw), [pw]);
  const score = a ? Math.min(100, Math.round((a.entropy / 90) * 100)) : 0;
  return (
    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
      <div className="card p-6 sm:p-8">
        <p className="eyebrow text-coral">Lab 01 · Runs only in your browser</p>
        <h3 className="font-display text-2xl sm:text-3xl font-semibold mt-2">Password Strength Explorer</h3>
        <p className="text-sm text-inksoft mt-2 leading-relaxed">Type a <strong>hypothetical</strong> password. Nothing is transmitted or stored — this analysis is purely local, and no score means “absolutely secure”: reuse and breaches matter as much as entropy.</p>
        <div className="mt-5 relative">
          <input type={show ? 'text' : 'password'} value={pw} onChange={(e) => setPw(e.target.value.slice(0, 64))} className="input pr-12 font-mono" placeholder="Try a hypothetical password…" aria-label="Hypothetical password" autoComplete="off" />
          <button onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 grid place-items-center rounded-full hover:bg-ivory" aria-label="Toggle visibility">{show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {['123456','P@ssw0rd!','Tr0ub4dor&3','correct-horse-battery-staple','x7$kQ9!mZ2#pL9$vR'].map((s) => (
            <button key={s} onClick={() => setPw(s)} className="chip bg-white hover:border-ink/40 font-mono text-[11px]">{s}</button>
          ))}
        </div>
        <label className="mt-5 flex items-start gap-3 bg-[#FFF7ED] border border-orange-100 rounded-2xl p-4 cursor-pointer">
          <input type="checkbox" checked={reused} onChange={(e) => setReused(e.target.checked)} className="mt-0.5 w-4 h-4 accent-orange-500" />
          <span className="text-sm"><strong>I reuse this password on other sites.</strong><span className="block text-inksoft text-[13px] mt-0.5">Reuse turns any other site’s breach into a key for this account — see Credential Stuffing (Chapter 7).</span></span>
        </label>
        {reused && <p className="mt-3 text-sm font-bold text-orange-700 bg-orange-50 border border-orange-200 rounded-2xl px-4 py-3">⚠ Reuse detected (in this simulation): a breach elsewhere would hand attackers this exact password here. Uniqueness beats strength.</p>}
      </div>

      <div className="card p-6 sm:p-8">
        {a ? (
          <>
            <div className="flex items-end justify-between gap-4">
              <div><p className="text-xs font-bold text-inksoft uppercase tracking-wider">Theoretical entropy</p><p className="font-display text-5xl font-semibold mt-1">{a.entropy.toFixed(0)}<span className="text-xl text-inksoft"> bits</span></p></div>
              <div className="text-right"><p className="text-xs font-bold text-inksoft uppercase tracking-wider">Length</p><p className="font-display text-3xl font-semibold">{a.len}</p></div>
            </div>
            <div className="h-3 rounded-full bg-line overflow-hidden mt-4"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${score}%`, background: score < 35 ? '#FF5A3C' : score < 65 ? '#F59E0B' : 'linear-gradient(90deg,#059669,#0EA5E9)' }} /></div>
            <div className="grid grid-cols-2 gap-3 mt-5 text-sm">
              <div className="rounded-2xl bg-ivory border border-line p-3.5"><p className="text-[11px] font-bold text-inksoft uppercase tracking-wider">Character pool</p><p className="font-bold mt-1">{a.pool} <span className="font-medium text-inksoft">({a.cats.join(' + ') || '—'})</span></p></div>
              <div className="rounded-2xl bg-ivory border border-line p-3.5"><p className="text-[11px] font-bold text-inksoft uppercase tracking-wider">Search space</p><p className="font-bold mt-1 font-mono text-[13px]">{sci(a.space)}</p></div>
              <div className="rounded-2xl bg-ivory border border-line p-3.5"><p className="text-[11px] font-bold text-inksoft uppercase tracking-wider">Online throttled*</p><p className="font-bold mt-1">{crackTime(10, a.space)}</p><p className="text-[11px] text-inksoft">~10 guesses/sec with rate limits</p></div>
              <div className="rounded-2xl bg-ivory border border-line p-3.5"><p className="text-[11px] font-bold text-inksoft uppercase tracking-wider">Offline vs fast hash*</p><p className="font-bold mt-1">{crackTime(1e10, a.space)}</p><p className="text-[11px] text-inksoft">GPU rig vs SHA-256-class hash</p></div>
            </div>
            {a.issues.length ? (
              <ul className="mt-5 space-y-2.5">{a.issues.map((i, idx) => { const Icon = i.icon; return <li key={idx} className="flex gap-2.5 text-sm bg-rose-50 border border-rose-100 rounded-2xl px-3.5 py-2.5"><Icon className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" /><span>{i.text}</span></li>; })}</ul>
            ) : <p className="mt-5 text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-2xl px-4 py-3">✓ No obvious patterns detected. Still: make it unique, store it in a manager, and add MFA.</p>}
            <p className="text-[11px] text-inksoft mt-4 leading-relaxed">*Average-case estimates over the theoretical space. Human-patterned passwords fall far faster in practice — which is why breached-password screening matters more than any score shown here.</p>
          </>
        ) : <p className="text-inksoft text-sm">Enter a hypothetical password to see its length, pool, entropy and pattern warnings.</p>}
      </div>
    </div>
  );
}
