import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { useCallback, useEffect, useState } from 'react';
import { Substrate } from './components/Substrate';
import { Opening } from './components/Opening';
import { RouteCurtain } from './components/RouteCurtain';
import { Shell } from './components/Shell';
import { Keymap } from './components/Keymap';
import { GlyphText } from './components/GlyphText';
import { wordmark } from './content/wordmark';
import { useLenis } from './lib/useLenis';
import { useReveal } from './lib/useReveal';
import { site, plates } from './content/site';

export default function App() {
  const { pathname } = useLocation();
  const [shellOpen, setShellOpen] = useState(false);
  useLenis();

  // The reveal runs here, over the whole outlet, keyed to the route. A page
  // that forgets to call the hook would otherwise render every [data-reveal]
  // at opacity 0 for good: that is what happened to the 404 and the shell,
  // and it is not a mistake worth being able to make.
  const main = useReveal<HTMLElement>([pathname]);

  const closeShell = useCallback(() => setShellOpen(false), []);

  // The tilde opens the shell from any plate. Never while someone is typing,
  // and never over a modifier, or it fires inside the shell's own input.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '~' && e.key !== '`') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const el = document.activeElement;
      if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) return;
      if (el instanceof HTMLElement && el.isContentEditable) return;
      e.preventDefault();
      setShellOpen((v) => !v);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Route change returns to the top. The glyph dissolve lands in Phase 5.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <>
      <Opening />
      <Substrate />
      <RouteCurtain />
      <a className="skip" href="#main">skip to the content</a>

      <header className="nav shell">
        <NavLink to="/" className="mono nav__mark">{site.name.toLowerCase()}</NavLink>
        <nav aria-label="Plates">
          <ul className="nav__list">
            {plates.slice(1).map((p) => (
              <li key={p.path}>
                <NavLink to={p.path} className="mono">{p.title}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main" ref={main}>
        <Outlet />
      </main>

      <Keymap />
      <Shell open={shellOpen} onClose={closeShell} />

      <footer className="footer shell">
        <div className="footer__top">
          <p className="mono footer__who">
            <span>{site.role}</span>
            <span>{site.place}</span>
          </p>
          <p className="mono linkrow footer__links">
            <a href={site.links.github}>github</a>
            <a href={site.links.linkedin}>linkedin</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p className="mono footer__hint">
            press <kbd>~</kbd> for the shell
          </p>
        </div>

        {/* The name as the closing mark: full width, dim, and cut by the
            bottom of the page rather than sitting politely above it. */}
        <div className="footer__markwrap" aria-hidden="true">
          <GlyphText
            cols={wordmark.cols}
            rows={wordmark.rows}
            mask={wordmark.mask}
            label={site.name}
            className="footer__mark"
          />
        </div>
      </footer>
    </>
  );
}
