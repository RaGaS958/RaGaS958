import { Link } from 'react-router-dom';
import { PlateHead } from '../components/PlateHead';
import { AsciiMagic } from '../components/AsciiMagic';

export default function NotFound() {
  return (
    <div className="shell">
      <PlateHead number="--" title="no such plate" />
      <section className="band">
        <AsciiMagic
          piece="empty-no-results"
          label="A magnifying glass sweeping over empty rows"
          size={10}
          className="notfound__art"
        />
        <p className="mono">
          nothing is rendered at this address. <Link to="/">return to plate 00</Link>
        </p>
      </section>
    </div>
  );
}
