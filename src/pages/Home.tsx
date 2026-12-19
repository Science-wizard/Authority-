import { motion } from 'framer-motion';
import { ArrowRight, FlaskConical, KeyRound, Smartphone, Fingerprint, ShieldCheck, Lock, Swords, Vault, Fingerprint as Fp, GraduationCap, ChevronRight, Sparkles, Eye, Timer, Hash, Bug, Fish, UserCheck, Globe, Server, KeySquare } from 'lucide-react';
import HeroVisual from '../components/HeroVisual';
import { MODULES, allChapters } from '../data/curriculum';
import { Reveal, Eyebrow, Bar } from '../components/ui';
import type { Navigate } from '../nav';
import type { ProgressApi } from '../hooks/useProgress';

const ICONS: Record<string, any> = { compass: GraduationCap, swords: Swords, vault: Vault, shield: ShieldCheck, key: KeySquare, hammer: ShieldCheck };

export default function Home({ navigate, prog }: { navigate: Navigate; prog: ProgressApi }) {
  const go = (r: any) => { navigate(r); window.scrollTo({ top: 0 }); };
  const total = 30; const done = prog.state.completed.length;
  const pct = Math.round((done / total) * 100);
  return (
    <main>
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden pt-[104px] pb-16">
        <div className="absolute -top-32 -right-40 w-[560px] h-[560px] rounded-full bg-gradient-to-br from-violet-300/40 via-pink-200/30 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute top-64 -left-48 w-[480px] h-[480px] rounded-full bg-gradient-to-tr from-sky-200/50 to-transparent blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <span className="chip bg-white shadow-card"><span className="w-2 h-2 rounded-full bg-emerald-500 pulse-soft" /> Interactive course · 30 chapters · 7 labs</span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08 }} className="h-display text-[44px] sm:text-[64px] lg:text-[72px] mt-6">
                Your Digital Identity.<br /><span className="italic bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-500 bg-clip-text text-transparent">Your First Line</span><br />of Defense.
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.16 }} className="text-lg text-inksoft leading-relaxed mt-6 max-w-xl">
                Discover the science behind passwords, authentication attacks, cryptographic protection, and the technologies securing billions of digital identities.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.24 }} className="flex flex-wrap gap-3 mt-8">
                <button onClick={() => go({ page: 'curriculum' })} className="btn-primary text-base !px-7 !py-4">Explore Authentication <ArrowRight className="w-4 h-4" /></button>
                <button onClick={() => go({ page: 'labs' })} className="btn-ghost text-base !px-7 !py-4"><FlaskConical className="w-4 h-4 text-violet-600" /> Enter the Security Lab</button>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex flex-wrap gap-x-8 gap-y-3 mt-10 text-sm">
                <span><strong className="font-display text-xl">30</strong> <span className="text-inksoft font-medium">chapters, beginner → advanced</span></span>
                <span><strong className="font-display text-xl">7</strong> <span className="text-inksoft font-medium">hands-on labs, 100% local</span></span>
                <span><strong className="font-display text-xl">{pct}%</strong> <span className="text-inksoft font-medium">your progress — saved on device</span></span>
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="pt-6 pb-8">
              <HeroVisual />
            </motion.div>
          </div>
        </div>
        <div className="mt-14 border-y border-line bg-paper/70 overflow-hidden">
          <div className="flex whitespace-nowrap marquee-track py-3.5 text-[13px] font-bold text-inksoft">
            {[0, 1].map((k) => <span key={k} className="flex gap-10 pr-10">{['Brute Force','Credential Stuffing','Argon2id','TOTP · RFC 6238','Passkeys','Phishing','Salts & Hashing','WebAuthn','Password Spraying','FIDO2','TLS','MFA'].map((w) => <span key={w} className="flex items-center gap-10">{w}<span className="text-violet-400">✦</span></span>)}</span>)}
          </div>
        </div>
      </section>

      {/* ---------- 1 WHAT IS AUTHENTICATION ---------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <Reveal><Eyebrow color="#2563EB">01 · Start here</Eyebrow>
          <h2 className="h-display text-4xl sm:text-5xl mt-3 max-w-3xl">What is <span className="italic text-electric">authentication</span>?</h2>
          <p className="text-lg text-inksoft leading-relaxed mt-4 max-w-3xl">Start with one question: <em className="font-display text-ink">“How does a website know that I am actually me?”</em> It identifies you, authenticates a proof, authorises your actions, then remembers you with a session — four steps, four places trust can break.</p>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5 mt-10">
          {[
            { Icon: KeyRound, t: 'Something you know', d: 'Passwords, PINs, passphrases. Memorised — and therefore phishable, guessable, reusable. Chapter 2 shows why length beats decoration.', c: '#2563EB', ch: 'password-fundamentals' },
            { Icon: Smartphone, t: 'Something you have', d: 'Phones, authenticator apps, hardware keys. Possession proven cryptographically — the TOTP Lab runs the real maths.', c: '#059669', ch: 'otp' },
            { Icon: Fingerprint, t: 'Something you are', d: 'Fingerprint, face, iris. Matched on-device to unlock a key — your biometric never becomes a server password.', c: '#9333EA', ch: 'biometrics' },
          ].map((f, i) => { const Icon = f.Icon; return (
            <Reveal key={f.t} delay={i * 0.08}>
              <button onClick={() => go({ page: 'chapter', id: f.ch })} className="card p-6 text-left w-full h-full hover:-translate-y-1.5 hover:shadow-lift transition-all duration-300 group">
                <span className="w-12 h-12 rounded-2xl grid place-items-center" style={{ background: f.c + '18', color: f.c }}><Icon className="w-5 h-5" /></span>
                <h3 className="font-display text-xl font-semibold mt-4">{f.t}</h3><p className="text-sm text-inksoft leading-relaxed mt-2">{f.d}</p>
                <span className="inline-flex items-center gap-1 text-sm font-bold mt-4" style={{ color: f.c }}>Open the chapter <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" /></span>
              </button>
            </Reveal>); })}
        </div>
        <Reveal delay={0.1}>
          <div className="mt-6 card p-6 flex flex-col md:flex-row items-center gap-5 md:gap-8">
            <div className="flex items-center gap-3 flex-wrap justify-center">{['Identify — claim who you are', 'Authenticate — prove it', 'Authorize — permit actions', 'Session — remember, briefly'].map((s, i) => <span key={s} className="flex items-center gap-3"><span className="chip bg-white !py-2 !px-4">{s}</span>{i < 3 && <ArrowRight className="w-4 h-4 text-inksoft/60" />}</span>)}</div>
            <p className="text-sm text-inksoft leading-relaxed md:border-l md:border-line md:pl-8">Cookie jars, reset emails and recovery flows all live in this chain. Chapter 1 untangles the three steps most people merge into “logging in”.</p>
          </div>
        </Reveal>
      </section>

      {/* ---------- 2 WHY IT MATTERS ---------- */}
      <section className="py-16 bg-gradient-to-b from-[#FFF3E8] to-ivory border-y border-line/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <Reveal>
              <Eyebrow color="#FF5A3C">02 · Why password security matters</Eyebrow>
              <h2 className="h-display text-4xl sm:text-5xl mt-3">Weak, reused passwords are <span className="italic text-coral">master keys</span> lying around in public.</h2>
              <p className="text-lg text-inksoft leading-relaxed mt-4">Every breach publishes passwords people reuse everywhere else. Attackers don’t need to break your strong, unique secret — they replay your weakest one. That is why uniqueness and MFA outrank clever character rules.</p>
              <button onClick={() => go({ page: 'chapter', id: 'stuffing' })} className="btn-primary mt-7 !bg-coral">See the stuffing cascade <ArrowRight className="w-4 h-4" /></button>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card p-6 sm:p-7">
                <p className="eyebrow text-coral">The cascade · fictional but factual in shape</p>
                <div className="mt-5 space-y-3">
                  {[
                    ['Horoscope-forum breach leaks 40k passwords', '#FF5A3C'],
                    ['Your email password is one of them (reused)', '#F59E0B'],
                    ['Attacker resets your streaming, then your bank', '#7C3AED'],
                    ['Unique password per site + MFA stops step 2 cold', '#059669'],
                  ].map(([t, c], i) => (
                    <motion.div key={t} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full grid place-items-center text-white text-xs font-extrabold shrink-0" style={{ background: c }}>{i + 1}</span>
                      <span className="text-sm font-semibold flex-1">{t}</span>
                      {i < 3 && <ArrowRight className="w-4 h-4 text-inksoft/50 rotate-90" />}
                    </motion.div>
                  ))}
                </div>
                <div className="mt-5 pt-4 border-t border-line"><Bar pct={87} color="#FF5A3C" /><p className="text-xs text-inksoft mt-2 font-semibold">Verizon DBIR analyses consistently attribute a large share of breaches to stolen/misused credentials — this course, all mechanisms, is built around that fact pattern.</p></div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- 3 ANATOMY OF ATTACK ---------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <Reveal><Eyebrow color="#FF5A3C">03 · Anatomy of a password attack</Eyebrow>
          <h2 className="h-display text-4xl sm:text-5xl mt-3 max-w-3xl">Nine ways in. <span className="italic text-coral">One layered defence.</span></h2>
          <p className="text-lg text-inksoft leading-relaxed mt-4 max-w-3xl">Each attacks a different link — guessing, reuse, deception, interception, the endpoint, the session. Module 2 (Chapters 4–12) dissects every one: weakness, scenario, detection, mitigation.</p>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
          {[
            { Icon: Swords, t: 'Brute force', d: 'Exhaustive search. Entropy and throttling decide the race.', id: 'brute-force', c: '#FF5A3C' },
            { Icon: Eye, t: 'Dictionary attacks', d: 'Guessing like a human: words, years, leetspeak, in likelihood order.', id: 'dictionary', c: '#F97316' },
            { Icon: Globe, t: 'Password spraying', d: 'One common password, ten thousand accounts, below lockout radar.', id: 'spraying', c: '#E11D48' },
            { Icon: Repeat2Icon, t: 'Credential stuffing', d: 'Breached pairs replayed everywhere reuse makes them valid.', id: 'stuffing', c: '#DC2626' },
            { Icon: Fish, t: 'Phishing & AiTM', d: 'Fake pages and live relays that harvest passwords, codes and sessions.', id: 'phishing', c: '#7C3AED' },
            { Icon: Bug, t: 'Keyloggers & MitM', d: 'Endpoint and network interception — why TLS and patched devices matter.', id: 'keylogging', c: '#0891B2' },
          ].map((a, i) => { const Icon = a.Icon; return (
            <Reveal key={a.t} delay={i * 0.05}>
              <button onClick={() => go({ page: 'chapter', id: a.id })} className="card p-5 w-full text-left h-full hover:-translate-y-1 hover:shadow-lift transition-all group">
                <span className="w-10 h-10 rounded-xl grid place-items-center" style={{ background: a.c + '16', color: a.c }}><Icon className="w-4.5 h-4.5" /></span>
                <h3 className="font-bold mt-3.5 flex items-center gap-1.5">{a.t}<ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition text-inksoft" /></h3>
                <p className="text-sm text-inksoft leading-relaxed mt-1">{a.d}</p>
              </button>
            </Reveal>); })}
        </div>
        <Reveal delay={0.1}>
          <button onClick={() => go({ page: 'labs', labId: 'attack' })} className="mt-6 w-full card p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-4 text-left hover:shadow-lift transition group bg-gradient-to-r from-[#FFF1ED] to-paper">
            <span className="w-12 h-12 rounded-2xl bg-coral text-white grid place-items-center shrink-0"><FlaskConical className="w-5 h-5" /></span>
            <span className="flex-1"><span className="font-display text-xl font-semibold block">Watch the defences respond</span><span className="text-sm text-inksoft">Lab 06 simulates brute force vs. throttling/lockout and spraying vs. correlation/MFA — fictional accounts, real defensive logic.</span></span>
            <span className="chip bg-ink text-white border-ink shrink-0">Open Lab 06 <ArrowRight className="w-3.5 h-3.5" /></span>
          </button>
        </Reveal>
      </section>

      {/* ---------- MODULES ---------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <Reveal><Eyebrow>The full curriculum</Eyebrow>
          <h2 className="h-display text-4xl sm:text-5xl mt-3">Six modules. <span className="italic text-violet2">Thirty chapters.</span> One question.</h2>
          <p className="font-display italic text-xl text-inksoft mt-3">How do we establish trust where we cannot see the person behind the screen?</p>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {MODULES.map((m) => {
            const Icon = ICONS[m.icon] || GraduationCap;
            const mDone = m.chapters.filter((c) => prog.state.completed.includes(c.id)).length;
            const mPct = Math.round((mDone / m.chapters.length) * 100);
            return (
              <Reveal key={m.id} delay={0.04}>
                <article className="card overflow-hidden h-full hover:-translate-y-1.5 hover:shadow-lift transition-all duration-300 flex flex-col">
                  <div className={`h-1.5 bg-gradient-to-r ${m.gradient}`} />
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <span className="w-11 h-11 rounded-2xl grid place-items-center" style={{ background: m.hex + '16', color: m.hex }}><Icon className="w-5 h-5" /></span>
                      <span className="chip" style={{ background: m.soft, color: m.hex, borderColor: m.hex + '33' }}>Module {m.num} · {m.level}</span>
                    </div>
                    <h3 className="font-display text-[22px] font-semibold leading-snug mt-4">{m.title}</h3>
                    <p className="text-sm text-inksoft leading-relaxed mt-1.5 flex-1">{m.tagline}</p>
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {m.chapters.slice(0, 3).map((c) => <span key={c.id} className="chip bg-ivory border-line !text-[11px]">Ch {c.num} · {c.title}</span>)}
                      {m.chapters.length > 3 && <span className="chip bg-ivory border-line !text-[11px]">+{m.chapters.length - 3} more</span>}
                    </div>
                    <div className="mt-5"><div className="flex justify-between text-[11px] font-bold text-inksoft mb-1.5"><span>{mDone}/{m.chapters.length} chapters</span><span>{mPct}%</span></div><Bar pct={mPct} color={m.hex} /></div>
                    <button onClick={() => go({ page: 'curriculum', moduleId: m.id })} className="inline-flex items-center gap-1.5 font-bold text-sm mt-4" style={{ color: m.hex }}>Enter module <ArrowRight className="w-4 h-4" /></button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ---------- 4 + 5 MFA / MODERN FLOW ---------- */}
      <section className="py-16 bg-gradient-to-b from-[#ECFDF5] to-ivory border-y border-line/70 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10">
            <Reveal>
              <Eyebrow color="#059669">04 · Understanding multifactor authentication</Eyebrow>
              <h2 className="h-display text-4xl sm:text-5xl mt-3">A password alone is a <span className="italic text-emerald2">single point of betrayal.</span></h2>
              <p className="text-lg text-inksoft leading-relaxed mt-4">MFA demands independent proofs. Leak the password database and attackers still face your phone-held secret; steal a one-time code and it is dead in 30 seconds. That independence — not any gadget — is the security.</p>
              <div className="grid grid-cols-3 gap-3 mt-7">
                {[['SMS codes', 'Weakest — SIM-swappable', '#F59E0B'], ['Authenticator apps', 'Strong — shared-secret TOTP', '#059669'], ['Passkeys / FIDO2', 'Strongest — origin-bound', '#9333EA']].map(([t, d, c]) => (
                  <div key={t} className="bg-paper border border-line rounded-2xl p-4"><p className="font-bold text-sm" style={{ color: c }}>{t}</p><p className="text-xs text-inksoft mt-1 leading-snug">{d}</p></div>
                ))}
              </div>
              <button onClick={() => go({ page: 'labs', labId: 'mfa' })} className="btn-primary mt-7 !bg-emerald-600">Try the MFA simulator <ArrowRight className="w-4 h-4" /></button>
            </Reveal>
            <Reveal delay={0.1}>
              <Eyebrow color="#0891B2">05 · How modern authentication works</Eyebrow>
              <h2 className="h-display text-4xl sm:text-5xl mt-3">From keystroke to <span className="italic text-cyan2">session</span>, in six hops.</h2>
              <div className="card p-5 mt-6">
                <div className="flex flex-col gap-0">
                  {[
                    { Icon: KeyRound, t: 'You type a password', d: 'or unlock a passkey with your face', c: '#2563EB' },
                    { Icon: Globe, t: 'Browser wraps it in TLS', d: 'HTTPS encrypts it; the certificate proves the server', c: '#0891B2' },
                    { Icon: Server, t: 'Server hashes & compares', d: 'Argon2id + salt — the original is never stored', c: '#7C3AED' },
                    { Icon: Smartphone, t: 'Second factor proves possession', d: 'TOTP both sides compute; or a passkey signature', c: '#059669' },
                    { Icon: ShieldCheck, t: 'Session minted', d: 'HttpOnly cookie — remembered until logout/expiry', c: '#9333EA' },
                  ].map((s, i, arr) => { const Icon = s.Icon; return (
                    <div key={s.t} className="flex gap-4">
                      <div className="flex flex-col items-center"><span className="w-11 h-11 rounded-2xl grid place-items-center shrink-0 shadow-card border border-line bg-paper" style={{ color: s.c }}><Icon className="w-5 h-5" /></span>{i < arr.length - 1 && <span className="w-px flex-1 bg-gradient-to-b from-line to-transparent my-0.5" />}</div>
                      <div className="pb-5"><p className="font-bold">{s.t}</p><p className="text-sm text-inksoft">{s.d}</p></div>
                    </div>); })}
                </div>
              </div>
              <Lock className="inline w-4 h-4 text-cyan-600 mr-1.5 -mt-0.5" /><span className="text-sm text-inksoft font-medium">Chapter 3 walks every hop — including reset & recovery, where real systems bleed.</span>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- 6 LABS PREVIEW ---------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <Reveal><Eyebrow color="#9333EA">06 · Explore interactive security labs</Eyebrow>
          <h2 className="h-display text-4xl sm:text-5xl mt-3">Don’t just read it. <span className="italic text-purple2">Break it, safely.</span></h2>
          <p className="text-lg text-inksoft mt-4 max-w-3xl leading-relaxed">Seven browser-local laboratories on fictional data. No servers, no submissions, no real credentials — ever.</p>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {LAB_CARDS.map((l, i) => { const Icon = l.Icon; return (
            <Reveal key={l.id} delay={i * 0.04}>
              <button onClick={() => go({ page: 'labs', labId: l.id })} className={`card p-5 w-full text-left h-full hover:-translate-y-1 hover:shadow-lift transition-all ${i === 0 ? 'sm:col-span-2 lg:col-span-2 bg-gradient-to-br from-ink to-[#2A1650] !text-white border-ink' : ''}`}>
                <span className="w-10 h-10 rounded-xl grid place-items-center" style={{ background: i === 0 ? '#ffffff22' : l.c + '16', color: i === 0 ? '#fff' : l.c }}><Icon className="w-4.5 h-4.5" /></span>
                <h3 className="font-bold mt-3">{l.n}. {l.t}</h3>
                <p className={`text-sm leading-relaxed mt-1 ${i === 0 ? 'text-white/70' : 'text-inksoft'}`}>{l.d}</p>
                <span className={`inline-flex items-center gap-1 text-[13px] font-bold mt-3 ${i === 0 ? 'text-emerald-300' : ''}`} style={i === 0 ? {} : { color: l.c }}>Launch lab <ArrowRight className="w-3.5 h-3.5" /></span>
              </button>
            </Reveal>); })}
        </div>
      </section>

      {/* ---------- 7 PASSWORDLESS ---------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-ink text-white p-8 sm:p-12 shadow-lift">
            <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-purple-500/30 blur-3xl" />
            <div className="absolute -left-16 -bottom-24 w-80 h-80 rounded-full bg-coral/25 blur-3xl" />
            <div className="relative grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center">
              <div>
                <Eyebrow color="#C4B5FD">07 · Learn about passwordless authentication</Eyebrow>
                <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.02] mt-3">No password to steal.<br /><span className="italic text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-orange-300">No code to phish.</span></h2>
                <p className="text-white/70 text-lg leading-relaxed mt-4 max-w-xl">Passkeys replace shared secrets with per-site key pairs: your device signs a fresh challenge, the server verifies with a public key, and a lookalike site receives nothing usable. FIDO2 and WebAuthn make it a standard, not a product.</p>
                <div className="flex flex-wrap gap-3 mt-7">
                  <button onClick={() => go({ page: 'chapter', id: 'passkeys' })} className="inline-flex items-center gap-2 rounded-full bg-white text-ink px-6 py-3.5 text-sm font-bold hover:-translate-y-0.5 transition">How passkeys work <ArrowRight className="w-4 h-4" /></button>
                  <button onClick={() => go({ page: 'chapter', id: 'fido2' })} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-bold hover:bg-white/10 transition">FIDO2 & WebAuthn deep dive</button>
                </div>
              </div>
              <div className="bg-white/8 border border-white/15 rounded-3xl p-6 backdrop-blur-sm">
                <p className="text-[11px] font-extrabold tracking-[0.2em] text-white/50 uppercase">Passkey sign-in · animated idea</p>
                {[
                  ['1', 'Server sends a random challenge'],
                  ['2', 'You glance / touch — device is unlocked'],
                  ['3', 'Device signs with a private key that never leaves it'],
                  ['4', 'Server verifies the signature. Done.'],
                ].map(([n, t]) => <div key={n} className="flex gap-3 items-center mt-3.5"><span className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-400 to-orange-400 grid place-items-center text-xs font-extrabold shrink-0">{n}</span><p className="text-sm font-medium text-white/85">{t}</p></div>)}
                <p className="text-xs text-white/50 mt-5 leading-relaxed">Nothing typed, nothing reusable, nothing to stuff. Breaches leak public keys — which are public.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------- 8 ROADMAP / JOURNEY ---------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-8">
        <Reveal className="text-center"><Eyebrow>08 · Start your learning journey</Eyebrow>
          <h2 className="h-display text-4xl sm:text-5xl mt-3">Beginner → <span className="italic text-violet2">authentication engineer.</span></h2>
          <p className="text-lg text-inksoft mt-4 max-w-2xl mx-auto leading-relaxed">A visual roadmap from “what is a password?” to designing systems that survive attackers. Each stage unlocks the next idea — chapters, labs and checks interlock.</p>
        </Reveal>
        <div className="mt-12 relative">
          <div className="hidden lg:block absolute top-7 left-[8%] right-[8%] h-1 rounded-full bg-gradient-to-r from-blue-400 via-rose-400 to-purple-500 opacity-60" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {[
              ['Beginner', 'Foundations', 'Identity, passwords, the login lifecycle', '#2563EB', 'foundations'],
              ['Explorer', 'Password Attacks', 'Guessing, stuffing, phishing, interception', '#FF5A3C', 'attacks'],
              ['Builder', 'Storage & Crypto', 'Hashing, salts, Argon2id, HMAC', '#7C3AED', 'storage'],
              ['Guardian', 'MFA', 'Factors, OTP maths, hardware keys', '#059669', 'mfa'],
              ['Pioneer', 'Passwordless', 'Passkeys, FIDO2, enterprise SSO/Zero Trust', '#0891B2', 'modern'],
              ['Engineer', 'Defensive Design', 'Secure systems, testing, OWASP practice', '#DB2777', 'defensive'],
            ].map(([lvl, t, d, c, id], i) => (
              <Reveal key={t} delay={i * 0.07}>
                <button onClick={() => go({ page: 'curriculum', moduleId: id })} className="w-full text-center group">
                  <span className="relative z-10 mx-auto w-14 h-14 rounded-full grid place-items-center text-white font-display font-bold text-lg shadow-lift group-hover:scale-110 transition" style={{ background: c }}>{i + 1}</span>
                  <span className="chip bg-white mt-4" style={{ color: c as string }}>{lvl}</span>
                  <span className="block font-display font-semibold text-lg mt-2 leading-tight">{t}</span>
                  <span className="block text-[13px] text-inksoft leading-snug mt-1">{d}</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.15}>
          <div className="mt-14 card p-8 sm:p-10 text-center bg-gradient-to-br from-paper to-[#F5F0FF]">
            <Sparkles className="w-8 h-8 text-violet-500 mx-auto" />
            <h3 className="font-display text-3xl sm:text-4xl font-semibold mt-3">Make the invisible visible.</h3>
            <p className="text-inksoft max-w-2xl mx-auto leading-relaxed mt-3">Progress, bookmarks, streaks and badges are stored only in your browser. Pick up exactly where curiosity left you — no account, ever.</p>
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              <button onClick={() => go({ page: 'chapter', id: nextChapter(prog) })} className="btn-primary !px-7 !py-4">Continue: {chapterTitle(nextChapter(prog))} <ArrowRight className="w-4 h-4" /></button>
              <button onClick={() => go({ page: 'dashboard' })} className="btn-ghost !px-7 !py-4">View dashboard</button>
            </div>
            <p className="text-xs font-bold text-inksoft mt-4">{done} of {total} chapters complete · {prog.state.labVisits.length} of 7 labs explored · {prog.state.streak.length}-day visit streak</p>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
function Repeat2Icon(props: any) { return <span {...props}>⇄</span>; }
const LAB_CARDS = [
  { id: 'strength', n: 'Lab 1', Icon: KeySquare, t: 'Password Strength Explorer', d: 'Entropy, search spaces and pattern traps — analysed locally, never transmitted. Flip reuse on and watch the verdict change.', c: '#FF5A3C' },
  { id: 'hashing', n: 'Lab 2', Icon: Hash, t: 'Hashing Playground', d: 'SHA-256 via Web Crypto. Flip one character; measure the avalanche.', c: '#7C3AED' },
  { id: 'salt', n: 'Lab 3', Icon: Sparkles, t: 'Salt Visualization', d: 'Same password, four users, four hashes. Rainbow tables defeated live.', c: '#9333EA' },
  { id: 'mfa', n: 'Lab 4', Icon: UserCheck, t: 'MFA Simulator', d: 'Two-stage fictional login with authenticator + recovery paths.', c: '#059669' },
  { id: 'totp', n: 'Lab 5', Icon: Timer, t: 'TOTP Laboratory', d: 'Real RFC 6238 HMAC maths, live counter, ±1-window verification.', c: '#0891B2' },
  { id: 'attack', n: 'Lab 6', Icon: Bug, t: 'Attack Simulator', d: 'Brute force & spraying vs throttles, lockouts, correlation, MFA.', c: '#FF5A3C' },
  { id: 'phishing', n: 'Lab 7', Icon: Fish, t: 'Phishing Awareness', d: 'Six fictional traps. Spot domains, urgency and fatigue plays.', c: '#E11D48' },
  { id: 'labs', n: 'All labs', Icon: FlaskConical, t: 'Open the full laboratory', d: 'Every simulation runs on synthetic data in your browser. Safe by construction.', c: '#18122E' },
];
function nextChapter(prog: ProgressApi): string {
  const nx = allChapters.find((c) => !prog.state.completed.includes(c.id));
  return nx?.id || allChapters[0].id;
}
function chapterTitle(id: string) {
  const c = allChapters.find((x) => x.id === id);
  return c ? `Chapter ${c.num} · ${c.title}` : id.replace(/-/g, ' ');
}
