// Loaders after xevrion's loader set, rebuilt for this site's plain CSS (classes .ld-*, styles in public/styles.css).
// Every loop is CSS on transform or clip-path, so it keeps moving while the main thread is busy.

/** Three dots playing leapfrog: the back dot hops over the other two. */
export function PulseDots({ label = "Loading", className = "" }: { label?: string; className?: string }) {
  return (
    <div role="status" aria-label={label} className={"ld-dots " + className}>
      {[0, 1, 2].map((i) => (
        <span key={i} aria-hidden className="ld-hop-x" style={{ animationDelay: `${-0.5 * i}s`, translate: `${14 * i}px 0` }}>
          <span className="ld-hop-y" style={{ animationDelay: `${-0.5 * i}s` }} />
        </span>
      ))}
    </div>
  );
}

/** An inchworm segment sliding along a track. */
export function IndeterminateBar({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={"ld-track " + className}>
      <span className="ld-worm" />
    </span>
  );
}
