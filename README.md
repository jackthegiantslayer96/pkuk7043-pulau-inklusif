# Pulau Inklusif PKUK7043

Prototype laman 3D interaktif untuk subjek **PKUK7043: Pengajian Pendidikan Inklusif / Inclusive Education Studies**.

## Konsep
- **Vibe C (Pulau Ilmu):** hub 3D dengan 10 nod topik.
- **Vibe A (Bilik Darjah 3D):** bila topik dipilih, kamera masuk ke ruang bilik darjah dengan hotspot.
- **Panel aksesibel:** kandungan topik/subtopik/contoh tetap boleh dibaca tanpa bergantung pada interaksi 3D.

## Stack (free)
- Vite + React
- React Three Fiber + Drei + Three.js
- Tailwind CSS v4
- Framer Motion
- Zustand
- Disyorkan deploy: **Cloudflare Pages** (static, bandwidth unlimited)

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

## Deploy Cloudflare Pages
1. Push repo ke GitHub.
2. Cloudflare Dashboard > Workers & Pages > Create > Pages > Connect to Git.
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`

## Struktur
- `src/content/topics.js` - data 10 topik PKUK7043
- `src/components/Scene.jsx` - dunia 3D (pulau, nod, bilik darjah, hotspot)
- `src/components/Overlay.jsx` - UI panel aksesibel
- `src/store.js` - state view/topik

## Nota aksesibiliti & prestasi
- Kandungan teks tersedia dalam panel.
- Hormat `prefers-reduced-motion`.
- Guna model GLB/GLTF teroptimum (Draco/gltf-transform) bila tambah aset 3D sebenar.
- Sediakan fallback 2D jika WebGL tiada.

## Sumber kandungan
Ringkasan disusun daripada nota PKUK7043 yang disediakan dalam projek ini. Semak semula dengan dokumen COS rasmi sebelum guna untuk pengajaran rasmi.
