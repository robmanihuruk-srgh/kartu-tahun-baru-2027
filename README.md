# Kilau 2027 — Generator Kartu Ucapan Tahun Baru (PWA Lintas Perangkat)

Aplikasi pembuat kartu ucapan Tahun Baru **Kilau 2027** berbasis **Progressive Web App (PWA)** yang dapat digunakan langsung di browser maupun diinstall seperti aplikasi asli di:
- **Windows 10 / 11** (Microsoft Edge, Google Chrome)
- **Android** (Google Chrome, Samsung Internet)
- **iOS / iPadOS** (Safari — *Tambah ke Layar Utama*)
- **HarmonyOS** (Huawei Browser / Petal / ArkWeb — *Tambahkan ke layar utama*)

## Fitur Utama
- **6 Template Mewah Tema Tahun Baru**: Midnight Gold, Ruby Festive, Emerald Gala, Rose Champagne, Ivory Botanical, dan Starlight Sapphire.
- **Kustomisasi Penuh**: 4 rasio (`1:1`, `9:16`, `4:5`, `16:9`), 4 tata letak bingkai, 4 gaya huruf, warna gradien/aksen/teks bebas, dan 8 inspirasi ucapan Bahasa Indonesia.
- **Foto Pribadi Lokal**: Unggah/seret foto dari galeri dengan bentuk bingkai Lengkung (Arch), Lingkaran, Polaroid, atau Latar Penuh, lengkap dengan filter warna & kontrol zoom/posisi.
- **Animasi Interaktif Real-time**: Kembang Api, Pesta Campuran, Konfeti Emas, Kilau Bintang, Lentera Malam, atau Statis. Ketuk kanvas kapan saja untuk meluncurkan kembang api!
- **Musik & Lagu Favorit**: Unggah lagu MP3/WAV/M4A/OGG pribadi (diproses 100% lokal di perangkat tanpa unggah ke server) atau pilih 3 musik instrumental bawaan berbasis Web Audio API yang bekerja offline.
- **Ekspor & Amplop Interaktif**: Unduh PNG HD, rekam Video Animasi `.webm`/`.mp4` lengkap dengan musik, bagikan via Web Share API, atau kirim tautan amplop digital bersegel emas.

## Cara Menjalankan Secara Lokal
```bash
cd kartu-tahun-baru
python3 -m http.server 8080
```
Lalu buka `http://localhost:8080` di browser.

## Cara Publikasi & Install di Semua Perangkat
Karena PWA membutuhkan **HTTPS** agar tombol install & mode offline (`sw.js`) aktif di semua OS, cukup unggah isi folder `kartu-tahun-baru/` ke salah satu layanan hosting statis gratis:
1. **Netlify Drop** — seret folder `kartu-tahun-baru` ke `https://app.netlify.com/drop`
2. **GitHub Pages** — push folder ke repo GitHub lalu aktifkan Pages
3. **Cloudflare Pages** / **Vercel** — deploy sebagai static site (tanpa perintah build)

### Opsional: Paket Native Store
Jika di masa depan ingin mendistribusikannya sebagai file installer native:
- **Windows (`.msix`/`.exe`) & Android (`.apk`/`.aab`)**: gunakan [PWABuilder](https://www.pwabuilder.com/) dengan URL HTTPS aplikasi.
- **HarmonyOS (`.hap` / Quick App)**: bungkus URL HTTPS ke dalam komponen `Web` / `ArkWeb` di DevEco Studio.
- **iOS**: langsung install via Safari (*Share → Tambah ke Layar Utama*) tanpa perlu App Store, atau bungkus dengan Capacitor bila ingin rilis ke App Store.
