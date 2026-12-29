import daftar from './foto.json';

// Atribut <img> dengan versi kecil dari `npm run foto`. Foto yang belum diproses memakai berkas aslinya.
export const foto = (src, sizes) => (daftar[src] ? { src, srcset: daftar[src], sizes } : { src });
