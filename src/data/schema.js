import { site } from './site.js';

const abs = (path) => new URL(path, import.meta.env.SITE).href;

// Jejak halaman untuk Google: daftar [nama, alamat]
export const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

export const serviceSchema = (s) => {
  const path = `/layanan/${s.slug}/`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.h1,
      serviceType: s.title,
      description: s.seoDesc,
      url: abs(path),
      image: abs(s.photo),
      provider: { '@id': abs('/') + '#business' },
      areaServed: site.areaServed.map((name) => ({ '@type': 'City', name })),
    },
    breadcrumbSchema([['Beranda', '/'], [s.title, path]]),
  ];
};
