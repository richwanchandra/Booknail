# Implementation Plan: NailArt Reservation & Scheduling Web System

## Deskripsi

Membangun sistem reservasi nail art berbasis web lengkap menggunakan **Laravel 11.x**, **Livewire**, dan **Tailwind CSS**. Sistem mencakup 3 role pengguna (Guest, Customer, Admin), booking engine dengan kalkulasi slot otomatis, integrasi WhatsApp Gateway, sistem loyalitas, dan panel admin komprehensif.

---

## User Review Required

> [!IMPORTANT]
> **WhatsApp Gateway:** PRD menyebut Fonnte/Wablas API. Perlu API Key yang valid dari salah satu provider tersebut. Untuk development, saya akan buat driver mock yang bisa diganti ke provider nyata.

> [!IMPORTANT]
> **Environment:** Project akan dibuat fresh di direktori `c:\Users\richw\Herd\Booknail`. Direktori saat ini hanya berisi PRD, sehingga aman untuk `laravel new` di sana. Namun karena Laragon/Herd digunakan, saya perlu tahu: apakah **PHP** dan **Composer** tersedia di PATH PowerShell?

> [!WARNING]
> **PWA Ready:** Implementasi Service Worker & Web App Manifest akan diintegrasikan namun tidak dapat diuji penuh tanpa HTTPS. Di Herd localhost, ini akan terdaftar namun tidak fully installable.

---

## Open Questions

> [!IMPORTANT]
> 1. **WA Gateway Provider:** Gunakan Fonnte atau Wablas? (default: Fonnte — lebih populer & dokumentasi lebih lengkap)
> 2. **Queue Driver:** Redis atau Database? (default: Database — tidak perlu Redis tambahan di Herd)
> 3. **PDF Export:** Gunakan `barryvdh/laravel-dompdf` atau `spatie/laravel-pdf`? (default: `barryvdh/laravel-dompdf`)
> 4. **Excel Export:** Gunakan `maatwebsite/excel`? (default: Ya)
> 5. **DP Minimum:** Berapa persen dari total harga? (default: 30%)

---

## Proposed Changes

### Phase 1 — Foundation: Laravel Setup, Database & Auth

#### [NEW] Laravel Project Bootstrap
- `laravel new` di direktori `c:\Users\richw\Herd\Booknail` dengan Breeze (Livewire stack) + Tailwind

#### [NEW] Database Migrations
| File | Deskripsi |
|---|---|
| `create_users_table.php` | Tambah kolom `phone`, `role`, `loyalty_points` |
| `create_categories_table.php` | Tabel kategori layanan |
| `create_services_table.php` | Tabel master layanan |
| `create_nail_artists_table.php` | Profil nail artist |
| `create_artist_schedules_table.php` | Shift & jadwal libur |
| `create_bookings_table.php` | Transaksi reservasi + `custom_design_photo` |
| `create_booking_details_table.php` | Pivot detail layanan per booking |
| `create_payments_table.php` | Bukti DP |
| `create_reviews_table.php` | Rating & ulasan |
| `create_wa_logs_table.php` | Log notifikasi WA |

#### [NEW] Eloquent Models + Relationships
- `User`, `Category`, `Service`, `NailArtist`, `ArtistSchedule`, `Booking`, `BookingDetail`, `Payment`, `Review`, `WaLog`

#### [NEW] RBAC Setup
- Install `spatie/laravel-permission`
- Seed roles: `guest`, `customer`, `admin`
- Middleware: `role:admin`, `role:customer`

---

### Phase 2 — Admin Panel: Back-Office & Staff Management

#### [NEW] Admin Dashboard (`/admin`)
- Statistik: total booking hari ini, revenue bulan ini, pending DP, review rating
- Kalender interaktif (FullCalendar.js) — tampilan mingguan/bulanan

#### [NEW] CRUD Admin Pages (Livewire Components)
| Komponen | Fungsi |
|---|---|
| `Admin/Services/Index` | CRUD layanan + kategori |
| `Admin/Artists/Index` | Kelola profil nail artist |
| `Admin/Artists/Schedule` | Atur shift & hari libur per artist |
| `Admin/Bookings/Index` | Daftar booking + konfirmasi DP |
| `Admin/Bookings/WalkIn` | Registrasi walk-in langsung |
| `Admin/Reports/Index` | Ekspor PDF/Excel |

---

### Phase 3 — Customer Front-End, Booking Engine & Custom Upload

