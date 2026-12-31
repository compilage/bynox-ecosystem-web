const LIMITS = [
  ['A forgotten master password is final.', 'It cannot be recovered or reset.'],
  ['One phone, no sync.', 'Moving to another phone means restoring a backup, which replaces the vault there.'],
  ['No import yet.', 'Bynox cannot read CSV files or exports from other password managers.'],
  ['Copied passwords stay on the clipboard.', 'Bynox marks them as sensitive on Android 13 and later, but does not clear them.'],
  ['Android only.', 'There is no iPhone, desktop or browser version.'],
  ['No independent audit.', 'No outside security audit has been published.'],
]

export default function Limits() {
  return (
    <section className="section shell" id="limits">
      <h2>Know this before you install</h2>
      <dl className="limits">
        {LIMITS.map(([title, body]) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{body}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
