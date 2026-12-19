export async function sha256Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function formatBig(n: number): string {
  if (!isFinite(n)) return '∞';
  if (n < 1000) return n.toFixed(0);
  const units = ['', 'thousand', 'million', 'billion', 'trillion'];
  let u = 0; let v = n;
  while (v >= 1000 && u < units.length - 1) { v /= 1000; u++; }
  return `${v.toFixed(v >= 100 ? 0 : 1)} ${units[u]}`.trim();
}
export function sci(n: number): string {
  if (n === 0) return '0';
  if (n < 1e6) return Math.round(n).toLocaleString();
  const exp = Math.floor(Math.log10(n));
  const mant = n / Math.pow(10, exp);
  return `${mant.toFixed(2)} × 10^${exp}`;
}
export function crackTime(guessesPerSec: number, space: number): string {
  const secs = space / guessesPerSec / 2; // average half-space
  if (secs < 1) return 'under a second';
  if (secs < 60) return `${secs.toFixed(1)} seconds`;
  const mins = secs / 60; if (mins < 60) return `${mins.toFixed(1)} minutes`;
  const hrs = mins / 60; if (hrs < 48) return `${hrs.toFixed(1)} hours`;
  const days = hrs / 24; if (days < 365) return `${days.toFixed(1)} days`;
  const yrs = days / 365; if (yrs < 1e6) return `${yrs.toLocaleString(undefined,{maximumFractionDigits:1})} years`;
  return `${sci(yrs)} years`;
}

/* ---- Base32 / TOTP (RFC 4226 HOTP, RFC 6238 TOTP) ---- */
const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
export function bytesToBase32(bytes: Uint8Array): string {
  let bits = 0, value = 0, out = '';
  for (const b of bytes) {
    value = (value << 8) | b; bits += 8;
    while (bits >= 5) { out += B32[(value >>> (bits - 5)) & 31]; bits -= 5; }
  }
  if (bits > 0) out += B32[(value << (5 - bits)) & 31];
  return out;
}
export function base32ToBytes(s: string): Uint8Array {
  const clean = s.toUpperCase().replace(/[^A-Z2-7]/g, '');
  let bits = 0, value = 0; const out: number[] = [];
  for (const ch of clean) {
    const idx = B32.indexOf(ch); if (idx < 0) continue;
    value = (value << 5) | idx; bits += 5;
    if (bits >= 8) { out.push((value >>> (bits - 8)) & 255); bits -= 8; }
  }
  return new Uint8Array(out);
}
export function randomSecretBase32(byteLen = 20): string {
  const arr = new Uint8Array(byteLen);
  crypto.getRandomValues(arr);
  return bytesToBase32(arr);
}
export async function hotp(secretBase32: string, counter: bigint, digits = 6): Promise<string> {
  const key = base32ToBytes(secretBase32);
  const msg = new Uint8Array(8);
  let c = counter;
  for (let i = 7; i >= 0; i--) { msg[i] = Number(c & 0xffn); c >>= 8n; }
  const cryptoKey = await crypto.subtle.importKey('raw', key as unknown as BufferSource, { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', cryptoKey, msg as unknown as BufferSource);
  const h = new Uint8Array(sig);
  const offset = h[h.length - 1] & 0x0f;
  const bin = ((h[offset] & 0x7f) << 24) | ((h[offset + 1] & 0xff) << 16) | ((h[offset + 2] & 0xff) << 8) | (h[offset + 3] & 0xff);
  return String(bin % Math.pow(10, digits)).padStart(digits, '0');
}
export async function totpAt(secretBase32: string, timeMs: number, stepSec = 30): Promise<string> {
  const counter = BigInt(Math.floor(timeMs / 1000 / stepSec));
  return hotp(secretBase32, counter);
}
export async function totpDebug(secretBase32: string, timeMs: number) {
  const counter = BigInt(Math.floor(timeMs / 1000 / 30));
  const code = await hotp(secretBase32, counter);
  return { counter: counter.toString(), code };
}
