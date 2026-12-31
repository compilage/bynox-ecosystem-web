// Real AES-256-GCM through Web Crypto, for the on-page demos. Only fixed sample text is ever
// encrypted, with a throwaway key that lives in memory until the page closes.

// Web Crypto only exists on HTTPS and localhost.
export const canSeal = Boolean(globalThis.crypto?.subtle)

const IV_BYTES = 12

let keyPromise
const getKey = () =>
  (keyPromise ??= crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']))

/** Returns the random IV followed by the ciphertext and its 16-byte authentication tag. */
export async function seal(text) {
  const iv = crypto.getRandomValues(new Uint8Array(IV_BYTES))
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await getKey(), new TextEncoder().encode(text))
  const sealed = new Uint8Array(IV_BYTES + data.byteLength)
  sealed.set(iv)
  sealed.set(new Uint8Array(data), IV_BYTES)
  return sealed
}

/** Returns the text, or null when authentication fails. */
export async function open(sealed) {
  try {
    const data = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: sealed.slice(0, IV_BYTES) },
      await getKey(),
      sealed.slice(IV_BYTES),
    )
    return new TextDecoder().decode(data)
  } catch {
    return null
  }
}

export const toBase64 = (bytes) => btoa(String.fromCharCode(...bytes))
