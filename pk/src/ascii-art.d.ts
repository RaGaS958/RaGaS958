import type { DetailedHTMLProps, HTMLAttributes } from 'react';

/** The <ascii-art> custom element from the self-hosted ASCII Magic runtime. */
type AsciiArtProps = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  piece: string;
  size?: string;
  speed?: string;
  mono?: string;
  still?: string;
  look?: string;
  chars?: string;
  bg?: string;
  contrast?: string;
  density?: string;
};

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'ascii-art': AsciiArtProps;
    }
  }
}
