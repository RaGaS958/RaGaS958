import { Reveal } from './Reveal';

type Props = {
  /** 00 to 06. The plate number is one of the two things allowed to enter from the top. */
  number: string;
  title: string;
  /** A real line, really attributed. Never an invented quote. */
  epigraph?: { text: string; source: string };
};

export function PlateHead({ number, title, epigraph }: Props) {
  return (
    <header className="plate-head">
      <Reveal kind="down" className="mono plate-head__number">
        plate {number}
      </Reveal>
      <Reveal as="h1" kind="up" className="plate-head__title">
        {title}
      </Reveal>
      {epigraph && (
        <Reveal kind="up" className="plate-head__epigraph">
          <p className="epigraph">{epigraph.text}</p>
          <p className="mono epigraph__source">{epigraph.source}</p>
        </Reveal>
      )}
    </header>
  );
}
