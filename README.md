# CHRONO-PBD Sejarah Tingkatan 1 (KP2027)

Papan 3D untuk dipaparkan oleh guru. Soalan, wang dan kad hak milik kekal dalam bentuk cetak.

## Fail dalam repositori
- `index.html`: aplikasi (boleh dipasang sebagai PWA)
- `CHRONO-PBD_Papan3D.html`: fail tunggal yang sama, untuk dimuat turun dan dibuka tanpa internet
- `sw.js`: service worker tetap. **Tidak perlu diubah.**
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `.nojekyll`

## Letak di GitHub Pages
1. Cipta repositori baharu (contoh: `chrono-pbd`) dan muat naik semua fail di atas.
2. Settings > Pages > Source: Deploy from a branch > `main` / `(root)` > Save.
3. Alamat: `https://<nama-anda>.github.io/chrono-pbd/`

## Pasang atau muat turun melalui web
Buka alamat itu. Di dalam aplikasi, Menu mempunyai dua pilihan:
- **Pasang sebagai aplikasi** (Chrome atau Edge; di iPad guna Share > Add to Home Screen)
- **Muat turun fail tunggal** untuk dibuka daripada pendrive tanpa internet

## Kemas kini
Ganti `index.html` dan `CHRONO-PBD_Papan3D.html` sahaja. `sw.js` tidak perlu diubah. Apabila peranti ada internet, versi baharu diambil dahulu; jika tiada internet, salinan terakhir digunakan. Jika versi lama masih tampil, muat semula sekali.

Data permainan disimpan dalam pelayar setiap peranti. Guna Menu > Simpan permainan ke fail untuk sandaran.
