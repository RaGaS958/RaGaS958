import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes, staticPages } from './routes';

/** Renders one address to HTML at build time. No window, no WebGL, no GSAP. */
export function render(url: string) {
  const router = createMemoryRouter(routes, { initialEntries: [url] });
  return renderToString(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}

export { staticPages };
