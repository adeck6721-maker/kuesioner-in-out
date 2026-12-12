# Kuesioner IN-OUT Aceh Jaya

Aplikasi web satu halaman untuk wawancara nelayan (50 pertanyaan), bisa dipakai tanpa sinyal, dan
mengirim setiap wawancara yang selesai ke Google Sheet koordinator.

## Isi folder (semua harus ada di folder yang sama)
| Berkas | Fungsi |
|---|---|
| `index.html` | Aplikasi utama (jangan diedit) |
| `config.js` | **Satu-satunya berkas yang perlu diedit**: alamat dan kode rahasia sinkron ke Drive |
| `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png` | Mode offline dan ikon aplikasi |
| `apps-script-Code.gs` | Kode untuk ditempel di Google Apps Script (tidak ikut diunggah ke situs) |

## Mengisi config.js
Buka `config.js` dan isi `key` dengan kode yang sama dengan `KODE_RAHASIA` di Apps Script:

    window.SYNC_CONFIG = {
      url: "https://script.google.com/macros/s/.../exec",
      key: "kode-rahasia-anda"
    };

Isi hanya di antara tanda kutip. Jangan menghapus tanda kutip, koma, atau kurung kurawal.
Nilai di `config.js` dipakai lebih dulu daripada isian di HP. Setiap kali Apps Script di-deploy sebagai
**New deployment**, alamatnya berubah dan `config.js` harus diperbarui. Lebih aman memakai
Manage deployments > pensil > New version agar alamat tetap sama.
Kesalahan penulisan di `config.js` tidak merusak aplikasi, tetapi sinkron ke Drive tidak aktif
dan muncul pesan di layar.

## Memperbarui
Ganti berkas di GitHub, tunggu Vercel selesai, lalu buka aplikasi dua kali di HP.
