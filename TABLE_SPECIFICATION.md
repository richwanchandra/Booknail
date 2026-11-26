# Spesifikasi Tabel Database (Data Dictionary)
## Sistem Informasi Reservasi & Penjadwalan Nail Art (Booknail)

Dokumen ini berisi spesifikasi rinci (*data dictionary*) untuk seluruh tabel basis data yang digunakan dalam aplikasi **Booknail** berbasis Laravel 11.

---

### Daftar Tabel

1. [tabel `users`](#1-tabel-users) - Data Pengguna (Customer, Admin, Artist)
2. [tabel `categories`](#2-tabel-categories) - Kategori Layanan Nail Art
3. [tabel `services`](#3-tabel-services) - Katalog Layanan & Harga
4. [tabel `nail_artists`](#4-tabel-nail_artists) - Data Profil Teknisi / Nail Artist
5. [tabel `artist_schedules`](#5-tabel-artist_schedules) - Jam Kerja & Shift Artist
6. [tabel `artist_leaves`](#6-tabel-artist_leaves) - Jadwal Cuti & Libur Artist
7. [tabel `bookings`](#7-tabel-bookings) - Master Transaksi Reservasi
8. [tabel `booking_details`](#8-tabel-booking_details) - Rincian Layanan per Reservasi
9. [tabel `payments`](#9-tabel-payments) - Data Pembayaran DP & Pelunasan
10. [tabel `reviews`](#10-tabel-reviews) - Ulasan & Rating Pelanggan
11. [tabel `wa_logs`](#11-tabel-wa_logs) - Log Pengiriman Notifikasi WhatsApp
12. [tabel `password_otps`](#12-tabel-password_otps) - Kode OTP Lupa Password
13. [tabel `password_reset_tokens`](#13-tabel-password_reset_tokens) - Token Reset Password System
14. [tabel `sessions`](#14-tabel-sessions) - Session Sesi Pengguna
15. [tabel Sistem Otorisasi (Spatie RBAC)](#15-tabel-sistem-otorisasi-spatie-rbac) - Roles & Permissions

---

### 1. Tabel `users`
**Deskripsi:** Menyimpan data pengguna aplikasi (Customer, Admin, dan Nail Artist).

| Nama Kolom | Tipe Data | Nullable | Default | Keterangan / Deskripsi |
| --- | --- | --- | --- | --- |
| `id` | BIGINT (Unsigned) | No | Auto Increment | Primary Key (ID Pengguna) |
| `name` | VARCHAR(255) | No | - | Nama lengkap pengguna |
| `phone` | VARCHAR(20) | Yes | NULL | Nomor HP / WhatsApp |
| `loyalty_points` | INT (Unsigned) | No | 0 | Akumulasi poin loyalitas |
| `email` | VARCHAR(255) | No | UNIQUE | Alamat email utama |
| `email_verified_at` | TIMESTAMP | Yes | NULL | Waktu verifikasi email |
| `password` | VARCHAR(255) | No | - | Password terenkripsi (Bcrypt) |
| `remember_token` | VARCHAR(100) | Yes | NULL | Token sesi "remember me" |
| `created_at` | TIMESTAMP | Yes | NULL | Waktu pembuatan record |
| `updated_at` | TIMESTAMP | Yes | NULL | Waktu perubahan record |

---

### 2. Tabel `categories`
**Deskripsi:** Menyimpan data kategori layanan kuku (misal: Manicure, Pedicure, Extension, Art Design).

| Nama Kolom | Tipe Data | Nullable | Default | Keterangan / Deskripsi |
| --- | --- | --- | --- | --- |
| `id` | BIGINT (Unsigned) | No | Auto Increment | Primary Key (ID Kategori) |
| `name` | VARCHAR(255) | No | - | Nama kategori |
| `slug` | VARCHAR(255) | No | UNIQUE | Slug URL-friendly |
| `icon` | VARCHAR(255) | Yes | NULL | Path/nama ikon visual |
| `is_active` | BOOLEAN | No | `true` | Status keaktifan kategori |
| `created_at` | TIMESTAMP | Yes | NULL | Waktu pembuatan record |
| `updated_at` | TIMESTAMP | Yes | NULL | Waktu perubahan record |

---

### 3. Tabel `services`
**Deskripsi:** Menyimpan katalog layanan nail art, durasi pengerjaan, dan patokan harga.

| Nama Kolom | Tipe Data | Nullable | Default | Keterangan / Deskripsi |
| --- | --- | --- | --- | --- |
| `id` | BIGINT (Unsigned) | No | Auto Increment | Primary Key (ID Layanan) |
| `category_id` | BIGINT (Unsigned) | No | FK -> `categories.id` | Foreign Key Kategori (Cascade Delete) |
| `name` | VARCHAR(255) | No | - | Nama layanan |
| `price` | DECIMAL(12, 0) | No | - | Harga layanan dalam Rupiah |
| `duration_minutes` | SMALLINT (Unsigned) | No | - | Estimasi durasi pengerjaan (menit) |
| `description` | TEXT | Yes | NULL | Deskripsi detail layanan |
| `image` | VARCHAR(255) | Yes | NULL | Path gambar sampel layanan |
| `is_active` | BOOLEAN | No | `true` | Status keaktifan layanan |
| `created_at` | TIMESTAMP | Yes | NULL | Waktu pembuatan record |
| `updated_at` | TIMESTAMP | Yes | NULL | Waktu perubahan record |

---

### 4. Tabel `nail_artists`
**Deskripsi:** Menyimpan data tambahan teknisi / nail artist yang terhubung dengan akun user.

| Nama Kolom | Tipe Data | Nullable | Default | Keterangan / Deskripsi |
| --- | --- | --- | --- | --- |
| `id` | BIGINT (Unsigned) | No | Auto Increment | Primary Key (ID Artist) |
| `user_id` | BIGINT (Unsigned) | No | FK -> `users.id` | Foreign Key User (Cascade Delete) |
| `bio` | VARCHAR(255) | Yes | NULL | Biografi / keahlian artist |
| `photo` | VARCHAR(255) | Yes | NULL | Path foto profil artist |
| `is_active` | BOOLEAN | No | `true` | Status keaktifan artist |
| `created_at` | TIMESTAMP | Yes | NULL | Waktu pembuatan record |
| `updated_at` | TIMESTAMP | Yes | NULL | Waktu perubahan record |

---

### 5. Tabel `artist_schedules`
**Deskripsi:** Menyimpan jam operasional reguler nail artist berdasarkan hari dalam seminggu.

| Nama Kolom | Tipe Data | Nullable | Default | Keterangan / Deskripsi |
| --- | --- | --- | --- | --- |
| `id` | BIGINT (Unsigned) | No | Auto Increment | Primary Key (ID Jadwal) |
| `artist_id` | BIGINT (Unsigned) | No | FK -> `nail_artists.id` | Foreign Key Artist (Cascade Delete) |
| `day_of_week` | TINYINT | No | - | Kode Hari (0=Minggu, 1=Senin, ..., 6=Sabtu) |
| `start_time` | TIME | No | - | Jam mulai shift |
| `end_time` | TIME | No | - | Jam selesai shift |
| `is_off` | BOOLEAN | No | `false` | Penanda hari libur reguler |
| `created_at` | TIMESTAMP | Yes | NULL | Waktu pembuatan record |
| `updated_at` | TIMESTAMP | Yes | NULL | Waktu perubahan record |

*Indeks Unik:* `(artist_id, day_of_week)`

---

### 6. Tabel `artist_leaves`
**Deskripsi:** Menyimpan jadwal libur khusus / cuti insidental nail artist pada tanggal tertentu.

| Nama Kolom | Tipe Data | Nullable | Default | Keterangan / Deskripsi |
| --- | --- | --- | --- | --- |
| `id` | BIGINT (Unsigned) | No | Auto Increment | Primary Key (ID Cuti) |
| `artist_id` | BIGINT (Unsigned) | No | FK -> `nail_artists.id` | Foreign Key Artist (Cascade Delete) |
| `leave_date` | DATE | No | - | Tanggal cuti / libur |
| `reason` | VARCHAR(255) | Yes | NULL | Alasan izin / cuti |
| `created_at` | TIMESTAMP | Yes | NULL | Waktu pembuatan record |
| `updated_at` | TIMESTAMP | Yes | NULL | Waktu perubahan record |

*Indeks Unik:* `(artist_id, leave_date)`

---

### 7. Tabel `bookings`
**Deskripsi:** Menyimpan master data transaksi reservasi (baik pesanan online maupun walk-in).

| Nama Kolom | Tipe Data | Nullable | Default | Keterangan / Deskripsi |
| --- | --- | --- | --- | --- |
| `id` | BIGINT (Unsigned) | No | Auto Increment | Primary Key (ID Reservasi) |
| `booking_code` | VARCHAR(20) | No | UNIQUE | Kode transaksi unik (misal: BOOK-2026...) |
| `customer_id` | BIGINT (Unsigned) | Yes | FK -> `users.id` | ID Customer (NULL untuk Walk-in tanpa akun) |
| `customer_name` | VARCHAR(255) | Yes | NULL | Nama pelanggan (khusus Walk-in) |
| `customer_phone` | VARCHAR(30) | Yes | NULL | No WhatsApp (khusus Walk-in) |
| `artist_id` | BIGINT (Unsigned) | No | FK -> `nail_artists.id` | Foreign Key Artist terpilih |
| `branch` | VARCHAR(50) | Yes | `'Citra Garden 6'` | Cabang lokasi studio |
| `booking_date` | DATE | No | - | Tanggal reservasi |
| `start_time` | TIME | No | - | Jam mulai pengerjaan |
| `end_time` | TIME | No | - | Jam perkiraan selesai |
| `custom_design_photo` | VARCHAR(255) | Yes | NULL | Path gambar desain kuku acuan |
| `design_notes` | VARCHAR(255) | Yes | NULL | Catatan khusus desain dari customer |
| `cashier_notes` | VARCHAR(500) | Yes | NULL | Catatan dari kasir/admin |
| `service_upgrade_notes` | TEXT | Yes | NULL | Catatan upgrade/penambahan layanan di tempat |
| `total_price` | DECIMAL(12, 0) | No | - | Total biaya reservasi (IDR) |
| `dp_amount` | DECIMAL(12, 0) | No | - | Total kewajiban Down Payment (IDR) |
| `loyalty_points_used` | INT (Unsigned) | No | `0` | Jumlah poin loyalitas yang digunakan |
| `loyalty_discount` | DECIMAL(12, 0) | No | `0` | Potongan harga dari penukaran poin |
| `status` | ENUM | No | `'pending'` | Status: `pending`, `confirmed`, `in_progress`, `completed`, `cancelled`, `rescheduled` |
| `booking_source` | VARCHAR(30) | No | `'WEB_ONLINE'` | Sumber booking (`WEB_ONLINE`, `WALK_IN`, dll) |
| `is_walk_in` | BOOLEAN | No | `false` | Penanda pelanggan Walk-in |
| `is_delayed` | BOOLEAN | No | `false` | Penanda jadwal mengalami pergeseran/terlambat |
| `delay_minutes` | INT | No | `0` | Waktu pergeseran (menit) |
| `original_start_time` | TIME | Yes | NULL | Jam mulai awal sebelum digeser |
| `original_end_time` | TIME | Yes | NULL | Jam selesai awal sebelum digeser |
| `delay_reason` | VARCHAR(255) | Yes | NULL | Alasan penyesuaian jadwal |
| `delay_notified_at` | DATETIME | Yes | NULL | Waktu notifikasi keterlambatan dikirim |
| `customer_delay_ack` | VARCHAR(50) | Yes | NULL | Respon/konfirmasi pelanggan atas delay |
| `artist_confirmation_status` | VARCHAR(30) | No | `'pending'` | Status konfirmasi dari artist |
| `artist_confirmed_at` | DATETIME | Yes | NULL | Waktu artist mengonfirmasi pesanan |
| `artist_notes` | TEXT | Yes | NULL | Catatan internal dari artist |
| `cancellation_reason` | TEXT | Yes | NULL | Alasan pembatalan reservasi |
| `cancel_reason` | TEXT | Yes | NULL | Field alternatif alasan batal |
| `cancelled_at` | TIMESTAMP | Yes | NULL | Waktu pembatalan reservasi |
| `completed_at` | TIMESTAMP | Yes | NULL | Waktu transaksi selesai dikerjakan |
| `created_at` | TIMESTAMP | Yes | NULL | Waktu pembuat pesanan |
| `updated_at` | TIMESTAMP | Yes | NULL | Waktu perbaruan pesanan |

---

### 8. Tabel `booking_details`
**Deskripsi:** Menyimpan rincian layanan kuku yang dipilih dalam satu paket reservasi (*pivot table* detail).

| Nama Kolom | Tipe Data | Nullable | Default | Keterangan / Deskripsi |
| --- | --- | --- | --- | --- |
| `id` | BIGINT (Unsigned) | No | Auto Increment | Primary Key (ID Detail) |
| `booking_id` | BIGINT (Unsigned) | No | FK -> `bookings.id` | Foreign Key Reservasi (Cascade Delete) |
| `service_id` | BIGINT (Unsigned) | No | FK -> `services.id` | Foreign Key Layanan (Cascade Delete) |
| `price` | DECIMAL(12, 0) | No | - | Harga layanan saat dipesan |
| `duration_minutes` | SMALLINT (Unsigned) | No | - | Durasi layanan saat dipesan (menit) |
| `created_at` | TIMESTAMP | Yes | NULL | Waktu pembuatan record |
| `updated_at` | TIMESTAMP | Yes | NULL | Waktu perubahan record |

---

### 9. Tabel `payments`
**Deskripsi:** Menyimpan data bukti pembayaran (DP maupun Pelunasan) beserta verifikasinya.

| Nama Kolom | Tipe Data | Nullable | Default | Keterangan / Deskripsi |
| --- | --- | --- | --- | --- |
| `id` | BIGINT (Unsigned) | No | Auto Increment | Primary Key (ID Pembayaran) |
| `booking_id` | BIGINT (Unsigned) | No | FK -> `bookings.id` | Foreign Key Reservasi (Cascade Delete) |
| `payment_type` | VARCHAR(20) | No | `'dp'` | Jenis bayar: `'dp'`, `'full'`, `'pelunasan'` |
| `proof_file` | LONGTEXT | Yes | NULL | Format Base64 Data URI / Path foto bukti transfer |
| `amount` | DECIMAL(12, 0) | No | - | Nominal dana yang ditransfer (IDR) |
| `status` | ENUM | No | `'pending'` | Status verifikasi: `'pending'`, `'verified'`, `'rejected'` |
| `rejection_reason` | TEXT | Yes | NULL | Catatan alasan penolakan bukti bayar |
| `verified_at` | TIMESTAMP | Yes | NULL | Waktu pembayaran diverifikasi |
| `verified_by` | BIGINT (Unsigned) | Yes | FK -> `users.id` | Foreign Key Admin pengonfirmasi |
| `created_at` | TIMESTAMP | Yes | NULL | Waktu diunggahnya pembayaran |
| `updated_at` | TIMESTAMP | Yes | NULL | Waktu perbaruan status |

---

### 10. Tabel `reviews`
**Deskripsi:** Menyimpan ulasan, penilaian bintang, dan foto hasil pekerjaan dari pelanggan.

| Nama Kolom | Tipe Data | Nullable | Default | Keterangan / Deskripsi |
| --- | --- | --- | --- | --- |
| `id` | BIGINT (Unsigned) | No | Auto Increment | Primary Key (ID Ulasan) |
| `booking_id` | BIGINT (Unsigned) | No | FK -> `bookings.id` | Foreign Key Reservasi (Unique, 1 Ulasan/Booking) |
| `customer_id` | BIGINT (Unsigned) | No | FK -> `users.id` | Foreign Key Customer pengulas |
| `artist_id` | BIGINT (Unsigned) | No | FK -> `nail_artists.id` | Foreign Key Artist yang diulas |
| `rating` | TINYINT | No | - | Penilaian Bintang (Skala 1 - 5) |
| `comment` | TEXT | Yes | NULL | Komentar / ulasan teks pelanggan |
| `photo` | VARCHAR(255) | Yes | NULL | Path foto kuku hasil pekerjaan |
| `created_at` | TIMESTAMP | Yes | NULL | Waktu ulasan dibuat |
| `updated_at` | TIMESTAMP | Yes | NULL | Waktu perubahan ulasan |

---

### 11. Tabel `wa_logs`
**Deskripsi:** Menyimpan riwayat dan status pengiriman notifikasi pengingat via WhatsApp Gateway (API).

| Nama Kolom | Tipe Data | Nullable | Default | Keterangan / Deskripsi |
| --- | --- | --- | --- | --- |
| `id` | BIGINT (Unsigned) | No | Auto Increment | Primary Key (ID Log) |
| `phone_number` | VARCHAR(20) | No | - | Nomor WhatsApp tujuan |
| `message_type` | VARCHAR(50) | No | - | Tipe pesan (`booking_created`, `dp_confirmed`, `reminder_h1`, `reminder_2h`, `schedule_delayed`, dll) |
| `message_body` | TEXT | No | - | Teks isi pesan WhatsApp |
| `status` | ENUM | No | `'queued'` | Status pengiriman: `'queued'`, `'sent'`, `'failed'` |
| `provider_message_id` | VARCHAR(255) | Yes | NULL | ID referensi dari gateway API (Fonnte/Wablas) |
| `error_message` | TEXT | Yes | NULL | Detail pesan error jika gagal terkirim |
| `sent_at` | TIMESTAMP | Yes | NULL | Waktu pesan berhasil dikirim |
| `booking_id` | BIGINT (Unsigned) | Yes | FK -> `bookings.id` | Foreign Key Reservasi terkait |
| `created_at` | TIMESTAMP | Yes | NULL | Waktu pembuatan log |
| `updated_at` | TIMESTAMP | Yes | NULL | Waktu perbaruan log |

---

### 12. Tabel `password_otps`
**Deskripsi:** Menyimpan kode OTP sementara untuk mekanisme verifikasi reset password.

| Nama Kolom | Tipe Data | Nullable | Default | Keterangan / Deskripsi |
| --- | --- | --- | --- | --- |
| `id` | BIGINT (Unsigned) | No | Auto Increment | Primary Key (ID OTP) |
| `email` | VARCHAR(255) | No | Index | Email penerima OTP |
| `otp` | VARCHAR(255) | No | - | Kode OTP terenkripsi / plain |
| `expires_at` | TIMESTAMP | No | - | Waktu kedaluwarsa OTP |
| `created_at` | TIMESTAMP | Yes | NULL | Waktu pembuatan OTP |
| `updated_at` | TIMESTAMP | Yes | NULL | Waktu perubahan OTP |

---

### 13. Tabel `password_reset_tokens`
**Deskripsi:** Tabel standar Laravel untuk menyimpan token permohonan reset password.

| Nama Kolom | Tipe Data | Nullable | Default | Keterangan / Deskripsi |
| --- | --- | --- | --- | --- |
| `email` | VARCHAR(255) | No | Primary Key | Email peminta reset |
| `token` | VARCHAR(255) | No | - | Token verifikasi reset |
| `created_at` | TIMESTAMP | Yes | NULL | Waktu token dibuat |

---

### 14. Tabel `sessions`
**Deskripsi:** Tabel penyimpanan data sesi login pengguna (Laravel HTTP Session driver database).

| Nama Kolom | Tipe Data | Nullable | Default | Keterangan / Deskripsi |
| --- | --- | --- | --- | --- |
| `id` | VARCHAR(255) | No | Primary Key | ID Session |
| `user_id` | BIGINT (Unsigned) | Yes | Index | Foreign Key Pengguna |
| `ip_address` | VARCHAR(45) | Yes | NULL | Alamat IP Pengguna |
| `user_agent` | TEXT | Yes | NULL | Informasi Browser / User Agent |
| `payload` | LONGTEXT | No | - | Data sesi terserialisasi |
| `last_activity` | INT | No | Index | UNIX timestamp aktivitas terakhir |

---

### 15. Tabel Sistem Otorisasi (Spatie RBAC)
**Deskripsi:** Tabel bawaan dari *package* `spatie/laravel-permission` untuk manajemen Role & Permission.

* **`roles`**: Menyimpan daftar peran (`id`, `name`, `guard_name`, `created_at`, `updated_at`).
* **`permissions`**: Menyimpan daftar hak akses (`id`, `name`, `guard_name`, `created_at`, `updated_at`).
* **`model_has_roles`**: Pivot tabel relasi model/user dengan role (`role_id`, `model_type`, `model_id`).
* **`model_has_permissions`**: Pivot tabel relasi direct permission ke model (`permission_id`, `model_type`, `model_id`).
* **`role_has_permissions`**: Pivot tabel relasi role dengan permission (`permission_id`, `role_id`).
