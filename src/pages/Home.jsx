import { Page } from '../components/Page.jsx';
import { Rail } from '../components/Rail.jsx';
import { useActiveSection } from '../motion/useActiveSection.js';
import { Architecture } from '../sections/Architecture.jsx';
import { Authenticator } from '../sections/Authenticator.jsx';
import { CallToAction } from '../sections/CallToAction.jsx';
import { Hero } from '../sections/Hero.jsx';
import { PasswordManager } from '../sections/PasswordManager.jsx';
import { Philosophy } from '../sections/Philosophy.jsx';
import { Protection } from '../sections/Protection.jsx';
import { ReleaseStatus } from '../sections/ReleaseStatus.jsx';
import { Security } from '../sections/Security.jsx';
import { Ticker } from '../sections/Ticker.jsx';

function SectionRail() {
  return <Rail active={useActiveSection()} />;
}

export default function Home() {
  return (
    <Page>
      <Hero />
      <Ticker />
      <Philosophy />
      <Architecture />
      <PasswordManager />
      <Authenticator />
      <Protection />
      <Security />
      <ReleaseStatus />
      <CallToAction />
      <SectionRail />
    </Page>
  );
}
