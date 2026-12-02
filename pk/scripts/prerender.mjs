/**
 * Writes one real HTML file per route, each with its own title, description
 * and share card, plus a sitemap and a robots file.
 *
 * No plugin: React Router 7 and vite-react-ssg disagree on peer versions,
 * and this is sixty lines we control.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const ORIGIN = process.env.SITE_ORIGIN ?? 'https://pushkarkhattri.com';
const root = new URL('..', import.meta.url).pathname;
const dist = join(root, 'dist');

const template = await readFile(join(dist, 'index.html'), 'utf8');
const { render, staticPages } = await import(join(root, '.ssr/entry-server.js'));

if (!template.includes('<!--app-html-->')) {
  throw new Error('index.html lost its <!--app-html--> marker; nothing would be prerendered.');
}

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Swaps in the page's own head, so every route is shareable on its own. */
function head(html, { path, title, description }) {
  const url = ORIGIN + (path === '/' ? '/' : `${path}/`);
  const tags = [
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta property="og:image" content="${ORIGIN}/share.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Pushkar Khattri, AI engineer. A silhouette drawn in characters." />`,
    `<meta property="og:site_name" content="Pushkar Khattri" />`,
  ].join('\n    ');

  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*" \/>/,
      `<meta name="description" content="${esc(description)}" />\n    ${tags}`,
    );
}

for (const page of staticPages) {
  const html = head(template, page).replace('<!--app-html-->', render(page.path));
  const file = page.path === '/' ? 'index.html' : join(page.path.slice(1), 'index.html');
  const out = join(dist, file);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, html, 'utf8');
  process.stdout.write(`  ${page.path}\n`);
}

// A 404 that matches the design rather than the host's default.
await writeFile(
  join(dist, '404.html'),
  head(template, {
    path: '/404',
    title: 'No such plate. Pushkar Khattri',
    description: 'Nothing is rendered at this address.',
  }).replace('<!--app-html-->', render('/__not-found')),
  'utf8',
);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPages
  .map((p) => `  <url><loc>${ORIGIN}${p.path === '/' ? '/' : `${p.path}/`}</loc></url>`)
  .join('\n')}
</urlset>
`;
await writeFile(join(dist, 'sitemap.xml'), sitemap, 'utf8');
await writeFile(
  join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n`,
  'utf8',
);

process.stdout.write(`  404, sitemap.xml, robots.txt\n\n${staticPages.length + 3} files written\n`);
