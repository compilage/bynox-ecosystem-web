// The generator and strength score, following the rules the Android app uses.
export const SETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  digits: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.?/',
}
const LOOK_ALIKES = /[Il1O0]/g

/** An unbiased random index below `max`, for `max` up to 256. */
function randomIndex(max) {
  const limit = 256 - (256 % max)
  const byte = new Uint8Array(1)
  do crypto.getRandomValues(byte)
  while (byte[0] >= limit)
  return byte[0] % max
}

export function generate({ length, types, avoidLookAlikes }) {
  const sets = types.map((type) => (avoidLookAlikes ? SETS[type].replace(LOOK_ALIKES, '') : SETS[type]))
  const all = sets.join('')
  // Draw the whole password again until every chosen type is present.
  for (;;) {
    const password = Array.from({ length }, () => all[randomIndex(all.length)]).join('')
    if (sets.every((set) => [...password].some((char) => set.includes(char)))) return password
  }
}

export function strength(password) {
  const used = Object.entries(SETS).filter(([, set]) => [...password].some((char) => set.includes(char)))
  let score = Math.min(password.length * 4, 40)
  for (const [type] of used) score += type === 'symbols' ? 15 : 10
  score += [0, 0, 5, 10, 15][used.length]
  if (/123|qwerty/i.test(password)) score -= 20
  const counts = Object.values(Object.groupBy(password, (char) => char)).map((group) => group.length)
  if (Math.max(...counts) >= password.length / 2) score -= 15
  return Math.max(0, Math.min(100, score))
}
