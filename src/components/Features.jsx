import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import autofill from '../assets/screens/autofill.webp'
import home from '../assets/screens/home.webp'
import languages from '../assets/screens/languages.webp'
import pin from '../assets/screens/pin.webp'
import securityCenter from '../assets/screens/security-center.webp'

const FEATURES = [
  {
    title: 'Passwords and cards in one vault',
    body: 'Save logins and payment cards, sort them into folders and mark favourites. Bynox keeps the last three versions of each password, and deleted items wait in the trash.',
    image: home,
    alt: 'Bynox home screen with vault health and counts of passwords, cards, folders and favourites',
  },
  {
    title: 'Autofill in apps and browsers',
    body: 'Logins fill through Android’s own Autofill Framework, and Bynox offers to save new ones. Fill Protection is on by default, so a suggestion fills only while the vault is unlocked.',
    image: autofill,
    alt: 'Autofill settings with the service on, Offer Save on and Fill Protection on',
  },
  {
    title: 'Security Center',
    body: 'Finds weak, reused and old passwords, checks your protection settings, and gives a score from 0 to 100. Every check runs on the phone.',
    image: securityCenter,
    alt: 'Security Center showing a score of 76, rated Good',
  },
  {
    title: 'PIN unlock',
    body: 'Unlock with a PIN of 6 to 16 digits. After five wrong attempts, PIN unlock turns itself off and asks for your master password.',
    image: pin,
    alt: 'PIN setup screen with a number pad',
  },
  {
    title: 'Six languages',
    body: 'English, Hindi, Bhojpuri, Russian, Korean and Simplified Chinese. Translations are in beta.',
    image: languages,
    alt: 'Language settings listing English, Hindi, Bhojpuri, Russian and Korean',
  },
]

const ALSO = [
  {
    title: 'Generator',
    body: 'Random passwords of 4 to 64 characters, or passphrases of 4 to 20 words.',
  },
  {
    title: 'Search',
    body: 'Finds items, folders and settings, in several scripts including Devanagari and Chinese.',
  },
  {
    title: 'Activity',
    body: 'A record of unlocks, failed attempts, copying, autofill use and setting changes.',
  },
]

// Screens slide the way Android pages do: forward from the right, back from the left.
const slide = {
  enter: (direction) => ({ x: `${direction * 30}%`, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction) => ({ x: `${direction * -30}%`, opacity: 0 }),
}

export default function Features() {
  const [[active, direction], setActive] = useState([0, 1])
  const feature = FEATURES[active]

  return (
    <section className="section shell" id="features">
      <h2>Everything you sign in with, ready when you need it</h2>
      <div className="tour">
        <div className="tour-list">
          {FEATURES.map(({ title, body, image, alt }, index) => {
            const isActive = index === active
            return (
              <div key={title} className="tour-item" data-active={isActive}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={`feature-${index}`}
                    onClick={() => index !== active && setActive([index, index > active ? 1 : -1])}
                  >
                    {title}
                  </button>
                </h3>
                <motion.div
                  id={`feature-${index}`}
                  className="tour-body"
                  initial={false}
                  animate={isActive ? { height: 'auto', opacity: 1, visibility: 'visible' } : { height: 0, opacity: 0, transitionEnd: { visibility: 'hidden' } }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                >
                  <p>{body}</p>
                  <img className="tour-inline-screen" src={image} alt={alt} width="720" height="1095" loading="lazy" />
                </motion.div>
              </div>
            )
          })}
        </div>
        <div className="phone">
          <div className="phone-screen">
            <AnimatePresence initial={false} custom={direction}>
              <motion.img
                key={feature.image}
                src={feature.image}
                alt={feature.alt}
                width="720"
                height="1095"
                custom={direction}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: 'easeOut' }}
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
      <dl className="also">
        {ALSO.map(({ title, body }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{body}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
