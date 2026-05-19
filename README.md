# School Attendance Dashboard

Modern responsive dashboard untuk monitoring presensi guru dan staf sekolah.

## Stack

- HTML5
- Tailwind CSS CDN
- Vanilla JavaScript ES Modules
- Chart.js
- SweetAlert2
- Lucide Icons

## Fitur

- Login demo dengan email/NIP dan session localStorage
- Dashboard kepala sekolah dengan ringkasan presensi dan chart
- Check-in/check-out mock dengan GPS, selfie, QR, dan WiFi readiness
- Manajemen guru dan staf
- Pengajuan izin/cuti dan approval status
- Laporan harian sampai tahunan dengan tombol export mock
- Pengaturan profil sekolah, jam kerja, toleransi terlambat, dan keamanan

## Cara Menjalankan

Buka `index.html` langsung di browser modern, atau jalankan dengan static server lokal.

Login demo:

- Email/NIP: `principal@school.test`
- Password: bebas, contoh `password`

## Catatan Backend

Folder `backend/` disiapkan untuk implementasi tahap lanjut memakai Firebase, Node.js + Express, atau Laravel. Skema awal yang disarankan:

- `users`: id, name, nip, role, email, password, photo
- `attendance`: id, user_id, check_in, check_out, location, selfie, status
- `permissions`: id, user_id, type, description, attachment, status
