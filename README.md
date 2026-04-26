# Discord Message Purge 🧹

Script mandiri untuk menghapus pesan Anda di seluruh Server (Guilds) dan DM (Direct Messages) Discord secara massal. Dibuat khusus untuk membantu pemulihan akun setelah terkena serangan *phishing* atau *compromised token*.

## ✨ Fitur
- **Global Search & Destroy**: Menyisir 50-100 pesan terakhir di setiap channel teks pada semua server yang diikuti.
- **DM Cleaner**: Menghapus jejak pesan spam di daftar pesan pribadi (Direct Messages).
- **Rate Limit Handling**: Dilengkapi jeda waktu (delay) otomatis untuk mencegah akun terkena *flag* atau ban dari Discord.
- **Bypass 403 Errors**: Tetap berjalan meskipun ada channel yang tidak memiliki izin akses (Read-Only).

## ⚠️ Peringatan Penting
- **Gunakan dengan Risiko Sendiri**: Penggunaan script pihak ketiga untuk otomatisasi dapat melanggar *Terms of Service* Discord.
- **Keamanan Token**: Jangan pernah membagikan `Authorization Token` Anda kepada siapapun. Token adalah kunci akses penuh ke akun Anda.

## 🚀 Cara Penggunaan

### 1. Ambil Token Discord Anda
1. Buka Discord di Browser (Chrome/Edge).
2. Tekan `F12` atau `Ctrl+Shift+I` untuk membuka **Inspect Element**.
3. Pergi ke tab **Network**.
4. Kirim pesan acak di chat mana saja.
5. Cari request bernama `messages` di daftar Network, lihat bagian **Request Headers**, lalu salin nilai dari `authorization`.

### 2. Menjalankan Script
1. Buka tab **Console** di Inspect Element.
2. Copy seluruh kode dari file `scripts/main.js` di repositori ini.
3. Ganti bagian `PASTE_TOKEN_HERE` dengan token yang sudah Anda ambil.
4. Tekan **Enter** dan biarkan tab tetap terbuka hingga muncul pesan "KONFIRMASI FINAL".

## 📂 Struktur Repositori
- `scripts/main.js`: Script pembersihan massal (Server & DM).
- `scripts/simple-clean.js`: Script ringan untuk pembersihan di satu channel saja.

## 🛡️ Langkah Setelah Pembersihan
Sangat disarankan untuk melakukan hal berikut setelah script selesai berjalan:
1. Ganti password Discord (untuk me-reset token).
2. Aktifkan Two-Factor Authentication (2FA).
3. Cek *Authorized Apps* di pengaturan Discord dan hapus aplikasi mencurigakan.

## ⚖️ Lisensi
Proyek ini dilisensikan di bawah [MIT License](LICENSE).