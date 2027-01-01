import { PaidOnce } from '../art/PaidOnce.jsx';
import { Icon } from '../components/Icon.jsx';
import { Page } from '../components/Page.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { Questions, Section, Table } from '../components/Parts.jsx';
import { PLANS } from '../content/plans.js';
import { QUESTIONS } from '../content/questions.js';
import { PLAY_URL } from '../lib/links.js';

const questions = QUESTIONS.filter(({ topic }) => topic === 'premium');

export default function Pricing() {
  return (
    <Page>
      <PageHeader kicker="Pricing" title="Free and Premium." lead="BYNOX Password Manager is free to use, with no item limit. Premium is a one-time purchase through Google Play, not a subscription." art={<PaidOnce />}>
        <a className="btn btn-primary btn-lg" href={PLAY_URL}><Icon name="download" />Get it on Google Play</a>
      </PageHeader>
      <Section first id="plans" kicker="Side by side" title="What each one includes.">
        <Table first {...PLANS} />
      </Section>
      <Section side id="questions" kicker="Questions" title="Paying and restoring." lead="Google Play shows the price in your currency before you buy.">
        <Questions items={questions} />
      </Section>
    </Page>
  );
}
