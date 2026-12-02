import { useState } from 'react';
import { PlateHead } from '../components/PlateHead';
import { Shell } from '../components/Shell';
import { Marginalia } from '../components/Marginalia';

/**
 * The shell has an address of its own, so it can be linked and so it works
 * for anyone who cannot press a tilde.
 */
export default function Terminal() {
  const [open, setOpen] = useState(true);
  return (
    <div className="shell">
      <PlateHead number="--" title="the shell" />
      <section className="band has-margin">
        <Marginalia>press the tilde key on any plate to open this.</Marginalia>
        <div>
          {open ? (
            <div className="shellwin-inline">
              <Shell open initial={['whoami', 'help']} onClose={() => setOpen(false)} />
            </div>
          ) : (
            <p className="mono">
              <button type="button" className="cmd__copy" onClick={() => setOpen(true)}>
                reopen the shell
              </button>
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
