// generate_manual_book.cjs
// Creates Manual Book PDF for Booknail Application
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const HTML_PATH = path.join(__dirname, 'Manual_Book_Booknail.html');
const PDF_PATH = path.join(__dirname, 'Manual_Book_Booknail.pdf');
const CHROME = String.raw`C:\Program Files\Google\Chrome\Application\chrome.exe`;

const html = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Manual Book - Aplikasi Booknail (Nail Glam Studio)</title>
<style>
@page {
    size: A4 portrait;
    margin: 25mm 20mm 20mm 25mm;
    @bottom-center {
        content: counter(page);
        font-family: "Times New Roman", Times, serif;
        font-size: 10pt;
    }
}
@page:first {
    @bottom-center { content: ""; }
}
* { box-sizing: border-box; }
body {
    font-family: "Times New Roman", Times, serif;
    font-size: 12pt;
    line-height: 1.6;
    color: #1a1a1a;
    margin: 0;
    padding: 20mm 22mm;
    background: #fff;
}
h1 { font-size: 18pt; font-weight: bold; text-align: center; text-transform: uppercase; margin: 0 0 1.5rem; line-height: 1.3; color: #B76E79; }
h2 { font-size: 14pt; font-weight: bold; margin: 2rem 0 0.8rem; color: #333; border-bottom: 2px solid #B76E79; padding-bottom: 6px; page-break-after: avoid; }
h3 { font-size: 12pt; font-weight: bold; margin: 1.5rem 0 0.5rem; color: #B76E79; page-break-after: avoid; }
h4 { font-size: 11pt; font-weight: bold; margin: 1rem 0 0.4rem; color: #555; }
p { text-align: justify; margin: 0 0 0.7rem; text-indent: 0; }
ol, ul { margin: 0.3rem 0 0.8rem 1.5rem; }
li { margin-bottom: 0.3rem; line-height: 1.5; }

.cover { text-align: center; padding: 3cm 1cm; page-break-after: always; }
.cover-logo { font-size: 48pt; font-weight: 900; color: #B76E79; letter-spacing: 3px; margin-bottom: 10px; font-family: Georgia, serif; }
.cover-logo span { color: #1C1B1B; }
.cover-subtitle { font-size: 14pt; color: #666; margin: 15px 0; }
.cover-title { font-size: 20pt; font-weight: bold; color: #333; margin: 30px 0; line-height: 1.4; border-top: 3px solid #B76E79; border-bottom: 3px solid #B76E79; padding: 20px 0; }
.cover-info { font-size: 11pt; color: #666; margin-top: 40px; line-height: 1.8; }
.cover-year { font-size: 16pt; font-weight: bold; color: #B76E79; margin-top: 30px; }

.toc { page-break-after: always; }
.toc h2 { text-align: center; border: none; }
.toc-item { display: flex; justify-content: space-between; align-items: baseline; padding: 4px 0; border-bottom: 1px dotted #ccc; font-size: 11pt; }
.toc-item.level2 { padding-left: 1.5rem; font-size: 10.5pt; }
.toc-item.level3 { padding-left: 3rem; font-size: 10pt; color: #555; }

.page-break { page-break-before: always; }

.step-box { background: #FBF9F8; border: 1px solid #DCD9D9; border-radius: 12px; padding: 16px 20px; margin: 12px 0; page-break-inside: avoid; }
.step-number { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 50%; background: #B76E79; color: white; font-weight: bold; font-size: 14pt; margin-right: 10px; vertical-align: middle; }
.step-title { font-weight: bold; font-size: 12pt; color: #333; vertical-align: middle; }
.step-desc { margin-top: 8px; font-size: 11pt; color: #444; line-height: 1.5; }

.info-box { background: #f0f9ff; border-left: 4px solid #3b82f6; padding: 12px 16px; margin: 12px 0; border-radius: 0 8px 8px 0; font-size: 11pt; page-break-inside: avoid; }
.info-box.warning { background: #fffbeb; border-left-color: #f59e0b; }
.info-box.success { background: #f0fdf4; border-left-color: #22c55e; }
.info-box.danger { background: #fef2f2; border-left-color: #ef4444; }

table { width: 100%; border-collapse: collapse; margin: 10px 0 16px; font-size: 10.5pt; page-break-inside: avoid; }
table th { background: #f1f5f9; color: #0f172a; font-weight: bold; text-align: left; padding: 8px 10px; border: 1px solid #94a3b8; }
table td { padding: 6px 10px; border: 1px solid #cbd5e1; vertical-align: top; }
table tr:nth-child(even) { background: #f8fafc; }

.badge { display: inline-block; padding: 2px 10px; border-radius: 20px; font-size: 9pt; font-weight: bold; }
.badge-pending { background: #fef3c7; color: #92400e; border: 1px solid #fcd34d; }
.badge-confirmed { background: #d1fae5; color: #065f46; border: 1px solid #6ee7b7; }
.badge-progress { background: #e0e7ff; color: #3730a3; border: 1px solid #c7d2fe; }
.badge-completed { background: #dcfce7; color: #166534; border: 1px solid #86efac; }
.badge-cancelled { background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5; }

.role-header { background: linear-gradient(135deg, #B76E79 0%, #96535D 100%); color: white; padding: 20px 24px; border-radius: 16px; margin: 2rem 0 1rem; text-align: center; }
.role-header h2 { color: white; border: none; margin: 0; padding: 0; font-size: 16pt; }
.role-header p { color: rgba(255,255,255,0.85); font-size: 11pt; margin: 6px 0 0; text-align: center; }

.flow-diagram { background: #FBF9F8; border: 2px solid #B76E79; border-radius: 16px; padding: 20px; margin: 15px 0; text-align: center; font-size: 11pt; page-break-inside: avoid; }
.flow-arrow { color: #B76E79; font-weight: bold; font-size: 14pt; margin: 0 8px; }
.flow-step { display: inline-block; background: white; border: 1px solid #DCD9D9; border-radius: 8px; padding: 6px 14px; margin: 4px 2px; font-weight: 600; font-size: 10pt; }
.flow-step.active { background: #B76E79; color: white; border-color: #B76E79; }

.menu-item { display: flex; align-items: flex-start; gap: 12px; padding: 10px 0; border-bottom: 1px solid #f0f0f0; }
.menu-icon { width: 36px; height: 36px; border-radius: 10px; background: #F4D7D4; color: #B76E79; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 14pt; flex-shrink: 0; }
.menu-info { flex: 1; }
.menu-info strong { display: block; font-size: 11pt; color: #333; }
.menu-info span { font-size: 10pt; color: #666; }

.screenshot-placeholder { background: linear-gradient(135deg, #f8f7f6 0%, #f0eeec 100%); border: 2px dashed #DCD9D9; border-radius: 12px; padding: 30px 20px; text-align: center; color: #999; font-size: 10pt; margin: 10px 0; font-style: italic; }

footer.doc-footer { margin-top: 3rem; padding-top: 1rem; border-top: 2px solid #B76E79; text-align: center; font-size: 9pt; color: #999; }
</style>
</head>
<body>

<!-- ==================== COVER PAGE ==================== -->
<div class="cover">
    <div class="cover-logo">Book<span>nail</span></div>
    <div class="cover-subtitle">Nail Glam Studio — Premium Nail Art Reservation System</div>
    <div class="cover-title">
        MANUAL BOOK<br>
        PANDUAN PENGGUNAAN APLIKASI<br>
        SISTEM RESERVASI LAYANAN NAIL ART<br>
        BERBASIS WEB (BOOKNAIL)
    </div>
    <div class="cover-info">
        <strong>Versi Aplikasi:</strong> 1.0<br>
        <strong>Platform:</strong> Web Application (Laravel)<br>
        <strong>Peran Pengguna:</strong> Pelanggan (Customer), Admin, Nail Artist (Terapis)<br>
        <strong>Disusun untuk:</strong> Nail Glam Studio<br>
    </div>
    <div class="cover-year">2026</div>
</div>

<!-- ==================== DAFTAR ISI ==================== -->
<div class="toc">
<h2>DAFTAR ISI</h2>

<div class="toc-item"><span>BAB 1 — PENDAHULUAN</span></div>
<div class="toc-item level2"><span>1.1 Tentang Aplikasi Booknail</span></div>
<div class="toc-item level2"><span>1.2 Peran Pengguna (Role)</span></div>
<div class="toc-item level2"><span>1.3 Kebutuhan Sistem</span></div>
<div class="toc-item level2"><span>1.4 Alur Status Reservasi</span></div>

<div class="toc-item"><span>BAB 2 — PANDUAN UNTUK PENGUNJUNG (VISITOR)</span></div>
<div class="toc-item level2"><span>2.1 Mengakses Halaman Utama (Homepage)</span></div>
<div class="toc-item level2"><span>2.2 Menjelajahi Katalog Layanan</span></div>
<div class="toc-item level2"><span>2.3 Registrasi Akun Baru</span></div>

<div class="toc-item"><span>BAB 3 — PANDUAN UNTUK PELANGGAN (CUSTOMER)</span></div>
<div class="toc-item level2"><span>3.1 Login ke Akun Pelanggan</span></div>
<div class="toc-item level2"><span>3.2 Dashboard Pelanggan</span></div>
<div class="toc-item level2"><span>3.3 Membuat Reservasi (Booking) — Multi-Step Wizard</span></div>
<div class="toc-item level3"><span>3.3.1 Step 1: Pilih Layanan</span></div>
<div class="toc-item level3"><span>3.3.2 Step 2: Pilih Jadwal & Nail Artist</span></div>
<div class="toc-item level3"><span>3.3.3 Step 3: Upload Desain Acuan</span></div>
<div class="toc-item level3"><span>3.3.4 Step 4: Konfirmasi & Pembayaran DP</span></div>
<div class="toc-item level2"><span>3.4 Upload Bukti Pembayaran DP</span></div>
<div class="toc-item level2"><span>3.5 Memantau Status Reservasi</span></div>
<div class="toc-item level2"><span>3.6 Memberikan Rating & Ulasan</span></div>
<div class="toc-item level2"><span>3.7 Notifikasi Push (Firebase Cloud Messaging)</span></div>
<div class="toc-item level2"><span>3.8 Poin Loyalitas</span></div>
<div class="toc-item level2"><span>3.9 Lupa Password (Reset via OTP)</span></div>

<div class="toc-item"><span>BAB 4 — PANDUAN UNTUK ADMIN (MANAGER STUDIO)</span></div>
<div class="toc-item level2"><span>4.1 Login Admin</span></div>
<div class="toc-item level2"><span>4.2 Dashboard Admin</span></div>
<div class="toc-item level2"><span>4.3 Manajemen Kategori Layanan</span></div>
<div class="toc-item level2"><span>4.4 Manajemen Layanan (Service)</span></div>
<div class="toc-item level2"><span>4.5 Manajemen Nail Artist (Terapis)</span></div>
<div class="toc-item level2"><span>4.6 Pengaturan Jadwal Shift Terapis</span></div>
<div class="toc-item level2"><span>4.7 Manajemen Cuti / Libur Terapis</span></div>
<div class="toc-item level2"><span>4.8 Manajemen Reservasi & Verifikasi Pembayaran DP</span></div>
<div class="toc-item level2"><span>4.9 Input Reservasi Walk-In</span></div>
<div class="toc-item level2"><span>4.10 Upgrade Layanan & Efek Domino Jadwal</span></div>
<div class="toc-item level2"><span>4.11 Manajemen Portofolio / Galeri</span></div>
<div class="toc-item level2"><span>4.12 Jadwal Appointment Mingguan</span></div>
<div class="toc-item level2"><span>4.13 Laporan & Ekspor Data (PDF / CSV)</span></div>

<div class="toc-item"><span>BAB 5 — PANDUAN UNTUK NAIL ARTIST (TERAPIS)</span></div>
<div class="toc-item level2"><span>5.1 Login Nail Artist</span></div>
<div class="toc-item level2"><span>5.2 Dashboard Portal Teknisi</span></div>
<div class="toc-item level2"><span>5.3 Konfirmasi Jadwal (2-Way Confirmation)</span></div>
<div class="toc-item level2"><span>5.4 Mulai Perawatan (Start Treatment)</span></div>
<div class="toc-item level2"><span>5.5 Selesaikan Perawatan (Complete)</span></div>
<div class="toc-item level2"><span>5.6 Tolak / Laporkan Bentrok Jadwal</span></div>
<div class="toc-item level2"><span>5.7 Toggle Status On-Duty / Istirahat</span></div>
<div class="toc-item level2"><span>5.8 Melihat Rating & Ulasan Pribadi</span></div>

<div class="toc-item"><span>BAB 6 — ALUR TRANSAKSI LENGKAP (END-TO-END)</span></div>
<div class="toc-item"><span>BAB 7 — TROUBLESHOOTING & FAQ</span></div>
</div>

<!-- ==================== BAB 1 ==================== -->
<div class="page-break"></div>
<h1>BAB 1 — PENDAHULUAN</h1>

<h2>1.1 Tentang Aplikasi Booknail</h2>
<p><strong>Booknail</strong> adalah aplikasi web sistem reservasi layanan nail art yang dirancang khusus untuk UMKM <strong>Nail Glam Studio</strong>. Aplikasi ini mengotomatisasi seluruh proses pemesanan janji temu dari pemilihan layanan, penjadwalan teknisi, pengunggahan desain acuan kuku, pembayaran uang muka (DP), hingga notifikasi real-time menggunakan <strong>Google Firebase Cloud Messaging (FCM)</strong>.</p>

<p>Fitur utama aplikasi Booknail meliputi:</p>
<ul>
    <li><strong>Reservasi Multi-Step Wizard</strong> — Alur booking 4 langkah yang intuitif dan responsif.</li>
    <li><strong>Slot Availability Engine</strong> — Algoritma anti-double-booking berbasis durasi layanan kumulatif.</li>
    <li><strong>Verifikasi Pembayaran DP</strong> — Upload bukti transfer dan verifikasi oleh Admin.</li>
    <li><strong>Notifikasi Push Real-Time (FCM)</strong> — Pemberitahuan otomatis via browser tanpa WhatsApp.</li>
    <li><strong>Panel Teknisi (Nail Artist)</strong> — Dashboard khusus terapis untuk konfirmasi dan eksekusi sesi.</li>
    <li><strong>Walk-In Booking</strong> — Input pelanggan langsung di studio tanpa perlu DP online.</li>
    <li><strong>Upgrade Layanan & Cascade Shift</strong> — Perpanjangan durasi dengan efek domino otomatis.</li>
    <li><strong>Laporan & Ekspor</strong> — Rekapitulasi transaksi dalam format PDF dan CSV/Excel.</li>
    <li><strong>Poin Loyalitas</strong> — Sistem reward otomatis untuk pelanggan setia.</li>
</ul>

<h2>1.2 Peran Pengguna (Role)</h2>
<table>
    <tr><th>Peran</th><th>Deskripsi</th><th>Akses Menu</th></tr>
    <tr><td><strong>Visitor</strong></td><td>Pengunjung tanpa akun. Dapat melihat katalog layanan, galeri, profil terapis, dan melakukan registrasi.</td><td>Homepage, Katalog Layanan, Galeri, Register, Login</td></tr>
    <tr><td><strong>Customer</strong></td><td>Pelanggan terdaftar. Dapat membuat reservasi, upload desain, upload bukti DP, memantau status booking, memberikan ulasan.</td><td>Dashboard, Booking Wizard, Riwayat, Review, Profil</td></tr>
    <tr><td><strong>Admin</strong></td><td>Pengelola studio. Mengelola master data, verifikasi pembayaran, jadwal terapis, input walk-in, laporan.</td><td>Panel Admin lengkap (semua modul)</td></tr>
    <tr><td><strong>Nail Artist</strong></td><td>Terapis/teknisi studio. Mengonfirmasi jadwal, mulai & selesaikan perawatan, lihat rating.</td><td>Portal Teknisi (Artisan Dashboard)</td></tr>
</table>

<h2>1.3 Kebutuhan Sistem</h2>
<table>
    <tr><th>Komponen</th><th>Spesifikasi Minimum</th></tr>
    <tr><td>Browser</td><td>Google Chrome 90+, Mozilla Firefox 88+, Microsoft Edge 90+, Safari 14+</td></tr>
    <tr><td>Koneksi Internet</td><td>Minimal 1 Mbps (stabil) untuk operasional dan notifikasi FCM</td></tr>
    <tr><td>Perangkat</td><td>Desktop, Laptop, Tablet, atau Smartphone (tampilan responsif)</td></tr>
    <tr><td>Notifikasi</td><td>Browser mendukung Web Push Notification (izinkan saat diminta)</td></tr>
</table>

<h2>1.4 Alur Status Reservasi</h2>
<p>Setiap reservasi melewati siklus status berikut:</p>
<div class="flow-diagram">
    <span class="flow-step active">Pending</span>
    <span class="flow-arrow">→</span>
    <span class="flow-step">DP Uploaded</span>
    <span class="flow-arrow">→</span>
    <span class="flow-step">Confirmed</span>
    <span class="flow-arrow">→</span>
    <span class="flow-step">In Progress</span>
    <span class="flow-arrow">→</span>
    <span class="flow-step active">Completed</span>
    <br><br>
    <span style="font-size:10pt; color:#666;">* Dapat dibatalkan (Cancelled) kapan saja sebelum Completed oleh Admin atau Pelanggan.</span>
</div>

<table>
    <tr><th>Status</th><th>Keterangan</th></tr>
    <tr><td><span class="badge badge-pending">Pending</span></td><td>Reservasi baru dibuat. Menunggu pelanggan upload bukti DP.</td></tr>
    <tr><td><span class="badge badge-pending">Pending Confirmation</span></td><td>Bukti DP sudah diupload, menunggu verifikasi Admin.</td></tr>
    <tr><td><span class="badge badge-confirmed">Confirmed</span></td><td>Pembayaran DP disetujui Admin. Jadwal terkunci.</td></tr>
    <tr><td><span class="badge badge-progress">In Progress</span></td><td>Perawatan sedang dikerjakan oleh Nail Artist.</td></tr>
    <tr><td><span class="badge badge-completed">Completed</span></td><td>Perawatan selesai. Pelanggan dapat memberikan ulasan.</td></tr>
    <tr><td><span class="badge badge-cancelled">Cancelled</span></td><td>Reservasi dibatalkan oleh Admin atau pelanggan.</td></tr>
</table>

<!-- ==================== BAB 2 ==================== -->
<div class="page-break"></div>
<div class="role-header">
    <h2>BAB 2 — PANDUAN UNTUK PENGUNJUNG (VISITOR)</h2>
    <p>Panduan untuk pengguna yang belum memiliki akun</p>
</div>

<h2>2.1 Mengakses Halaman Utama (Homepage)</h2>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Buka Browser</span>
    <div class="step-desc">Buka browser web (disarankan Google Chrome) dan ketikkan URL website: <strong>https://booknail.test</strong> atau domain studio yang telah ditentukan.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Halaman Landing Page</span>
    <div class="step-desc">Anda akan melihat halaman utama (homepage) Booknail yang menampilkan:
        <ul style="margin-top:6px">
            <li><strong>Hero Section</strong> — Tagline dan tombol "Booking Sekarang"</li>
            <li><strong>Katalog Layanan</strong> — Daftar kategori layanan (Manicure, Pedicure, Nail Art, Extension, Treatment)</li>
            <li><strong>Galeri Portofolio</strong> — Hasil karya nail art dari studio</li>
            <li><strong>Profil Nail Artist</strong> — Daftar terapis beserta rating dan spesialisasi</li>
            <li><strong>Testimoni Pelanggan</strong> — Ulasan dari pelanggan sebelumnya</li>
        </ul>
    </div>
</div>

<h2>2.2 Menjelajahi Katalog Layanan</h2>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Klik Menu "Layanan" di Navbar</span>
    <div class="step-desc">Pada menu navigasi atas, klik <strong>Layanan</strong> untuk membuka halaman katalog lengkap.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Lihat Detail Layanan</span>
    <div class="step-desc">Setiap layanan menampilkan: <strong>nama layanan</strong>, <strong>kategori</strong>, <strong>estimasi durasi pengerjaan</strong> (dalam menit), dan <strong>harga</strong>. Klik pada kartu layanan untuk melihat detail lebih lengkap termasuk deskripsi dan foto representatif.</div>
</div>

<h2>2.3 Registrasi Akun Baru</h2>
<p>Untuk membuat reservasi, Anda perlu mendaftarkan akun terlebih dahulu.</p>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Klik "Daftar Akun Baru"</span>
    <div class="step-desc">Pada halaman login, klik tombol <strong>"Daftar Akun Baru"</strong> yang terletak di bagian bawah formulir login, atau klik link <strong>"Belum punya akun?"</strong>.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Isi Formulir Registrasi</span>
    <div class="step-desc">Lengkapi formulir pendaftaran dengan data berikut:
        <table style="margin-top:8px">
            <tr><th>Field</th><th>Keterangan</th><th>Wajib</th></tr>
            <tr><td>Name</td><td>Nama lengkap Anda</td><td>Ya</td></tr>
            <tr><td>Email</td><td>Alamat email aktif (akan digunakan untuk login)</td><td>Ya</td></tr>
            <tr><td>Password</td><td>Kata sandi minimal 8 karakter</td><td>Ya</td></tr>
            <tr><td>Confirm Password</td><td>Ketik ulang kata sandi yang sama</td><td>Ya</td></tr>
        </table>
    </div>
</div>
<div class="step-box">
    <span class="step-number">3</span><span class="step-title">Klik "Register"</span>
    <div class="step-desc">Setelah mengisi semua field, klik tombol <strong>Register</strong>. Sistem akan menyimpan akun Anda dan mengarahkan ke halaman login.</div>
</div>

<div class="info-box success">
    <strong>✅ Tips:</strong> Pastikan email yang didaftarkan aktif dan valid karena akan digunakan untuk verifikasi akun dan reset password di kemudian hari.
</div>

<!-- ==================== BAB 3 ==================== -->
<div class="page-break"></div>
<div class="role-header">
    <h2>BAB 3 — PANDUAN UNTUK PELANGGAN (CUSTOMER)</h2>
    <p>Panduan lengkap dari login hingga transaksi berhasil</p>
</div>

<h2>3.1 Login ke Akun Pelanggan</h2>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Akses Halaman Login</span>
    <div class="step-desc">Klik tombol <strong>"Masuk"</strong> pada navbar atau buka URL <strong>/login</strong>.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Masukkan Kredensial</span>
    <div class="step-desc">
        <ul>
            <li><strong>Email:</strong> Masukkan alamat email yang terdaftar</li>
            <li><strong>Password:</strong> Masukkan kata sandi akun Anda</li>
            <li><strong>Remember me:</strong> Centang jika ingin tetap login di perangkat ini</li>
        </ul>
    </div>
</div>
<div class="step-box">
    <span class="step-number">3</span><span class="step-title">Klik "Log in"</span>
    <div class="step-desc">Tekan tombol <strong>Log in</strong>. Jika berhasil, Anda akan diarahkan ke <strong>Dashboard Pelanggan</strong>.</div>
</div>

<h2>3.2 Dashboard Pelanggan</h2>
<p>Setelah berhasil login, Anda akan melihat Dashboard yang menampilkan:</p>
<ul>
    <li><strong>VIP Member Card</strong> — Kartu loyalitas yang menampilkan nama Anda dan saldo poin loyalitas (1 poin = Rp 100 diskon).</li>
    <li><strong>Statistik Ringkas:</strong>
        <ul>
            <li>Booking Akan Datang — Jumlah reservasi yang belum dikerjakan</li>
            <li>Selesai Dikerjakan — Jumlah booking yang sudah completed</li>
            <li>Total Belanja — Akumulasi total pengeluaran Anda</li>
            <li>Review Diberikan — Jumlah ulasan yang sudah Anda tulis</li>
        </ul>
    </li>
    <li><strong>Riwayat Booking Saya</strong> — Daftar lengkap semua reservasi (dengan status, kode booking, teknisi, tanggal, harga).</li>
    <li><strong>Tombol "Booking Baru"</strong> — Shortcut untuk membuat reservasi baru.</li>
</ul>

<h2>3.3 Membuat Reservasi (Booking) — Multi-Step Wizard</h2>
<p>Proses reservasi di Booknail menggunakan sistem wizard 4 langkah yang mudah dan intuitif:</p>
<div class="flow-diagram">
    <span class="flow-step active">Step 1<br><small>Pilih Layanan</small></span>
    <span class="flow-arrow">→</span>
    <span class="flow-step">Step 2<br><small>Jadwal & Artist</small></span>
    <span class="flow-arrow">→</span>
    <span class="flow-step">Step 3<br><small>Upload Desain</small></span>
    <span class="flow-arrow">→</span>
    <span class="flow-step">Step 4<br><small>Konfirmasi & DP</small></span>
</div>

<h3>3.3.1 Step 1: Pilih Layanan</h3>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Klik "Booking" atau "Booking Sekarang"</span>
    <div class="step-desc">Dari navbar atau dashboard, klik tombol <strong>Booking</strong> untuk membuka wizard pemesanan.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Pilih Satu atau Lebih Layanan</span>
    <div class="step-desc">Klik pada kartu layanan yang diinginkan. Anda dapat memilih <strong>lebih dari satu layanan</strong> dalam satu kali booking (contoh: Basic Manicure + Nail Art Custom). Setiap kartu menampilkan:
        <ul>
            <li>Nama layanan dan kategori</li>
            <li>Estimasi durasi pengerjaan (menit)</li>
            <li>Harga layanan</li>
        </ul>
    </div>
</div>
<div class="step-box">
    <span class="step-number">3</span><span class="step-title">Periksa Ringkasan di Sidebar</span>
    <div class="step-desc">Di sidebar kanan (atau di bawah pada mobile), sistem menampilkan ringkasan otomatis:
        <ul>
            <li><strong>Jumlah layanan</strong> yang dipilih</li>
            <li><strong>Total durasi</strong> (jam & menit)</li>
            <li><strong>Subtotal harga</strong></li>
            <li><strong>Estimasi DP (30%)</strong></li>
        </ul>
    </div>
</div>
<div class="step-box">
    <span class="step-number">4</span><span class="step-title">Klik "Lanjut ke Step 2"</span>
    <div class="step-desc">Setelah memilih minimal 1 layanan, klik <strong>Lanjut ke Step 2 →</strong>.</div>
</div>

<h3>3.3.2 Step 2: Pilih Jadwal & Nail Artist</h3>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Pilih Tanggal Janji Temu</span>
    <div class="step-desc">Klik pada kalender untuk memilih tanggal perawatan yang diinginkan. Tanggal yang sudah lewat tidak dapat dipilih.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Pilih Nail Artist (Terapis)</span>
    <div class="step-desc">Pilih teknisi yang Anda inginkan dari daftar terapis yang tersedia. Setiap terapis menampilkan nama, foto, dan rating.</div>
</div>
<div class="step-box">
    <span class="step-number">3</span><span class="step-title">Pilih Slot Waktu yang Tersedia</span>
    <div class="step-desc">Sistem akan menampilkan <strong>slot waktu (interval 30 menit)</strong> yang tersedia berdasarkan:
        <ul>
            <li>Jadwal shift terapis pada hari tersebut</li>
            <li>Jadwal cuti/libur terapis</li>
            <li>Booking lain yang sudah ada (menghindari bentrok)</li>
            <li>Total durasi layanan yang Anda pilih</li>
        </ul>
        Hanya slot yang <strong>benar-benar kosong</strong> dan cukup untuk durasi total layanan Anda yang ditampilkan. Klik salah satu slot untuk memilihnya.
    </div>
</div>
<div class="info-box warning">
    <strong>⚠️ Penting:</strong> Jika tidak ada slot yang tersedia, coba pilih tanggal lain atau terapis lain. Slot dapat habis jika banyak pelanggan memesan di waktu yang sama.
</div>

<h3>3.3.3 Step 3: Upload Desain Acuan (Opsional)</h3>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Upload Foto Referensi Desain Kuku</span>
    <div class="step-desc">Jika Anda memiliki contoh desain kuku yang diinginkan, klik area upload dan pilih file gambar (JPG/PNG, maks 2MB). Pratinjau foto akan muncul secara otomatis.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Tambahkan Catatan Khusus (Opsional)</span>
    <div class="step-desc">Tuliskan catatan preferensi khusus, misalnya: <em>"Minta warna nude pink, tambah glitter di jari manis"</em>.</div>
</div>
<div class="step-box">
    <span class="step-number">3</span><span class="step-title">Klik "Lanjut" atau "Lewati"</span>
    <div class="step-desc">Step ini bersifat <strong>opsional</strong>. Klik lanjut untuk ke step berikutnya.</div>
</div>

<h3>3.3.4 Step 4: Konfirmasi & Pembayaran DP</h3>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Periksa Ringkasan Reservasi</span>
    <div class="step-desc">Pastikan semua detail benar:
        <ul>
            <li>Layanan yang dipilih</li>
            <li>Tanggal dan jam janji temu</li>
            <li>Nail Artist yang dipilih</li>
            <li>Total harga dan nominal DP (30%)</li>
        </ul>
    </div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Redeem Poin Loyalitas (Opsional)</span>
    <div class="step-desc">Jika Anda memiliki poin loyalitas, masukkan jumlah poin yang ingin digunakan. Setiap 100 poin = Rp 10.000 diskon. Klik <strong>"Gunakan Semua"</strong> untuk memakai semua poin, atau <strong>"Reset"</strong> untuk tidak menggunakan poin.</div>
</div>
<div class="step-box">
    <span class="step-number">3</span><span class="step-title">Klik "Konfirmasi & Buat Reservasi"</span>
    <div class="step-desc">Tekan tombol konfirmasi. Sistem akan:
        <ul>
            <li>Memvalidasi ketersediaan slot secara final (mencegah race condition)</li>
            <li>Membuat kode booking unik (format: <strong>BNyymmddNNN</strong>)</li>
            <li>Menyimpan transaksi dengan status <strong>Pending</strong></li>
            <li>Menampilkan instruksi pembayaran DP</li>
        </ul>
    </div>
</div>
<div class="info-box success">
    <strong>✅ Berhasil!</strong> Reservasi Anda berhasil dibuat. Lanjutkan dengan mengupload bukti pembayaran DP agar reservasi dikonfirmasi oleh Admin.
</div>

<h2>3.4 Upload Bukti Pembayaran DP</h2>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Buka Dashboard → Riwayat Booking</span>
    <div class="step-desc">Pada dashboard, cari booking dengan status <strong>Pending</strong>. Klik tombol <strong>"Upload Bukti DP"</strong>.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Transfer Uang Muka (DP)</span>
    <div class="step-desc">Lakukan transfer bank sesuai nominal DP (30% dari total harga) ke rekening studio yang tertera.</div>
</div>
<div class="step-box">
    <span class="step-number">3</span><span class="step-title">Upload Foto Resi Transfer</span>
    <div class="step-desc">Klik tombol upload, pilih foto bukti transfer (JPG/PNG, maks 2MB). Pastikan foto jelas dan menampilkan:
        <ul>
            <li>Nominal transfer</li>
            <li>Tanggal transfer</li>
            <li>Nama pengirim</li>
        </ul>
    </div>
</div>
<div class="step-box">
    <span class="step-number">4</span><span class="step-title">Kirim Bukti</span>
    <div class="step-desc">Klik <strong>Upload Bukti Pembayaran</strong>. Status reservasi akan berubah menjadi <strong>Menunggu Verifikasi</strong>. Admin akan memeriksa dan mengkonfirmasi pembayaran Anda.</div>
</div>

<h2>3.5 Memantau Status Reservasi</h2>
<p>Pada Dashboard, setiap booking menampilkan status terkini:</p>
<table>
    <tr><th>Badge Status</th><th>Artinya</th><th>Tindakan Anda</th></tr>
    <tr><td><span class="badge badge-pending">Pending</span></td><td>Belum upload bukti DP</td><td>Segera upload bukti transfer DP</td></tr>
    <tr><td><span class="badge badge-pending">Menunggu Verifikasi</span></td><td>Bukti DP sudah diupload</td><td>Tunggu Admin memverifikasi</td></tr>
    <tr><td><span class="badge badge-confirmed">Confirmed</span></td><td>DP disetujui, jadwal terkunci</td><td>Datang sesuai jadwal</td></tr>
    <tr><td><span class="badge badge-progress">In Progress</span></td><td>Perawatan sedang dikerjakan</td><td>Nikmati perawatan ✨</td></tr>
    <tr><td><span class="badge badge-completed">Completed</span></td><td>Perawatan selesai</td><td>Berikan rating & ulasan</td></tr>
</table>

<h2>3.6 Memberikan Rating & Ulasan</h2>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Temukan Booking Berstatus "Completed"</span>
    <div class="step-desc">Pada Dashboard, cari booking yang berstatus <strong>Completed</strong> dan terdapat tombol <strong>"Beri Review"</strong>.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Beri Rating Bintang (1-5)</span>
    <div class="step-desc">Klik bintang sesuai tingkat kepuasan Anda (1 = Sangat Tidak Puas, 5 = Sangat Puas). Hover untuk pratinjau.</div>
</div>
<div class="step-box">
    <span class="step-number">3</span><span class="step-title">Tulis Ulasan (Opsional)</span>
    <div class="step-desc">Tuliskan komentar tentang pengalaman perawatan Anda. Ulasan akan ditampilkan di profil teknisi.</div>
</div>
<div class="step-box">
    <span class="step-number">4</span><span class="step-title">Kirim Review</span>
    <div class="step-desc">Klik <strong>Kirim Ulasan</strong>. Review hanya dapat diberikan <strong>satu kali per booking</strong>.</div>
</div>

<h2>3.7 Notifikasi Push (Firebase Cloud Messaging)</h2>
<p>Booknail menggunakan <strong>Google Firebase Cloud Messaging (FCM)</strong> untuk mengirim notifikasi real-time langsung ke browser Anda.</p>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Izinkan Notifikasi Browser</span>
    <div class="step-desc">Saat pertama kali login, browser akan menampilkan popup permintaan izin notifikasi. Klik <strong>"Allow"</strong> atau <strong>"Izinkan"</strong>. Badge status notifikasi di navbar akan berubah menjadi hijau.</div>
</div>
<p>Anda akan menerima notifikasi saat:</p>
<ul>
    <li>Pembayaran DP disetujui oleh Admin</li>
    <li>Pembayaran DP ditolak (beserta alasan)</li>
    <li>Jadwal perawatan dimulai</li>
    <li>Perawatan selesai (mendapat poin loyalitas)</li>
    <li>Ada penyesuaian jadwal (cascade shift)</li>
</ul>

<h2>3.8 Poin Loyalitas</h2>
<p>Setiap booking yang selesai (<em>Completed</em>), pelanggan mendapatkan poin loyalitas secara otomatis. Poin dapat digunakan sebagai potongan harga pada booking berikutnya dengan ketentuan:</p>
<ul>
    <li><strong>1 poin = Rp 100</strong> nilai diskon</li>
    <li><strong>Setiap 100 poin = Rp 10.000</strong> potongan</li>
    <li>Saldo poin ditampilkan pada <strong>VIP Member Card</strong> di dashboard</li>
</ul>

<h2>3.9 Lupa Password (Reset via OTP)</h2>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Klik "Forgot your password?"</span>
    <div class="step-desc">Pada halaman login, klik link <strong>"Forgot your password?"</strong>.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Masukkan Email</span>
    <div class="step-desc">Masukkan alamat email terdaftar. Sistem akan mengirimkan kode OTP ke email tersebut.</div>
</div>
<div class="step-box">
    <span class="step-number">3</span><span class="step-title">Masukkan OTP & Password Baru</span>
    <div class="step-desc">Ketikkan kode OTP yang diterima via email, lalu masukkan password baru. Klik <strong>Reset Password</strong>.</div>
</div>

<!-- ==================== BAB 4 ==================== -->
<div class="page-break"></div>
<div class="role-header">
    <h2>BAB 4 — PANDUAN UNTUK ADMIN (MANAGER STUDIO)</h2>
    <p>Panduan pengelolaan studio melalui Panel Admin</p>
</div>

<h2>4.1 Login Admin</h2>
<p>Admin menggunakan halaman login yang sama dengan pelanggan (<strong>/login</strong>). Gunakan akun email yang telah didaftarkan dengan role <strong>Admin</strong> oleh super administrator. Setelah berhasil login, sistem otomatis mendeteksi peran Admin dan menampilkan <strong>Dashboard Admin</strong>.</p>

<h2>4.2 Dashboard Admin</h2>
<p>Dashboard Admin menampilkan informasi operasional studio secara real-time:</p>
<ul>
    <li><strong>5 Kartu Statistik:</strong>
        <ul>
            <li>Booking Hari Ini — Total reservasi untuk tanggal hari ini</li>
            <li>Menunggu DP — Booking yang menunggu verifikasi pembayaran</li>
            <li>Terkonfirmasi — Booking yang DP-nya telah disetujui</li>
            <li>Revenue Hari Ini — Total pendapatan hari ini</li>
            <li>Revenue Bulan Ini — Total pendapatan bulan berjalan</li>
        </ul>
    </li>
    <li><strong>Tabel Booking Terbaru</strong> — 8 transaksi terakhir beserta kode, nama customer, artist, tanggal, status, dan total harga.</li>
    <li><strong>Daftar Nail Artist</strong> — Profil terapis aktif beserta rating rata-rata.</li>
    <li><strong>Tombol "+ Input Walk-In"</strong> — Shortcut untuk mendaftarkan pelanggan langsung.</li>
</ul>

<h2>4.3 Manajemen Kategori Layanan</h2>
<p>Akses: <strong>Panel Admin → Kategori</strong> (<code>/admin/categories</code>)</p>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Lihat Daftar Kategori</span>
    <div class="step-desc">Halaman menampilkan semua kategori layanan (Manicure, Pedicure, Extension, Custom Art, Treatment) beserta ikon dan status aktif.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Tambah Kategori Baru</span>
    <div class="step-desc">Klik <strong>"+ Tambah Kategori"</strong>. Isi formulir:
        <table style="margin-top:6px"><tr><th>Field</th><th>Keterangan</th></tr>
            <tr><td>Nama Kategori</td><td>Nama kelompok layanan (contoh: Nail Art)</td></tr>
            <tr><td>Slug</td><td>URL-friendly name (otomatis dari nama)</td></tr>
            <tr><td>Icon</td><td>Pilih ikon dari daftar (Lucide icons)</td></tr>
            <tr><td>Status</td><td>Aktif / Non-Aktif</td></tr>
        </table>
    </div>
</div>
<div class="step-box">
    <span class="step-number">3</span><span class="step-title">Edit / Hapus Kategori</span>
    <div class="step-desc">Klik tombol <strong>Edit</strong> untuk mengubah atau <strong>Hapus</strong> untuk menghapus kategori.</div>
</div>

<h2>4.4 Manajemen Layanan (Service)</h2>
<p>Akses: <strong>Panel Admin → Layanan</strong> (<code>/admin/services</code>)</p>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Lihat Daftar Layanan</span>
    <div class="step-desc">Tabel menampilkan: ID, Nama Layanan, Kategori, Harga, Durasi (menit), Status, dan Foto.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Tambah Layanan Baru</span>
    <div class="step-desc">Klik <strong>"+ Tambah Layanan"</strong>. Isi formulir lengkap:
        <table style="margin-top:6px"><tr><th>Field</th><th>Keterangan</th></tr>
            <tr><td>Nama Layanan</td><td>Contoh: "Basic Manicure", "Nail Art Custom Full 10 Kuku"</td></tr>
            <tr><td>Kategori</td><td>Pilih dari kategori yang sudah dibuat</td></tr>
            <tr><td>Harga (Rp)</td><td>Tarif layanan (contoh: 150000)</td></tr>
            <tr><td>Durasi (Menit)</td><td>Estimasi waktu pengerjaan (contoh: 60)</td></tr>
            <tr><td>Deskripsi</td><td>Penjelasan detail layanan</td></tr>
            <tr><td>Foto</td><td>Upload gambar representatif layanan</td></tr>
            <tr><td>Status</td><td>Aktif / Non-Aktif</td></tr>
        </table>
    </div>
</div>

<h2>4.5 Manajemen Nail Artist (Terapis)</h2>
<p>Akses: <strong>Panel Admin → Nail Artist</strong> (<code>/admin/artists</code>)</p>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Lihat & Kelola Terapis</span>
    <div class="step-desc">Halaman menampilkan daftar terapis beserta: nama, foto, bio, status keaktifan, dan tombol aksi.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Tambah Nail Artist Baru</span>
    <div class="step-desc">Klik <strong>"+ Tambah Artist"</strong>. Formulir berisi: User (pilih dari akun terdaftar dengan role Nail Artist), Bio, Foto, Spesialisasi, dan Status Aktif.</div>
</div>
<div class="step-box">
    <span class="step-number">3</span><span class="step-title">Toggle Status Aktif</span>
    <div class="step-desc">Klik tombol <strong>Toggle Status</strong> untuk mengaktifkan atau menonaktifkan terapis. Terapis non-aktif tidak akan muncul di pemilihan booking pelanggan.</div>
</div>

<h2>4.6 Pengaturan Jadwal Shift Terapis</h2>
<p>Akses: <strong>Panel Admin → Jadwal Shift</strong> (<code>/admin/schedules</code>)</p>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Atur Jam Kerja Mingguan</span>
    <div class="step-desc">Untuk setiap terapis, atur jadwal shift mingguan:
        <ul>
            <li><strong>Hari</strong> — Senin s/d Minggu (0 = Minggu, 6 = Sabtu)</li>
            <li><strong>Jam Mulai</strong> — Waktu mulai shift (contoh: 09:00)</li>
            <li><strong>Jam Selesai</strong> — Waktu akhir shift (contoh: 18:00)</li>
            <li><strong>Status Libur</strong> — Centang jika terapis libur pada hari tersebut</li>
        </ul>
    </div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Simpan Jadwal (Bulk)</span>
    <div class="step-desc">Klik <strong>Simpan Jadwal</strong> untuk menyimpan seluruh jadwal shift sekaligus.</div>
</div>

<h2>4.7 Manajemen Cuti / Libur Terapis</h2>
<p>Akses: <strong>Panel Admin → Cuti Terapis</strong> (<code>/admin/leaves</code>)</p>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Tambah Tanggal Cuti</span>
    <div class="step-desc">Klik <strong>"+ Tambah Cuti"</strong>. Pilih terapis, tanggal cuti, dan alasan. Pada tanggal tersebut, sistem otomatis menutup semua slot booking untuk terapis yang bersangkutan.</div>
</div>

<h2>4.8 Manajemen Reservasi & Verifikasi Pembayaran DP</h2>
<p>Akses: <strong>Panel Admin → Reservasi</strong> (<code>/admin/bookings</code>)</p>
<p>Halaman ini adalah pusat kontrol utama operasional studio. Fitur-fitur yang tersedia:</p>

<h3>Filter & Pencarian</h3>
<ul>
    <li><strong>Tab Sumber:</strong> Semua, Online, Walk-In</li>
    <li><strong>Filter Status:</strong> Semua, Verifikasi DP, Dikonfirmasi, Sedang Berjalan, Selesai, Dibatalkan</li>
    <li><strong>Pencarian:</strong> Cari berdasarkan kode booking, nama tamu, atau nomor HP</li>
</ul>

<h3>Verifikasi Pembayaran DP</h3>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Temukan Booking dengan Badge "Butuh Verifikasi DP"</span>
    <div class="step-desc">Booking yang sudah diupload bukti pembayarannya akan menampilkan badge <span class="badge badge-pending">Butuh Verifikasi DP</span>.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Klik "Lihat Bukti Transfer"</span>
    <div class="step-desc">Klik tombol untuk melihat foto resi transfer yang diupload pelanggan dalam modal/popup ukuran penuh.</div>
</div>
<div class="step-box">
    <span class="step-number">3</span><span class="step-title">Cocokkan dengan Mutasi Bank</span>
    <div class="step-desc">Periksa kesesuaian: nominal transfer, nama pengirim, dan tanggal transfer dengan data reservasi.</div>
</div>
<div class="step-box">
    <span class="step-number">4</span><span class="step-title">Setujui atau Tolak</span>
    <div class="step-desc">
        <ul>
            <li><strong>Setujui Pembayaran & Konfirmasi:</strong> Klik tombol hijau. Status berubah menjadi <strong>Confirmed</strong>. Notifikasi FCM otomatis terkirim ke pelanggan.</li>
            <li><strong>Tolak:</strong> Klik tombol merah. Masukkan alasan penolakan. Pelanggan akan diminta mengupload bukti yang benar.</li>
        </ul>
    </div>
</div>

<h3>Kontrol Status Lanjutan</h3>
<table>
    <tr><th>Tombol</th><th>Fungsi</th><th>Kapan Digunakan</th></tr>
    <tr><td><strong>Mulai Perawatan</strong></td><td>Mengubah status ke In Progress</td><td>Saat terapis mulai mengerjakan</td></tr>
    <tr><td><strong>Perawatan Selesai</strong></td><td>Mengubah status ke Completed</td><td>Saat pengerjaan selesai</td></tr>
    <tr><td><strong>Batalkan</strong></td><td>Mengubah status ke Cancelled</td><td>Jika reservasi dibatalkan</td></tr>
    <tr><td><strong>Upgrade Layanan</strong></td><td>Perpanjang durasi + efek domino</td><td>Jika pelanggan tambah layanan di studio</td></tr>
</table>

<h2>4.9 Input Reservasi Walk-In</h2>
<p>Akses: <strong>Panel Admin → Walk-In</strong> (<code>/admin/walk-in</code>)</p>
<p>Fitur ini digunakan untuk mendaftarkan pelanggan yang datang langsung ke studio tanpa reservasi online sebelumnya.</p>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Klik "+ Input Walk-In" atau "+ Tambah Pesanan Walk-In"</span>
    <div class="step-desc">Dari dashboard atau halaman reservasi, klik tombol untuk membuka formulir walk-in.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Isi Data Pelanggan</span>
    <div class="step-desc">Masukkan nama pelanggan, nomor HP, pilih layanan, terapis, dan slot waktu yang tersedia.</div>
</div>
<div class="step-box">
    <span class="step-number">3</span><span class="step-title">Konfirmasi & Simpan</span>
    <div class="step-desc">Klik <strong>Simpan</strong>. Booking walk-in otomatis berstatus <strong>Confirmed</strong> tanpa perlu upload bukti DP. Badge <span style="background:#f3e8ff;color:#6b21a8;padding:2px 8px;border-radius:12px;font-size:9pt;font-weight:bold;">Walk-In</span> akan muncul pada kartu reservasi.</div>
</div>

<h2>4.10 Upgrade Layanan & Efek Domino Jadwal</h2>
<p>Fitur ini memungkinkan Admin memperpanjang durasi booking yang sedang berjalan, dengan <strong>simulasi efek domino (cascade shift)</strong> terhadap booking selanjutnya pada terapis yang sama.</p>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Klik "Upgrade Layanan / +Durasi"</span>
    <div class="step-desc">Pada booking berstatus Confirmed atau In Progress, klik tombol kuning <strong>Upgrade Layanan / +Durasi</strong>.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Tentukan Tambahan Durasi</span>
    <div class="step-desc">Masukkan jumlah menit tambahan secara manual atau pilih preset (+15m, +30m, +45m, +60m, +90m). Anda juga dapat memilih layanan tambahan dari daftar checkbox.</div>
</div>
<div class="step-box">
    <span class="step-number">3</span><span class="step-title">Simulasi Efek Domino</span>
    <div class="step-desc">Sistem secara <strong>real-time</strong> menampilkan pratinjau booking-booking lain pada terapis yang sama yang akan bergeser:
        <ul>
            <li>Jumlah booking terdampak</li>
            <li>Jadwal lama → jadwal baru untuk setiap booking terdampak</li>
            <li>Peringatan jika ada booking yang melewati jam operasional</li>
        </ul>
    </div>
</div>
<div class="step-box">
    <span class="step-number">4</span><span class="step-title">Terapkan Upgrade</span>
    <div class="step-desc">Klik <strong>"Terapkan Upgrade & Geser Jadwal Otomatis"</strong>. Sistem akan menggeser semua booking terdampak dan mengirim notifikasi FCM ke pelanggan yang terdampak.</div>
</div>

<h2>4.11 Manajemen Portofolio / Galeri</h2>
<p>Akses: <strong>Panel Admin → Portofolio</strong> (<code>/admin/portfolios</code>)</p>
<p>Kelola foto hasil karya nail art untuk ditampilkan di galeri homepage. Admin dapat menambah, mengedit, dan mengubah status (aktif/non-aktif) setiap portofolio.</p>

<h2>4.12 Jadwal Appointment Mingguan</h2>
<p>Akses: <strong>Panel Admin → Appointments</strong> (<code>/admin/appointments</code>)</p>
<p>Tampilan kalender mingguan seluruh booking terapis. Admin dapat melihat visualisasi jadwal dan memblokir slot tertentu jika diperlukan.</p>

<h2>4.13 Laporan & Ekspor Data</h2>
<p>Akses: <strong>Panel Admin → Laporan & Ekspor</strong> (<code>/admin/reports</code>)</p>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Lihat KPI Snapshot</span>
    <div class="step-desc">4 kartu statistik menampilkan: Total Reservasi, Omset Layanan Selesai, Estimasi Total Transaksi, dan Rata-rata Rating.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Filter Periode</span>
    <div class="step-desc">Gunakan filter tanggal mulai dan akhir untuk menyaring data periode tertentu.</div>
</div>
<div class="step-box">
    <span class="step-number">3</span><span class="step-title">Ekspor Laporan</span>
    <div class="step-desc">
        <ul>
            <li><strong>Export PDF:</strong> Unduh laporan dalam format PDF resmi dengan header studio.</li>
            <li><strong>Export CSV:</strong> Unduh data dalam format CSV untuk diolah di Excel/Google Sheets.</li>
        </ul>
    </div>
</div>

<!-- ==================== BAB 5 ==================== -->
<div class="page-break"></div>
<div class="role-header">
    <h2>BAB 5 — PANDUAN UNTUK NAIL ARTIST (TERAPIS)</h2>
    <p>Panduan operasional portal teknisi artisan</p>
</div>

<h2>5.1 Login Nail Artist</h2>
<p>Nail Artist menggunakan halaman login yang sama (<strong>/login</strong>). Gunakan akun email yang telah didaftarkan oleh Admin dengan role <strong>Nail Artist</strong>. Setelah login, sistem mendeteksi peran dan mengarahkan ke <strong>Portal Teknisi</strong>.</p>

<h2>5.2 Dashboard Portal Teknisi</h2>
<p>Portal Teknisi (<code>/artist/dashboard</code>) menampilkan:</p>
<ul>
    <li><strong>Hero Section</strong> — Sapaan personal, status On-Duty / Istirahat, dan tombol toggle.</li>
    <li><strong>4 Kartu Statistik:</strong>
        <ul>
            <li>Antrean Hari Ini — Jumlah booking yang ditugaskan hari ini</li>
            <li>Perlu Konfirmasi 2-Arah — Booking yang menunggu konfirmasi kesiapan Anda</li>
            <li>Sedang Dikerjakan — Booking yang saat ini In Progress</li>
            <li>Rating Kepuasan Tamu — Rata-rata rating dan total ulasan</li>
        </ul>
    </li>
    <li><strong>3 Tab Navigasi:</strong>
        <ul>
            <li><strong>Antrean Hari Ini</strong> — Jadwal booking untuk hari ini dengan detail pelanggan, layanan, foto desain acuan, dan tombol aksi</li>
            <li><strong>Janji Temu Mendatang</strong> — Jadwal booking di hari-hari selanjutnya</li>
            <li><strong>Rating & Ulasan Saya</strong> — Distribusi bintang dan feed ulasan dari pelanggan</li>
        </ul>
    </li>
    <li><strong>Pusat Notifikasi</strong> — Bell icon dengan dropdown yang menampilkan notifikasi penugasan terbaru.</li>
</ul>

<h2>5.3 Konfirmasi Jadwal (2-Way Confirmation)</h2>
<p>Setiap booking baru yang ditugaskan memerlukan <strong>konfirmasi kesiapan</strong> dari Nail Artist.</p>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Lihat Banner Notifikasi Kuning</span>
    <div class="step-desc">Jika ada booking yang menunggu konfirmasi, banner kuning akan muncul di atas dashboard:
    <strong>"Notifikasi Penugasan: X Janji Temu Menunggu Konfirmasi Anda"</strong>.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Periksa Detail Booking</span>
    <div class="step-desc">Pada kartu booking, periksa: nama pelanggan, nomor HP, layanan yang dipesan, durasi, jam, dan foto referensi desain (jika ada). Klik <strong>"Lihat Desain"</strong> untuk membuka foto referensi ukuran penuh.</div>
</div>
<div class="step-box">
    <span class="step-number">3</span><span class="step-title">Klik "Terima & Kunci Jadwal"</span>
    <div class="step-desc">Jika Anda siap melayani, klik tombol hijau <strong>"Terima & Kunci Jadwal"</strong>. Status konfirmasi teknisi berubah menjadi <span class="badge badge-confirmed">Terkonfirmasi</span>.</div>
</div>

<h2>5.4 Mulai Perawatan (Start Treatment)</h2>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Temukan Booking Berstatus "Confirmed"</span>
    <div class="step-desc">Pada Antrean Hari Ini, cari booking yang sudah berstatus Confirmed dan pelanggan telah hadir.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Klik "Mulai Perawatan"</span>
    <div class="step-desc">Klik tombol pink <strong>"Mulai Perawatan"</strong>. Status booking berubah menjadi <span class="badge badge-progress">In Progress</span>. Notifikasi dikirim ke pelanggan.</div>
</div>

<h2>5.5 Selesaikan Perawatan (Complete)</h2>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Klik "Selesai Perawatan"</span>
    <div class="step-desc">Setelah pengerjaan selesai, klik tombol hijau <strong>"Selesai Perawatan"</strong>. Konfirmasi dialog akan muncul.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Konfirmasi Penyelesaian</span>
    <div class="step-desc">Klik <strong>OK</strong> pada dialog konfirmasi. Status berubah menjadi <span class="badge badge-completed">Completed</span>. Pelanggan mendapatkan poin loyalitas dan akses untuk memberikan ulasan.</div>
</div>

<h2>5.6 Tolak / Laporkan Bentrok Jadwal</h2>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Klik "Laporkan Bentrok / Tolak"</span>
    <div class="step-desc">Jika Anda berhalangan atau terdapat konflik jadwal, klik tombol merah <strong>"Laporkan Bentrok / Tolak"</strong>.</div>
</div>
<div class="step-box">
    <span class="step-number">2</span><span class="step-title">Isi Alasan Penolakan</span>
    <div class="step-desc">Modal dialog muncul. Tuliskan alasan penolakan (contoh: "Saya sedang mengerjakan tamu sebelumnya yang perlu waktu ekstra"). Klik <strong>Kirim</strong>. Admin akan menerima notifikasi dan dapat menugaskan terapis lain.</div>
</div>

<h2>5.7 Toggle Status On-Duty / Istirahat</h2>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Klik Tombol Toggle Duty</span>
    <div class="step-desc">Pada hero section dashboard, klik tombol:
        <ul>
            <li><strong>"Ubah ke Mode Istirahat (Off)"</strong> — Jika Anda sedang bertugas dan ingin istirahat. Nama Anda akan disembunyikan dari pemilihan booking pelanggan.</li>
            <li><strong>"Aktifkan Mode Bertugas (On-Duty)"</strong> — Jika Anda siap kembali melayani.</li>
        </ul>
    </div>
</div>
<div class="info-box warning">
    <strong>⚠️ Penting:</strong> Saat status Off, pelanggan baru tidak dapat memilih Anda sebagai terapis. Namun, booking yang sudah ada sebelumnya tetap berlaku.
</div>

<h2>5.8 Melihat Rating & Ulasan Pribadi</h2>
<div class="step-box">
    <span class="step-number">1</span><span class="step-title">Klik Tab "Rating & Ulasan Saya"</span>
    <div class="step-desc">Pada dashboard, klik tab ketiga untuk melihat:
        <ul>
            <li><strong>Rata-rata Rating</strong> — Skor keseluruhan (skala 1-5)</li>
            <li><strong>Distribusi Bintang</strong> — Bar chart jumlah per rating (5★, 4★, 3★, dll.)</li>
            <li><strong>Feed Ulasan</strong> — Daftar komentar dari pelanggan beserta tanggal, rating, dan kode booking terkait</li>
        </ul>
    </div>
</div>

<!-- ==================== BAB 6 ==================== -->
<div class="page-break"></div>
<h1>BAB 6 — ALUR TRANSAKSI LENGKAP (END-TO-END)</h1>

<p>Berikut adalah alur transaksi lengkap dari awal hingga selesai yang melibatkan ketiga peran pengguna:</p>

<div class="flow-diagram" style="text-align:left; padding:24px;">
<table style="border:none; margin:0;">
<tr><td style="border:none; padding:8px 0;"><span class="step-number" style="margin-right:12px; font-size:12pt;">1</span></td><td style="border:none; padding:8px 0;"><strong>Customer</strong> — Registrasi akun baru (jika belum punya)</td></tr>
<tr><td style="border:none; padding:8px 0;"><span class="step-number" style="margin-right:12px; font-size:12pt;">2</span></td><td style="border:none; padding:8px 0;"><strong>Customer</strong> — Login ke akun pelanggan</td></tr>
<tr><td style="border:none; padding:8px 0;"><span class="step-number" style="margin-right:12px; font-size:12pt;">3</span></td><td style="border:none; padding:8px 0;"><strong>Customer</strong> — Buat reservasi via Booking Wizard (Step 1-4)</td></tr>
<tr><td style="border:none; padding:8px 0;"><span class="step-number" style="margin-right:12px; font-size:12pt;">4</span></td><td style="border:none; padding:8px 0;"><strong>Customer</strong> — Transfer DP 30% dan upload bukti pembayaran</td></tr>
<tr><td style="border:none; padding:8px 0;"><span class="step-number" style="margin-right:12px; font-size:12pt;">5</span></td><td style="border:none; padding:8px 0;"><strong>Admin</strong> — Menerima notifikasi booking baru. Memeriksa bukti transfer DP.</td></tr>
<tr><td style="border:none; padding:8px 0;"><span class="step-number" style="margin-right:12px; font-size:12pt;">6</span></td><td style="border:none; padding:8px 0;"><strong>Admin</strong> — Menyetujui pembayaran DP → Status berubah <strong>Confirmed</strong></td></tr>
<tr><td style="border:none; padding:8px 0;"><span class="step-number" style="margin-right:12px; font-size:12pt;">7</span></td><td style="border:none; padding:8px 0;"><strong>Customer</strong> — Menerima notifikasi FCM: "Pembayaran DP Dikonfirmasi!"</td></tr>
<tr><td style="border:none; padding:8px 0;"><span class="step-number" style="margin-right:12px; font-size:12pt;">8</span></td><td style="border:none; padding:8px 0;"><strong>Nail Artist</strong> — Menerima penugasan. Melakukan konfirmasi kesiapan (2-Way Confirmation).</td></tr>
<tr><td style="border:none; padding:8px 0;"><span class="step-number" style="margin-right:12px; font-size:12pt;">9</span></td><td style="border:none; padding:8px 0;"><strong>Customer</strong> — Datang ke studio pada hari-H sesuai jadwal</td></tr>
<tr><td style="border:none; padding:8px 0;"><span class="step-number" style="margin-right:12px; font-size:12pt;">10</span></td><td style="border:none; padding:8px 0;"><strong>Nail Artist / Admin</strong> — Klik "Mulai Perawatan" → Status <strong>In Progress</strong></td></tr>
<tr><td style="border:none; padding:8px 0;"><span class="step-number" style="margin-right:12px; font-size:12pt;">11</span></td><td style="border:none; padding:8px 0;"><strong>Nail Artist / Admin</strong> — Setelah selesai, klik "Selesai Perawatan" → Status <strong>Completed</strong></td></tr>
<tr><td style="border:none; padding:8px 0;"><span class="step-number" style="margin-right:12px; font-size:12pt;">12</span></td><td style="border:none; padding:8px 0;"><strong>Customer</strong> — Menerima notifikasi FCM + mendapat poin loyalitas. Memberikan rating & ulasan.</td></tr>
</table>
</div>

<div class="info-box success">
    <strong>✅ Transaksi Selesai!</strong> Seluruh siklus reservasi dari registrasi hingga perawatan selesai dan pemberian ulasan telah dituntaskan. Poin loyalitas secara otomatis masuk ke saldo pelanggan.
</div>

<!-- ==================== BAB 7 ==================== -->
<div class="page-break"></div>
<h1>BAB 7 — TROUBLESHOOTING & FAQ</h1>

<h2>Pertanyaan yang Sering Diajukan (FAQ)</h2>

<table>
<tr><th style="width:5%">No</th><th style="width:40%">Pertanyaan</th><th>Jawaban</th></tr>
<tr><td>1</td><td>Bagaimana jika saya lupa password?</td><td>Klik <strong>"Forgot your password?"</strong> pada halaman login. Masukkan email terdaftar, lalu ikuti proses reset password via OTP yang dikirim ke email.</td></tr>
<tr><td>2</td><td>Apakah saya bisa membatalkan booking?</td><td>Ya. Hubungi Admin studio untuk pembatalan. Admin memiliki tombol <strong>"Batalkan"</strong> pada panel reservasi.</td></tr>
<tr><td>3</td><td>Berapa nominal DP yang harus dibayar?</td><td>Uang muka (DP) sebesar <strong>30% dari total harga layanan</strong>. Sisa pembayaran dilunasi di studio.</td></tr>
<tr><td>4</td><td>Mengapa tidak ada slot waktu yang tersedia?</td><td>Slot waktu bergantung pada jadwal shift terapis, cuti, dan booking lain. Coba pilih <strong>tanggal lain</strong> atau <strong>terapis yang berbeda</strong>.</td></tr>
<tr><td>5</td><td>Bagaimana cara menerima notifikasi booking?</td><td>Pastikan Anda mengizinkan notifikasi browser saat diminta (<strong>Allow Notification</strong>). Badge notifikasi di navbar akan berwarna hijau jika aktif.</td></tr>
<tr><td>6</td><td>Apakah bisa booking lebih dari satu layanan?</td><td>Ya, Anda dapat memilih <strong>banyak layanan sekaligus</strong> pada Step 1 wizard booking. Total durasi dan harga dihitung otomatis.</td></tr>
<tr><td>7</td><td>Bagaimana cara menggunakan poin loyalitas?</td><td>Pada Step 4 (Konfirmasi Booking), masukkan jumlah poin yang ingin digunakan. Setiap 100 poin = Rp 10.000 diskon.</td></tr>
<tr><td>8</td><td>Apa itu booking Walk-In?</td><td>Walk-In adalah pemesanan yang diinput langsung oleh Admin untuk pelanggan yang datang ke studio tanpa reservasi online. Tidak memerlukan upload bukti DP.</td></tr>
<tr><td>9</td><td>Mengapa jadwal saya bergeser (delay)?</td><td>Jika terapis memerlukan waktu tambahan untuk tamu sebelumnya, Admin dapat melakukan <strong>Upgrade Layanan</strong> yang otomatis menggeser jadwal booking berikutnya (efek domino). Anda akan menerima notifikasi dan dapat mengkonfirmasi kehadiran dengan jadwal baru.</td></tr>
<tr><td>10</td><td>Apakah ulasan bisa diedit setelah dikirim?</td><td>Tidak. Ulasan bersifat <strong>satu kali per booking</strong> dan tidak dapat diubah setelah terkirim.</td></tr>
</table>

<h2>Troubleshooting</h2>
<table>
<tr><th>Masalah</th><th>Penyebab</th><th>Solusi</th></tr>
<tr><td>Tidak bisa login</td><td>Email atau password salah</td><td>Pastikan email dan password benar. Gunakan fitur "Forgot Password" jika lupa.</td></tr>
<tr><td>Notifikasi tidak muncul</td><td>Izin notifikasi browser diblokir</td><td>Buka pengaturan browser → Izinkan notifikasi untuk situs Booknail.</td></tr>
<tr><td>Tombol "Konfirmasi" dinonaktifkan (Admin)</td><td>Pelanggan belum upload bukti DP</td><td>Tunggu pelanggan mengupload bukti transfer. Tombol otomatis aktif setelah ada bukti.</td></tr>
<tr><td>Upload foto gagal</td><td>Ukuran file terlalu besar</td><td>Pastikan ukuran file gambar maksimal 2MB dan format JPG/PNG.</td></tr>
<tr><td>Halaman tidak responsive</td><td>Browser versi lama</td><td>Update browser ke versi terbaru (Chrome 90+, Firefox 88+, Edge 90+).</td></tr>
</table>

<footer class="doc-footer">
    <p><strong>Manual Book Aplikasi Booknail v1.0</strong> — Nail Glam Studio © 2026</p>
    <p>Dokumen ini bersifat rahasia dan hanya diperuntukkan bagi pengguna resmi aplikasi Booknail.</p>
</footer>

</body>
</html>`;

console.log('Writing HTML (' + html.length + ' chars)...');
fs.writeFileSync(HTML_PATH, html, 'utf-8');
console.log('HTML written to: ' + HTML_PATH);

console.log('Generating PDF via Chrome headless...');
const htmlUrl = 'file:///' + HTML_PATH.replace(/\\/g, '/');

const result = spawnSync(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--no-pdf-header-footer',
    '--run-all-compositor-stages-before-draw',
    '--virtual-time-budget=5000',
    '--print-to-pdf=' + PDF_PATH,
    htmlUrl
], { stdio: 'inherit', timeout: 60000 });

if (result.error) {
    console.error('Chrome error:', result.error.message);
    process.exit(1);
}

console.log('Chrome exit code:', result.status);
if (fs.existsSync(PDF_PATH)) {
    const stats = fs.statSync(PDF_PATH);
    console.log('PDF generated: ' + PDF_PATH);
    console.log('Size: ' + stats.size + ' bytes (' + (stats.size / 1024).toFixed(1) + ' KB)');
} else {
    console.error('PDF file not created!');
    process.exit(1);
}
