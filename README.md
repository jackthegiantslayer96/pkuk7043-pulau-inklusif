# Pulau Inklusif PKUK7043

Laman web interaktif untuk subjek **PKUK7043: Pengajian Pendidikan Inklusif / Inclusive Education Studies**.

## Ciri utama
- **Vibe C (Pulau Ilmu):** hub 3D dengan 10 nod topik.
- **Vibe A (Bilik Darjah 3D):** bila topik dipilih, kamera masuk ke ruang bilik darjah dengan hotspot.
- **Mod Bacaan Aksesibel (2D):** kandungan penuh 10 topik boleh dibaca tanpa 3D.
- **Auto fallback:** bila WebGL tiada atau `prefers-reduced-motion` aktif, laman masuk mod bacaan 2D.

## Stack (percuma)
- Vite + React 19
- React Three Fiber + Drei + Three.js
- Tailwind CSS v4
- Framer Motion
- Zustand
- react-markdown + remark-gfm

## Jalankan lokal
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy ke Cloudflare Pages
1. Cipta repo GitHub kosong (contoh: `pkuk7043-3d-site`).
2. Dalam folder projek ini:
   ```bash
   git remote add origin https://github.com/<username>/pkuk7043-3d-site.git
   git branch -M main
   git push -u origin main
   ```
3. Buka Cloudflare Dashboard > **Workers & Pages** > **Create** > **Pages** > **Connect to Git**.
4. Pilih repo tersebut.
5. Tetapan build:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
6. Deploy. Selepas siap, Cloudflare bagi URL `*.pages.dev`.

## Deploy ke Vercel (alternatif)
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Struktur penting
- `src/content/topics.js` - data 10 topik PKUK7043
- `src/content/notes/` - nota penuh Markdown
- `src/components/Scene.jsx` - dunia 3D (pulau/bilik/hotspot)
- `src/components/Overlay.jsx` - panel UI dalam mod 3D
- `src/components/AccessibleContent.jsx` - mod bacaan aksesibel 2D
- `src/store.js` - state view/topik/mod

## Aksesibiliti
- Kandungan teks penuh tersedia dalam mod 2D dan panel 3D.
- Hormat `prefers-reduced-motion`.
- Skip link, fokus jelas, saiz butang minimum 44px, semantik/ARIA asas.
- 3D bukan satu-satunya cara akses kandungan.

## Nota prestasi
- `Scene` di-lazy-load.
- Three/R3F chunk masih besar (normal untuk stack 3D) - boleh improve dengan aset GLB teroptimum/Draco bila guna model sebenar.

## Sumber kandungan
Disusun daripada nota PKUK7043 yang disediakan dalam projek ini. Semak semula dengan dokumen COS rasmi sebelum guna untuk pengajaran rasmi.
