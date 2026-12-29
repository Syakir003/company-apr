import { getCollection } from 'astro:content';

// Sitemap otomatis: semua halaman .astro + semua artikel blog.
export async function GET({ site }) {
  const pages = Object.keys(import.meta.glob('./**/*.astro'))
    .filter((p) => !p.includes('['))
    .map((p) => ({ path: p.replace(/^\./, '').replace(/(index)?\.astro$/, '') }));
  const posts = (await getCollection('blog')).map((p) => ({
    path: `/blog/${p.slug}`,
    lastmod: p.data.date.toISOString().slice(0, 10),
  }));
  const urls = [...pages, ...posts].map(({ path, lastmod }) => {
    const loc = new URL(path.endsWith('/') ? path : path + '/', site).href;
    return `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
