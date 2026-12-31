export const TOPICS = {
  manager: 'Password Manager',
  authenticator: 'Authenticator',
  premium: 'Premium',
}

export const QUESTIONS = [
  {
    topic: 'manager',
    q: 'Do I need an account?',
    a: 'No. There is no BYNOX account and no sign-up. You create a master password on the phone and start using the app.',
  },
  {
    topic: 'manager',
    q: 'What happens if I forget my master password?',
    a: 'The vault cannot be opened. The master password is never stored, so nobody can recover or reset it. A backup does not get around this: it opens only with the master password that was in use when it was made.',
  },
  {
    topic: 'manager',
    q: 'How do I move to a new phone?',
    a: 'Make a backup on the old phone and copy the file to the new one. Install BYNOX there, choose restore on the first setup screens, and enter the master password that was in use when the backup was made.',
  },
  {
    topic: 'manager',
    q: 'Can I use the same vault on two phones?',
    a: 'Not in sync. There is no cloud sync between devices. You can restore a backup on a second phone, but each vault then changes on its own, and a later restore replaces the vault that is there.',
  },
  {
    topic: 'manager',
    q: 'Can I import from another password manager or a CSV file?',
    a: 'No. BYNOX restores its own backups only.',
  },
  {
    topic: 'manager',
    q: 'Why did fingerprint or face unlock (Premium) turn off?',
    a: 'It turns off when you change the master password, when you add a new fingerprint or face to the phone, and after upgrading from version 2.x. Unlock with the master password and turn it on again in Settings.',
  },
  {
    topic: 'manager',
    q: 'Why did my PIN stop working?',
    a: 'After five wrong attempts, PIN unlock turns itself off and the master password is required. Changing the master password also turns the PIN off, so you need to set it up again.',
  },
  {
    topic: 'manager',
    q: 'Why does the app ask for my master password when I use a PIN?',
    a: 'It asks again after a period you choose, from 8 hours to 15 days. The default is 7 days.',
  },
  {
    topic: 'manager',
    q: 'Does BYNOX clear copied passwords from the clipboard?',
    a: 'No. On Android 13 and later it marks them as sensitive, but it does not remove them. Autofill avoids the clipboard.',
  },
  {
    topic: 'manager',
    q: 'I am updating from version 2.x. What happens to my vault?',
    a: 'It moves to the new encryption the first time you unlock with the master password. If the conversion fails, the vault is left unchanged.',
  },
  {
    topic: 'manager',
    q: 'Can I store secure notes?',
    a: 'Not yet. Secure notes are marked “Coming soon” in the app.',
  },
  {
    topic: 'authenticator',
    q: 'Can I install BYNOX Authenticator now?',
    a: 'No. It is still in development, and there is no release date.',
  },
  {
    topic: 'authenticator',
    q: 'Which codes will it support?',
    a: 'Time-based codes (TOTP) with 6 or 8 digits, SHA-1, SHA-256 or SHA-512, and periods from 10 to 300 seconds. HOTP, Steam codes and Google Authenticator export codes are not supported.',
  },
  {
    topic: 'authenticator',
    q: 'Does it share a vault with the Password Manager?',
    a: 'No. The two apps do not share a vault, a database or keys.',
  },
  {
    topic: 'authenticator',
    q: 'Will it go online?',
    a: 'No. The app has no internet permission.',
  },
  {
    topic: 'authenticator',
    q: 'How will its backups work?',
    a: 'You make them by hand, as encrypted .bynauth files with their own password of at least 10 characters. Restoring merges with the accounts you have unless you choose to replace them. Automatic backups are not planned for the first version.',
  },
  {
    topic: 'authenticator',
    q: 'Will the Password Manager show one-time codes too?',
    a: 'It is planned, and marked “Coming soon” in the app. Work on it starts after the Authenticator.',
  },
  {
    topic: 'premium',
    q: 'How much does Premium cost?',
    a: 'Google Play shows the price in your currency before you buy. It is a one-time purchase, not a subscription.',
  },
  {
    topic: 'premium',
    q: 'Is there a limit on the free version?',
    a: 'Free users can save unlimited items. Autofill, the generator, search, PIN unlock and the Security Center are free too.',
  },
  {
    topic: 'premium',
    q: 'I changed phones. Do I have to pay again?',
    a: 'No. Restore the purchase with the same Google account.',
  },
  {
    topic: 'premium',
    q: 'Do I need Premium to restore a backup?',
    a: 'No. Restoring any backup is free, including .bynox files. Making .bynox files needs Premium.',
  },
]
