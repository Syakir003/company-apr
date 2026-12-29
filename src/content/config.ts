import { defineCollection, z } from 'astro:content';

// Artikel blog: satu file .md per artikel di src/content/blog/. Nama file = alamat halaman.
const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().max(70),
    description: z.string().max(165), // tampil di hasil Google
    date: z.coerce.date(),
    service: z.enum(['penjualan-ac', 'servis-ac', 'perawatan-ac', 'sewa-ac']), // layanan yang ditawarkan di artikel
    image: z.string().startsWith('/assets/'),
    imageAlt: z.string(),
  }),
});

export const collections = { blog };
