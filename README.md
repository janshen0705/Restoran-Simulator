# 🍽️ Restoran Simulator — Perintis Game Studio

Game simulator restoran 3D. Bisa dimainkan di Android, PC, dan laptop langsung dari browser.

## 1. Main lewat GitHub Pages (PC + Android)

1. Buat repository baru di GitHub (publik).
2. Upload **semua isi zip ini** ke repository (termasuk folder `.github` dan file `.nojekyll`).
   - Lewat web: **Add file → Upload files**, seret semua isi folder hasil ekstrak.
   - Pastikan `index.html` ada di paling atas repository, bukan di dalam subfolder.
3. Buka **Settings → Pages → Build and deployment → Source**, pilih **GitHub Actions**.
4. Tunggu proses di tab **Actions** selesai (sekitar 1 menit). Alamat game:
   `https://NAMA-GITHUB-KAMU.github.io/NAMA-REPO/`

## 2. Pasang di Android seperti aplikasi (tanpa APK)

Buka alamat game di **Chrome Android**, lalu ketuk menu ⋮ → **Instal aplikasi** (atau **Tambahkan ke layar utama**).
Aplikasi akan terbuka layar penuh, landscape, dan bisa dimainkan offline setelah dibuka sekali.

## 3. Buat file APK (otomatis di GitHub)

1. Buka tab **Actions** di repository → pilih **Build APK** → **Run workflow**.
2. Tunggu sekitar 5–10 menit sampai selesai.
3. Pastikan GitHub Pages sudah aktif lebih dulu (langkah 1). Buka run yang berhasil, bagian **Artifacts** → unduh **RestoranSimulator-apk** (berisi `RestoranSimulator.apk`).
4. Kirim file APK ke HP, lalu pasang. Android akan meminta izin "Pasang dari sumber tidak dikenal".

Cara lain: beri tag versi (misalnya `v1.0`), maka APK otomatis terlampir di halaman **Releases**.

> APK ini bertipe *debug* (ditandatangani kunci debug), cukup untuk dipasang dan dibagikan langsung.
> Untuk Google Play Store, dibutuhkan APK/AAB *release* dengan keystore milikmu sendiri.

## 4. Main di PC / laptop

Buka alamat GitHub Pages di browser. Kontrol: WASD jalan, Spasi loncat, Shift lari, E interaksi, V ganti FPP/TPP.
Tidak bisa dibuka dengan klik dua kali `index.html` untuk fitur offline/PWA; gunakan alamat GitHub Pages
(atau jalankan server lokal: `python3 -m http.server` lalu buka `http://localhost:8000`).

## 5. Memperbarui game (otomatis, tanpa unduh/ekstrak lagi)

Cukup ganti **`index.html`** di repository:

1. Buka repository → klik `index.html` → ikon pensil ✏️ (atau **Add file → Upload files** lalu timpa `index.html`).
2. Tempel/unggah versi baru → **Commit changes**.
3. Selesai. GitHub otomatis men-deploy ulang dalam ±1 menit (lihat tab **Actions**).

Yang terjadi setelah itu:

| Cara main | Bagaimana update masuk |
|---|---|
| Browser PC / Android | Versi terbaru dimuat saat game dibuka atau di-refresh |
| PWA yang sudah dipasang | Saat dibuka dengan internet, game memuat versi baru dan memuat ulang sendiri |
| APK | APK memuat game dari alamat GitHub Pages, jadi **tidak perlu membuat atau memasang APK baru** |

Tanpa internet, game memakai salinan terakhir yang tersimpan, jadi tetap bisa dimainkan offline.
Nomor versi cache diisi otomatis dari kode commit, jadi tidak ada yang perlu diedit di `sw.js`.

> APK perlu dibuat ulang hanya kalau mengubah ikon, nama aplikasi, atau pengaturan Android.
> Buka APK sekali dengan internet agar salinan offline tersimpan. Pembukaan pertama tanpa internet tidak bisa memuat game.

## Isi paket

| File | Fungsi |
|---|---|
| `index.html` | Game (three.js sudah tertanam, jalan offline) |
| `manifest.webmanifest` | Pengaturan PWA: layar penuh + landscape |
| `sw.js` | Cache agar bisa offline |
| `icon-*.png` | Ikon aplikasi |
| `.github/workflows/pages.yml` | Deploy otomatis ke GitHub Pages |
| `.github/workflows/build-apk.yml` | Build APK otomatis (Capacitor) |
| `package.json`, `capacitor.config.json` | Konfigurasi pembungkus APK |
