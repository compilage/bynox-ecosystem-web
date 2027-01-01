import { Link } from 'react-router';
import { Copies } from '../art/Copies.jsx';
import { BackupCalendar } from '../blocks/BackupCalendar.jsx';
import { Icon } from '../components/Icon.jsx';
import { Page } from '../components/Page.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { Details, Section, Steps, Table } from '../components/Parts.jsx';

const MOVE = [
  ['Back up the old phone', 'Save a backup to a folder, or share the file. Copy it to the new phone any way you like.'],
  ['Install BYNOX on the new one', 'Choose restore on the first setup screens, before you make a vault.'],
  ['Enter the master password', 'Use the one that was in use when the backup was made.'],
  ['Let it check', 'The app test-decrypts every encrypted field before it changes anything.'],
];

const FORMATS = [
  ['Plan', 'Free', 'Premium'],
  ['Passwords and cards', 'Encrypted', 'Encrypted'],
  ['Date and item counts', 'Readable', 'Encrypted'],
  ['Folders', 'Not included', 'Included'],
  ['App settings', 'Not included', 'Optional'],
  ['Restoring', 'Free', 'Free'],
];

const SCHEDULE = [
  ['When', 'Daily, weekly or monthly. With Premium, also about 5 minutes after a change.'],
  ['Locked vault', 'Runs without the master password and without unlocking.'],
  ['Nothing changed', 'No duplicate file is written.'],
  ['Old files', 'The newest two are kept unless you change the number. Backups you made by hand are never removed.'],
  ['Problems', 'It tries up to three times, then tells you on the Home screen and in a notification.'],
  ['Off at first', 'Nothing runs until you turn it on and choose a folder.'],
];

export default function Backups() {
  return (
    <Page>
      <PageHeader kicker="Backups" title="Encrypted backups you keep yourself." lead="Without a cloud, a backup is how your vault survives a lost phone. It is one encrypted file, kept wherever you decide to keep it." art={<Copies />} />
      <Section first side id="move" kicker="New phone" title="Moving to a new phone.">
        <Steps first items={MOVE} />
        <div className="notice reveal">
          <Icon name="triangle-alert" />
          <p>Restoring replaces the vault on that phone. It does not merge. The app keeps a safety copy of the replaced vault for 7 days.</p>
        </div>
      </Section>
      <Section id="automatic" kicker="On a schedule" title="Automatic backups." lead="Choose how often, and see what would happen.">
        <div className="schedule">
          <BackupCalendar />
          <Details items={SCHEDULE} />
        </div>
      </Section>
      <Section id="formats" kicker="Files" title="Two file formats." lead="The master password, biometric data and purchase status are never in a backup.">
        <Table label="File formats" head={['Property', '.json', '.bynox']} rows={FORMATS} />
        <p className="more"><Link to="/pricing">Compare Free and Premium</Link></p>
      </Section>
    </Page>
  );
}
