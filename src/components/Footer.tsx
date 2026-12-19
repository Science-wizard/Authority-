import { ShieldCheck, FlaskConical, BookOpen, LibraryBig } from 'lucide-react';
import type { Navigate } from '../nav';
export default function Footer({ navigate }: { navigate: Navigate }) {
  const go = (r: any) => { navigate(r); window.scrollTo({ top: 0 }); };
  return (
    <footer className="mt-24 border-t border-line bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div>
            <div className="flex items-center gap-3"><span className="w-10 h-10 rounded-2xl bg-ink text-ivory grid place-items-center"><ShieldCheck className="w-5 h-5" /></span><span className="font-display font-bold text-xl">AUTHORITY</span></div>
            <p className="mt-4 text-sm leading-relaxed text-inksoft max-w-sm">The science of authentication, password security & multifactor authentication. Built for legitimate cybersecurity education — every lab runs locally on fictional data. No credential is ever collected, transmitted or stored.</p>
            <p className="mt-4 font-display italic text-ink/70">“How do we establish trust where we cannot see the person behind the screen?”</p>
          </div>
          <div>
            <p className="eyebrow text-inksoft mb-4">Learn</p>
            <div className="space-y-2.5 text-sm font-semibold">
              <button className="flex gap-2 items-center hover:text-violet2" onClick={() => go({ page: 'curriculum' })}><BookOpen className="w-4 h-4" /> Curriculum (30 chapters)</button>
              <button className="flex gap-2 items-center hover:text-violet2" onClick={() => go({ page: 'labs' })}><FlaskConical className="w-4 h-4" /> Interactive labs</button>
              <button className="flex gap-2 items-center hover:text-violet2" onClick={() => go({ page: 'glossary' })}><LibraryBig className="w-4 h-4" /> Glossary</button>
              <button className="hover:text-violet2" onClick={() => go({ page: 'dashboard' })}>Learning dashboard</button>
            </div>
          </div>
          <div>
            <p className="eyebrow text-inksoft mb-4">Modules</p>
            <div className="space-y-2.5 text-sm font-semibold text-inksoft">
              {['Foundations','Password Attacks','Storage & Cryptography','Multifactor Authentication','Modern & Passwordless','Defensive Engineering'].map((m, i) => (
                <button key={m} className="block text-left hover:text-ink" onClick={() => go({ page: 'curriculum', moduleId: ['foundations','attacks','storage','mfa','modern','defensive'][i] })}>{i + 1}. {m}</button>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow text-inksoft mb-4">References</p>
            <ul className="space-y-2 text-[13px] leading-snug text-inksoft font-medium">
              <li>OWASP Authentication & Password Storage Cheat Sheets</li>
              <li>NIST SP 800-63B Digital Identity Guidelines</li>
              <li>RFC 4226 (HOTP) · RFC 6238 (TOTP) · RFC 9106 (Argon2)</li>
              <li>FIDO Alliance & W3C WebAuthn specifications</li>
              <li>MDN Web Crypto API</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-line flex flex-wrap gap-3 items-center justify-between text-xs text-inksoft font-semibold">
          <span>AUTHORITY — educational simulation. Fictional data only. Not a tool for compromising accounts.</span>
          <span>Progress is stored locally in your browser (localStorage). No accounts, no tracking.</span>
        </div>
      </div>
    </footer>
  );
}
