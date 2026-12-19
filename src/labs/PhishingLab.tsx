import { useState } from 'react';
import { Lock, AlertTriangle, CheckCircle2, XCircle, Trophy } from 'lucide-react';

interface Scenario {
  id: string; title: string; kind: string; from: string; subject: string; body: string; url: string;
  question: string; options: string[]; answer: number; explain: string;
}
const SCEN: Scenario[] = [
  { id:'p1', title:'The urgent password reset', kind:'Email phishing', from:'security@rnicrosoft-support.com', subject:'URGENT: Verify your account in 24h or it will be closed', body:'Dear customer, unusual activity detected. Confirm your password immediately to keep access.', url:'https://rnicrosoft-support.com/verify', question:'What is the strongest red flag here?', options:['The email is polite','Lookalike sender domain “rnicrosoft-support.com” (rn ≠ m) + manufactured urgency','It mentions unusual activity','It arrived in the morning'], answer:1, explain:'The registered domain is a lookalike (rnicrosoft, not microsoft) and the deadline threat is manufactured. Always open the real app/site yourself rather than following the link.' },
  { id:'p2', title:'The perfect clone', kind:'Fake login page', from:'(you clicked a search ad)', subject:'Sign in to view your document', body:'A pixel-perfect login page — real logo, real branding, fake domain.', url:'https://accounts.google-secure-login.example/signin', question:'The page looks flawless. What exposes it?', options:['The logo is slightly blurry','The domain is accounts.google-secure-login.example — not google.com','It asks for a password','Passwords should never be typed'], answer:1, explain:'Visual polish is free to copy; the registered domain is not. Subdomains trick (“google-secure-login”) vanish when you read the registrable domain (google-secure-login.example).' },
  { id:'p3', title:'The helpful text message', kind:'Smishing', from:'+1 (555) 01-4471', subject:'Your parcel is held', body:'“Package held at depot. Pay the £1.99 redelivery fee: bit.ly/parcel-hold-9f2”', url:'https://bit.ly/parcel-hold-9f2', question:'Why is this suspicious?', options:['It is about a parcel','Shortened unknown link + small payment lure causing urgency','It came by SMS','The fee is small'], answer:1, explain:'Smishing hides the destination behind a shortener and lures a tiny payment (which harvests card details). Open the carrier’s real app/site directly.' },
  { id:'p4', title:'The MFA prompt you didn’t trigger', kind:'MFA fatigue', from:'Authenticator push', subject:'Approve sign-in?', body:'You receive Approve/Deny pushes repeatedly at 2 a.m. — you didn’t sign in anywhere.', url:'—', question:'Correct response?', options:['Tap Approve to stop the spam','Deny, then change password + review sessions (someone has your password)','Ignore and go to sleep','Reply to the push'], answer:1, explain:'Repeated pushes after a password leak are MFA fatigue (Chapter 23). Deny, assume the password is compromised, change it, revoke sessions, enable number-matching/passkeys.' },
  { id:'p5', title:'The padlock that lies', kind:'Lookalike domain', from:'Ad · “Bank login”', subject:'HTTPS secured sign-in', body:'The address bar shows a padlock and “https” — and the domain bank-secure-login.com.', url:'https://bank-secure-login.com/login', question:'The padlock is present. Is it safe?', options:['Yes — HTTPS means legitimate','No — any domain can get a certificate; bank-secure-login.com is not your bank','Only if the page load is fast','Padlocks never matter'], answer:1, explain:'HTTPS proves you encrypted a connection to whoever owns that domain — phishing sites get certificates too. The registrable domain must be exactly your bank’s.' },
  { id:'p6', title:'The executive voice note', kind:'Vishing', from:'“CFO’s office” call', subject:'Read me the code IT just sent', body:'A convincing voice asks you to read out the verification code “to restore email access”.', url:'—', question:'What is happening?', options:['Normal IT support','Vishing: the caller already has your password and needs your one-time code live','A training exercise','The code is meant to be shared'], answer:1, explain:'One-time codes are never read aloud to callers. Hanging up and calling the known IT number back is the defence — see Chapter 8 (vishing safeguards).' },
] as Scenario[];

