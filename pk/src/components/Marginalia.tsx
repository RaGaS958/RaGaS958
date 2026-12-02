/**
 * A theoretical line in the gutter: a definition, a bound, a caveat.
 * Mono, muted, 11px. It sits outside the measure and never wraps into it.
 * On narrow screens it moves above its section rather than disappearing.
 */
export function Marginalia({ children }: { children: string }) {
  return <p className="marginalia">{children}</p>;
}
