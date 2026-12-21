// Writes a per-route index.html (own title, description, canonical, breadcrumb) and sitemap.xml.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
const seo = JSON.parse(readFileSync('src/lib/seo.json', 'utf8'));
// Preload the two Arabic font files used above the fold.
const preload = readdirSync('dist/assets').filter(f => /^ibm-plex-sans-arabic-arabic-(400|700)-normal.*\.woff2$/.test(f))
  .map(f => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`).join('');
const html = readFileSync('dist/index.html', 'utf8').replace('</head>', preload + '</head>');
const site = 'https://www.nomutajer.com';
const priv = ['/admin', '/dashboard'];
for (const [route, [title, desc]] of Object.entries(seo)) {
  if (route === '/') continue;
  const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: site + '/' },
    { '@type': 'ListItem', position: 2, name: title.split(' | ')[0], item: site + route } ] };
  const page = html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(name="description" content=")[^"]*/, `$1${desc}`)
    .replace(/(property="og:title" content=")[^"]*/, `$1${title}`)
    .replace(/(property="og:description" content=")[^"]*/, `$1${desc}`)
    .replace(/(property="og:url" content=")[^"]*/, `$1${site}${route}`)
    .replace(/(rel="canonical" href=")[^"]*/, `$1${site}${route}`)
    .replace('</head>', `${priv.includes(route) ? '<meta name="robots" content="noindex" />' : ''}<script type="application/ld+json">${JSON.stringify(crumbs)}</script></head>`);
  mkdirSync('dist' + route, { recursive: true });
  writeFileSync(`dist${route}/index.html`, page);
}
const urls = Object.keys(seo).filter(r => !priv.includes(r)).map(r => `  <url><loc>${site}${r}</loc></url>`).join('\n');
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

// Put the real home page content in the home HTML, for faster first paint and for crawlers.
const { render } = await import('../dist-ssr/entry-server.js');
writeFileSync('dist/index.html', html.replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`));
