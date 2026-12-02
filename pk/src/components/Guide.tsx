type Props = {
  /** Where the line sits, as a CSS length or percentage. */
  at: string;
  /** What the line measures, printed along it in the signal colour. */
  label: string;
  orientation?: 'vertical' | 'horizontal';
};

/**
 * A construction guide: one dashed hairline with its measurement printed
 * along it, the way an engineering drawing or a type specimen shows its own
 * grid. This is the site's marginalia promoted to a drawn layer.
 */
export function Guide({ at, label, orientation = 'vertical' }: Props) {
  const vertical = orientation === 'vertical';
  return (
    <div
      className={vertical ? 'guide guide--v' : 'guide guide--h'}
      style={vertical ? { left: at } : { top: at }}
      aria-hidden="true"
    >
      <span className="guide__label">{label}</span>
    </div>
  );
}
