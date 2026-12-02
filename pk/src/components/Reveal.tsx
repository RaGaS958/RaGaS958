import type { ElementType, ReactNode } from 'react';
import type { RevealKind } from '../lib/motion';

type Props = {
  as?: ElementType;
  kind?: RevealKind;
  index?: number;
  className?: string;
  children: ReactNode;
};

/**
 * One entry, one meaning. `index` staggers members of the same group.
 * The CSS owns the final state, so this renders visible without scripting.
 */
export function Reveal({ as: Tag = 'div', kind = 'up', index, className, children }: Props) {
  return (
    <Tag
      className={className}
      data-reveal={kind}
      {...(index === undefined
        ? {}
        : { 'data-reveal-group': '', 'data-reveal-index': String(index) })}
    >
      {children}
    </Tag>
  );
}
