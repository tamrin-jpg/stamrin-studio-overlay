# Tamrin Studio Overlay

Aplikasi web/desktop panel overlay dan kontrol live streaming (TikTok Live & YouTube Live) bertema **Dark Mode modern** dengan aksen oranye/kuning hangat.

## Fitur Utama
- **Onboarding 4 Langkah** & form koneksi akun TikTok/YouTube Live
- **Pasang di OBS / Overlay** dengan 8 widget, banner Mode Kentang (540x960, FPS 20), dan kustomisasi real-time
- **Dock Kontrol** interaktif (pencarian chat, filter `gift aja`, klik tampil ulang)
- **Tes Overlay (Coba tanpa live)** dengan 6 tombol simulasi & chip filter preview 9:16
- **Penyimpanan Lokal + Firebase Cloud** siap pakai

## Cara Menjalankan di Lokal
```bash
npm install
npm run dev
```
Aplikasi berjalan di `http://127.0.0.1:5173`.

## Deploy ke GitHub, Vercel & Firebase
1. **GitHub**: Buat repo baru, lalu jalankan `git init && git add . && git commit -m "Initial commit" && git push`.
2. **Vercel**: Import repo GitHub ke Vercel, tambahkan Environment Variables dari `.env.example`, lalu klik **Deploy**.
3. **Firebase**: Buat project di Firebase Console, aktifkan **Firestore Database**, dan salin config ke `.env`.
