// RFC 6238 time-based codes, used by the Authenticator page demo.
// The keys are the published test keys from RFC 6238, Appendix B. No visitor secret is ever read.
const DIGITS = '1234567890'
const TEST_KEYS = {
  'SHA-1': DIGITS.repeat(2),
  'SHA-256': DIGITS.repeat(4).slice(0, 32),
  'SHA-512': DIGITS.repeat(7).slice(0, 64),
}

export async function totp({ hash, digits, period, now }) {
  const counter = new DataView(new ArrayBuffer(8))
  counter.setBigUint64(0, BigInt(Math.floor(now / 1000 / period)))
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(TEST_KEYS[hash]),
    { name: 'HMAC', hash },
    false,
    ['sign'],
  )
  const mac = new DataView(await crypto.subtle.sign('HMAC', key, counter.buffer))
  const offset = mac.getUint8(mac.byteLength - 1) & 15
  const code = (mac.getUint32(offset) & 0x7fffffff) % 10 ** digits
  return String(code).padStart(digits, '0')
}
