import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KeyRound, Smartphone, Fingerprint, ShieldCheck, Lock, ArrowRight } from 'lucide-react';

const NODES = [
  { x: 278, y: 36, label: 'SOMETHING YOU KNOW', sub: 'Password · PIN', color: '#2563EB', Icon: KeyRound },
  { x: 478, y: 158, label: 'SOMETHING YOU HAVE', sub: 'Phone · Security key', color: '#059669', Icon: Smartphone },
  { x: 418, y: 340, label: 'SOMETHING YOU ARE', sub: 'Fingerprint · Face', color: '#9333EA', Icon: Fingerprint },
  { x: 142, y: 340, label: 'ENCRYPTED CHANNEL', sub: 'TLS · HTTPS', color: '#0891B2', Icon: Lock },
  { x: 82, y: 158, label: 'SALTED HASH', sub: 'Argon2id · bcrypt', color: '#7C3AED', Icon: ShieldCheck },
];
const FRAMES = [
  { left: 'correct-horse', right: 'a3f9…e1c7', note: 'typed secret' },
  { left: 'correct-horse', right: '$argon2id$v=19$…', note: 'salted hash stored' },
  { left: '• • • • • • • •', right: 'signature ✓ verified', note: 'passkey challenge signed' },
];

export default function HeroVisual() {
  const [f, setF] = useState(0);
  useEffect(() => { const t = setInterval(() => setF((v) => (v + 1) % FRAMES.length), 2600); return () => clearInterval(t); }, []);
  return (
    <div className="relative mx-auto w-full max-w-[580px]" role="img" aria-label="Animated illustration: a digital identity at the centre, protected by a security perimeter, connected to the three authentication factors, with passwords transforming into encrypted hashes">
      <svg viewBox="0 0 560 480" className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563EB" /><stop offset="45%" stopColor="#7C3AED" /><stop offset="100%" stopColor="#FF5A3C" />
          </linearGradient>
          <linearGradient id="ring1" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#7C3AED" /><stop offset="100%" stopColor="#FF5A3C" /></linearGradient>
        </defs>

        {/* connections */}
        {NODES.map((n) => (
          <g key={n.label}>
            <line x1="280" y1="240" x2={n.x} y2={n.y} stroke={n.color} strokeWidth="1.6" strokeOpacity="0.35" strokeDasharray="6 7" className="perimeter" />
            <circle cx={n.x} cy={n.y} r="4" fill={n.color} className="pulse-soft" />
          </g>
        ))}

        {/* protective perimeter */}
        <circle cx="280" cy="240" r="150" fill="none" stroke="url(#ring1)" strokeWidth="2" strokeDasharray="10 12" className="perimeter" opacity="0.8" />
        <circle cx="280" cy="240" r="122" fill="none" stroke="#18122E" strokeWidth="1" strokeOpacity="0.12" />
        <circle cx="280" cy="240" r="98" fill="#FFFDF8" stroke="#EDE6DA" strokeWidth="1.5" />
        <circle cx="280" cy="240" r="98" fill="url(#hg)" opacity="0.06" />

        {/* central profile */}
        <g>
          <circle cx="280" cy="218" r="30" fill="url(#hg)" />
          <circle cx="280" cy="210" r="11" fill="#FFFBF3" />
          <path d="M258 240c6-13 14-19 22-19s16 6 22 19" fill="none" stroke="#FFFBF3" strokeWidth="7" strokeLinecap="round" />
          <text x="280" y="288" textAnchor="middle" fontSize="13" fontWeight="700" fill="#18122E" fontFamily="Inter">you, verified</text>
          <text x="280" y="305" textAnchor="middle" fontSize="10.5" fill="#4A4560" fontFamily="Inter">identity · session · trust</text>
        </g>

        {/* orbit dots */}
        <circle cx="280" cy="90" r="7" fill="#FF5A3C" stroke="#fff" strokeWidth="2.5" />
        <circle cx="430" cy="240" r="6" fill="#059669" stroke="#fff" strokeWidth="2.5" />
        <circle cx="130" cy="240" r="6" fill="#2563EB" stroke="#fff" strokeWidth="2.5" />
      </svg>

      {/* factor nodes (HTML for crisp icons) */}
      {NODES.map((n, i) => {
        const Icon = n.Icon;
        const pos = [
          'left-1/2 -translate-x-1/2 -top-2', 'right-0 top-[26%] translate-x-3', 'right-[2%] bottom-[22%] translate-x-2',
          'left-[2%] bottom-[22%] -translate-x-2', 'left-0 top-[26%] -translate-x-3',
        ][i];
        return (
          <motion.div key={n.label} className={`absolute ${pos} floaty`} style={{ animationDelay: `${i * 0.7}s` }} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + i * 0.12 }}>
            <div className="bg-paper border border-line shadow-card rounded-2xl px-3 py-2.5 flex items-center gap-2.5 max-w-[180px]">
              <span className="w-8 h-8 rounded-xl grid place-items-center shrink-0" style={{ background: n.color + '1A', color: n.color }}><Icon className="w-4 h-4" /></span>
              <span className="leading-tight hidden sm:block">
                <span className="block text-[9px] font-extrabold tracking-[0.08em]">{n.label}</span>
                <span className="block text-[10px] text-inksoft font-medium">{n.sub}</span>
              </span>
            </div>
          </motion.div>
        );
      })}

      {/* transforming password pill */}
      <div className="absolute left-1/2 -translate-x-1/2 -bottom-4 sm:-bottom-2 w-[92%] sm:w-auto">
        <div className="bg-ink text-white rounded-2xl shadow-lift px-4 py-3 flex items-center gap-3 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div key={f} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="flex items-center gap-3 font-mono text-[12px] sm:text-[13px] whitespace-nowrap">
              <span className="text-amber-200">{FRAMES[f].left}</span>
              <ArrowRight className="w-4 h-4 text-white/50 shrink-0" />
              <span className="text-emerald-300">{FRAMES[f].right}</span>
              <span className="hidden md:inline text-white/40 font-sans text-[10px] font-semibold uppercase tracking-wider">{FRAMES[f].note}</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