export default function PhishingLab() {
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [current, setCurrent] = useState(0);
  const s = SCEN[current];
  const chosen = picked[s.id];
  const score = SCEN.filter((x) => picked[x.id] === x.answer).length;
  const pick = (i: number) => setPicked((p) => ({ ...p, [s.id]: i }));
  return (
    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
      <div className="card overflow-hidden">
        <div className="bg-ivory border-b border-line px-5 py-3 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" /><span className="w-2.5 h-2.5 rounded-full bg-amber-400" /><span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 font-mono text-[11px] bg-white border border-line rounded-lg px-3 py-1.5 flex items-center gap-1.5 truncate"><Lock className="w-3 h-3 text-emerald-600 shrink-0" />{s.url}</span>
        </div>
        <div className="p-6 sm:p-8">
          <span className="chip bg-rose-50 text-rose-700 border-rose-100">{s.kind} · fictional example</span>
          <h3 className="font-display text-2xl font-semibold mt-3">{s.title}</h3>
          <dl className="mt-4 space-y-1.5 text-sm">
            <div className="flex gap-2"><dt className="font-bold w-16 shrink-0 text-inksoft">From</dt><dd className="font-mono text-[13px] break-all">{s.from}</dd></div>
            <div className="flex gap-2"><dt className="font-bold w-16 shrink-0 text-inksoft">Subject</dt><dd className="font-semibold">{s.subject}</dd></div>
          </dl>
          <p className="mt-4 rounded-2xl bg-[#FFF7ED] border border-orange-100 px-4 py-3.5 text-sm leading-relaxed italic text-ink/80">“{s.body}”</p>
          <p className="mt-4 text-[12px] font-bold uppercase tracking-wider text-inksoft flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5 text-amber-500" /> {s.question} — no credentials are ever collected here.</p>
        </div>
      </div>
      <div className="card p-6 sm:p-8 flex flex-col">
        <div className="flex items-center justify-between">
          <p className="eyebrow text-coral">Lab 07 · Phishing awareness</p>
          <span className="chip bg-white"><Trophy className="w-3.5 h-3.5 text-amber-500" /> {score}/{SCEN.length}</span>
        </div>
        <div className="flex gap-1.5 mt-4">{SCEN.map((x, i) => <button key={x.id} onClick={() => setCurrent(i)} aria-label={`Scenario ${i + 1}`} className={`h-2 rounded-full flex-1 transition-all ${i === current ? 'bg-coral' : picked[x.id] !== undefined ? (picked[x.id] === x.answer ? 'bg-emerald-400' : 'bg-rose-300') : 'bg-line'}`} />)}</div>
        <div className="space-y-2.5 mt-5">
          {s.options.map((o, i) => {
            const isChosen = chosen === i; const isRight = i === s.answer;
            return (
              <button key={i} onClick={() => pick(i)} className={`w-full text-left rounded-2xl border px-4 py-3.5 text-sm font-semibold transition flex gap-2.5 items-start ${isChosen ? (isRight ? 'bg-emerald-50 border-emerald-300' : 'bg-rose-50 border-rose-300') : 'bg-white border-line hover:border-ink/30'}`}>
                {chosen !== undefined ? (isRight ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" /> : isChosen ? <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" /> : <span className="w-4 h-4 rounded-full border border-line shrink-0 mt-0.5" />) : <span className="w-5 h-5 rounded-full bg-ivory border border-line grid place-items-center text-[11px] font-extrabold shrink-0">{String.fromCharCode(65 + i)}</span>}
                <span>{o}</span>
              </button>
            );
          })}
        </div>
        {chosen !== undefined && <p className={`mt-4 rounded-2xl border px-4 py-3.5 text-sm leading-relaxed ${chosen === s.answer ? 'bg-emerald-50 border-emerald-100 text-emerald-900' : 'bg-amber-50 border-amber-100 text-amber-900'}`}><strong>{chosen === s.answer ? 'Correct. ' : 'Not quite. '}</strong>{s.explain}</p>}
        <div className="flex gap-3 mt-auto pt-6">
          <button disabled={current === 0} onClick={() => setCurrent(current - 1)} className="btn-ghost !py-2.5 !px-4 disabled:opacity-40">← Prev</button>
          <button disabled={current === SCEN.length - 1} onClick={() => setCurrent(current + 1)} className="btn-primary !py-2.5 !px-5 disabled:opacity-40 ml-auto">Next scenario →</button>
        </div>
        {Object.keys(picked).length === SCEN.length && <p className="mt-4 text-center font-display text-lg">You scored {score} of {SCEN.length} — {score >= 5 ? 'sharp-eyed. Passkeys make it moot anyway.' : 'review the explanations above, then retry the misses.'}</p>}
      </div>
    </div>
  );
}
