/**
 * The page's ground: a graph-paper grid fading from the top edge and one
 * still grain layer. Both are decoration with no semantics, and neither
 * animates, so they cost nothing after first paint.
 */
export function Substrate() {
  return (
    <div className="substrate" aria-hidden="true">
      <div className="substrate__grid" />
      <div className="substrate__grain" />
    </div>
  );
}