#### [NEW] Public Pages (Guest-accessible)
- Landing page: hero section, katalog layanan, galeri portofolio, CTA booking
- Halaman katalog dengan filter kategori

#### [NEW] Booking Flow (Livewire multi-step wizard)
1. **Step 1:** Pilih layanan (multi-select) + Auto Duration Calculator
2. **Step 2:** Pilih nail artist + tanggal + jam (Slot Checking Algorithm)
3. **Step 3:** Upload foto desain custom (opsional)
4. **Step 4:** Review & konfirmasi + Upload bukti DP

#### [NEW] Core Business Logic
```php
// SlotCheckingService.php
// Validasi overlap: (T_start < existing_end) AND (T_end > existing_start)

// AutoDurationCalculator.php
// Sum durasi semua service yang dipilih

// BookingCancellationCommand.php
// CancelUnpaidBookings — dijalankan setiap 5 menit via Scheduler
```

#### [NEW] File Storage
- Custom design photo: `storage/app/public/designs/`
- Bukti DP: `storage/app/public/payments/`
- Validasi: JPG, PNG, PDF, max 2MB

---

### Phase 4 — WhatsApp Gateway, Cron Jobs & Loyalty System

#### [NEW] WhatsApp Gateway Integration
```php
// Services/WhatsAppService.php
// Driver: Fonnte API (https://api.fonnte.com/send)
// Fallback mock driver untuk development

// Jobs/SendWhatsAppJob.php
// Diproses via Laravel Queue (database driver)
```

#### [NEW] Notifikasi Otomatis
| Trigger | Pesan |
|---|---|
| Booking dibuat | Konfirmasi booking + instruksi DP |
| DP dikonfirmasi admin | Booking confirmed + detail jadwal |
| H-1 pukul 09:00 | Pengingat janji temu besok |
| 2 jam sebelum start | Pengingat final |

#### [NEW] Task Scheduler (Cron Jobs)
```php
// Console/Kernel.php (atau bootstrap/app.php di L11)
Schedule::command('bookings:cancel-unpaid')->everyFiveMinutes();
Schedule::command('wa:send-reminders')->dailyAt('09:00');
Schedule::command('wa:send-two-hour-reminders')->everyThirtyMinutes();
```

#### [NEW] Loyalty Points System
- Otomatis tambah poin saat booking `completed`
- Formula: `total_price / 10000` poin (1 poin = Rp 10.000 spent)
- Redeem: 100 poin = diskon Rp 10.000 pada booking berikutnya

#### [NEW] Review System
- Rating 1-5 bintang per nail artist
- Komentar teks + opsional foto
- Hanya bisa review setelah booking `completed`

---

### Phase 5 — PWA, Testing & Polish

#### [NEW] PWA Configuration
- `public/manifest.json` — app metadata
- `public/sw.js` — service worker (cache strategy)
- App icons berbagai ukuran

#### [NEW] UI/UX Polish
- Tema: dark mode dengan aksen pink/rose gold (sesuai branding nail art)
- Responsive mobile-first
- Animasi transisi halus (Alpine.js)

---

## Stack & Dependencies

| Package | Fungsi |
|---|---|
| `laravel/breeze` | Starter kit auth (Livewire stack) |
| `spatie/laravel-permission` | RBAC multi-role |
| `livewire/livewire` | Reactive UI tanpa full SPA |
| `barryvdh/laravel-dompdf` | Export PDF |
| `maatwebsite/excel` | Export Excel |
| `intervention/image` | Resize/validasi gambar upload |

---

## Verification Plan

### Automated Tests
```bash
php artisan test
php artisan migrate:fresh --seed
php artisan schedule:run
php artisan queue:work --stop-when-empty
```

### Manual Verification
1. Registrasi sebagai Customer → booking → upload DP → lihat status
2. Login sebagai Admin → konfirmasi DP → lihat kalender → ekspor laporan
3. Cek auto-cancellation setelah 60 menit tanpa DP
4. Verifikasi slot conflict detection saat booking bersamaan
5. Cek loyalty points setelah booking completed
6. Review setelah transaksi selesai

---

## Urutan Eksekusi

1. ✅ Install Laravel + dependencies
2. ✅ Buat semua migrasi & seed data awal
3. ✅ Setup RBAC + Auth pages
4. ✅ Admin panel (CRUD + kalender)
5. ✅ Booking engine + slot checking
6. ✅ WhatsApp integration + scheduler
7. ✅ Loyalty + review system
8. ✅ PWA manifest + polish UI
