import { MotionConfig } from 'motion/react'
import Authenticator from './components/Authenticator.jsx'
import Backups from './components/Backups.jsx'
import Features from './components/Features.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import KeyJourney from './components/KeyJourney.jsx'
import Limits from './components/Limits.jsx'
import Plans from './components/Plans.jsx'
import Security from './components/Security.jsx'

export default function App() {
  return (
    // Movement is turned off for visitors who prefer reduced motion.
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Features />
        <KeyJourney />
        <Security />
        <Backups />
        <Plans />
        <Authenticator />
        <Limits />
      </main>
      <Footer />
    </MotionConfig>
  )
}
