import { StrictMode } from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { routes } from './routes';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/martian-mono/latin-400.css';
import '@fontsource/martian-mono/latin-500.css';
import '@fontsource/geist-sans/latin-400.css';
import './styles/global.css';

document.documentElement.classList.remove('no-js');

const router = createBrowserRouter(routes);
const root = document.getElementById('root')!;
const tree = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

// Prerendered markup is hydrated; a cold dev server mounts fresh.
if (root.hasChildNodes()) hydrateRoot(root, tree);
else createRoot(root).render(tree);
