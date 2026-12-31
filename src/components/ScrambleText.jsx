import { useEffect, useRef, useState } from 'react'
import { animate, useReducedMotion } from 'motion/react'

const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789+/'
const noise = (length) =>
  Array.from({ length }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join('')

/** Text that scrambles its way to each new value. Decorative: pair it with real text for screen readers. */
export default function ScrambleText({ text, delay = 0 }) {
  const element = useRef(null)
  // React renders the first value only. After that the animation owns the text node.
  const [first] = useState(text)
  const shown = useRef(first)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const from = shown.current
    if (from === text) return

    const show = (value) => {
      shown.current = value
      element.current.textContent = value
    }
    if (reducedMotion) {
      show(text)
      return
    }
    const controls = animate(0, 1, {
      duration: 0.7,
      delay,
      ease: 'easeOut',
      onUpdate: (t) => {
        const length = Math.round(from.length + (text.length - from.length) * t)
        const settled = Math.floor(text.length * t)
        show(text.slice(0, settled) + noise(Math.max(0, length - settled)))
      },
    })
    return () => controls.stop()
  }, [text, delay, reducedMotion])

  return (
    <span ref={element} aria-hidden="true">
      {first}
    </span>
  )
}
