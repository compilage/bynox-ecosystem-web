/** Things that are not finished: dashed outlines, as on a plan. `done` also shows how many parts already work. */
export function Blueprint({ items, done }) {
  return (
    <div className="blueprint">
      {done > 0 && (
        <div className="bp-progress reveal">
          <p><strong>{done} parts work.</strong> {items.length} are left.</p>
          <span aria-hidden="true">
            {Array.from({ length: done + items.length }, (_, i) => <i key={i} data-done={i < done ? '' : undefined} style={{ '--i': i }}></i>)}
          </span>
        </div>
      )}
      <ul data-stagger>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}
