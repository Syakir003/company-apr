// Pembiasan tepi navbar kaca: isi halaman di belakang tepi kapsul tampak melengkung
// seperti lewat lensa. Peta geserannya digambar sesuai ukuran navbar.
// Hanya Chromium yang bisa memakai filter SVG di backdrop-filter (userAgentData cuma ada
// di sana); Safari dan Firefox tetap memakai kaca blur dari CSS.

const BEZEL = 20;  // px, lebar tepi yang membias
const SCALE = 44;  // px, kekuatan bias (geseran maksimum = setengahnya)

function drawMap(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const r = h / 2;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    // jarak dan arah dari garis tengah kapsul
    const px = x + 0.5, py = y + 0.5;
    const dx = px - Math.min(Math.max(px, r), w - r), dy = py - r;
    const len = Math.hypot(dx, dy) || 1;
    const t = Math.min(1, Math.max(0, 1 - (r - len) / BEZEL));
    const m = 1 - Math.sqrt(1 - t * t); // lengkung kaca cembung: kuat di tepi, nol di tengah
    const i = (y * w + x) * 4;
    img.data[i] = 128 - (dx / len) * m * 127;
    img.data[i + 1] = 128 - (dy / len) * m * 127;
    img.data[i + 2] = 128;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL();
}

export function initLiquidGlass() {
  const nav = document.querySelector('.nav');
  if (!nav || !navigator.userAgentData) return;
  const holder = document.createElement('div');
  holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  holder.setAttribute('aria-hidden', 'true');
  document.body.append(holder);

  let n = 0, last = '';
  new ResizeObserver(() => {
    const w = nav.offsetWidth, h = nav.offsetHeight;
    if (!w || last === w + 'x' + h) return;
    last = w + 'x' + h;
    const id = 'lensa-' + ++n; // id baru supaya browser pasti menggambar ulang
    holder.innerHTML = `<svg width="0" height="0"><filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage href="${drawMap(w, h)}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="${SCALE}" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`;
    nav.style.setProperty('--lens', `url(#${id})`);
    nav.classList.add('lens');
  }).observe(nav);
}
