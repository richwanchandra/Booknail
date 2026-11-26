Berikut adalah dokumen **Product Requirement Document (PRD)** yang telah diperbarui dengan mengintegrasikan 3 kelompok fitur tambahan (Upload Desain Custom, WhatsApp Gateway & Pengingat Otomatis, serta Otomatisasi Task Scheduler/Cron Job & Sistem Loyalty/Review) dalam format Markdown (`.md`):

# Product Requirement Document (PRD)

## NailArt Reservation & Scheduling Web System (Laravel Framework)

| Parameter | Spesifikasi |
| --- | --- |
| **Nama Produk** | NailArt Reservation & Scheduling Web System |
| **Target Pengguna** | Pelanggan Studio Nail Art & Admin/Pemilik UMKM

 |
| **Backend Framework** | Laravel 11.x (PHP 8.2+) |
| **Frontend Stack** | Blade / Livewire / Tailwind CSS |
| **Database System** | MySQL 8.0+

 |
| **Authentication & RBAC** | Laravel Breeze / Spatie Laravel-Permission |
| **Notification Engine** | WhatsApp Gateway API (Fonnte / Wablas API)

 |
| **Task Automation** | Laravel Task Scheduler & Queue System |

---

## 1. Visi & Tujuan Produk

* **Visi:** Menyediakan platform reservasi digital yang responsif, intuitif, dan terotomatisasi bagi UMKM *nail art* guna mengoptimalkan alokasi waktu *nail artist*, menekan tingkat *no-show* pelanggan, serta meningkatkan retensi konsumen.


* **Tujuan:**
* Mempermudah pelanggan memesan layanan dan memilih desain kuku secara *online* 24/7.


* Mengotomatisasi kalkulasi alokasi durasi pengerjaan dan pembatalan transaksi pasif.


* Mengirim notifikasi pengingat janji temu otomatis via WhatsApp untuk mengurangi keterlambatan.


* Menyediakan sistem poin loyalitas dan ulasan guna membangun relasi jangka panjang dengan pelanggan.



---

## 2. Hak Akses & Peran Pengguna (*User Roles & RBAC*)

Sistem menerapkan aturan *Role-Based Access Control* (RBAC) menggunakan *middleware* Laravel:

| Peran (*Role*) | Deskripsi Hak Akses |
| --- | --- |
| **Guest** | Akses ke landing page, melihat katalog *nail art*, galeri foto, portofolio, dan ketersediaan slot jadwal.

 |
| **Customer** | Registrasi/login, mengunggah foto acuan desain *custom*, mengajukan reservasi, unggah bukti DP, *reschedule*, melihat poin loyalitas, serta memberikan ulasan/rating.

 |
| **Admin / Manager** | Kelola data master layanan, jadwal shift/libur teknisi, konfirmasi DP, registrasi *walk-in*, kalender studio, pengiriman pengingat WA manual/otomatis, dan ekspor laporan keuangan.

 |

---

## 3. Spesifikasi Persyaratan Fungsional (*Functional Requirements*)

### 3.1. Modul Otentikasi & Profil Pengguna

* **FR-AUTH-01:** Pendaftaran akun pelanggan baru (*email*, nomor WhatsApp aktif, *password*).


* **FR-AUTH-02:** Otentikasi *Login*, *Logout*, dan *Reset Password* berbasis *token*.


* **FR-AUTH-03:** Dasbor profil pelanggan menampilkan riwayat reservasi, status *reschedule*, dan akumulasi poin loyalitas.

### 3.2. Modul Katalog, Galeri & Custom Design Upload

* **FR-SVC-01:** Admin dapat mengelola data layanan (*Category*, *Name*, *Price*, *Duration*, *Description*).


* **FR-SVC-02 (Upload Custom Design):** Pelanggan dapat mengunggah foto contoh desain kuku dari perangkat internal (misal dari Pinterest/Instagram) saat mengajukan pemesanan.


* **FR-SVC-03:** Pelanggan dapat memfilter katalog berdasarkan kategori (*Manicure*, *Pedicure*, *Nail Art Custom*, *Extension*).



### 3.3. Modul Penjadwalan & Mesin Reservasi (*Booking Engine*)

* **FR-BKG-01:** Pelanggan memilih tanggal, kombinasi layanan, dan *nail artist*.


* **FR-BKG-02 (Auto Duration Calculator):** Sistem menghitung total durasi pengerjaan otomatis berdasarkan akumulasi waktu layanan.


* **FR-BKG-03 (Slot Checking Algorithm):** Sistem memvalidasi ketersediaan jam kerja *nail artist* dan memblokir slot bentrok.


* **FR-BKG-04 (Auto-Cancellation Cron Job):** Sistem secara otomatis mengubah status reservasi `pending` menjadi `cancelled` jika pelanggan tidak mengunggah bukti transfer DP dalam rentang waktu $1 \times 60$ menit.


* **FR-BKG-05 (Reschedule):** Pelanggan dapat mengajukan jadwal ulang maksimal $H-1$ dari waktu pengerjaan.



### 3.4. Modul Pembayaran & Integrasi WhatsApp Gateway

* **FR-PAY-01:** Rincian tagihan secara otomatis menghitung *Down Payment* (DP) minimum.


* **FR-PAY-02:** Unggah bukti pembayaran DP (JPG, PNG, PDF, max 2MB).


* **FR-WA-01 (Instant WA Notification):** Sistem mengirimkan pesan WhatsApp otomatis berisi rincian booking saat reservasi diajukan dan saat DP dikonfirmasi admin.


* **FR-WA-02 (Automated Reminder):** Sistem mengirimkan pengingat janji temu otomatis via WhatsApp kepada pelanggan pada $H-1$ dan $2$ jam sebelum jam perawatan.



### 3.5. Modul Loyalty Points & Review System

* **FR-LYT-01:** Pelanggan mendapatkan Poin Loyalitas otomatis setelah transaksi dinyatakan `completed` oleh admin.
* **FR-LYT-02:** Poin dapat ditukarkan dengan potongan harga pada reservasi berikutnya.
* **FR-REV-01:** Pelanggan dapat memberikan rating bintang (1–5) dan ulasan ulasan teks/foto khusus untuk *nail artist* yang melayaninya.



### 3.6. Modul Admin, Staf & Pelaporan

* **FR-ADM-01 (Staff Shift & Leave Management):** Admin dapat mengatur jam kerja, jam istirahat, dan tanggal libur khusus per *nail artist*.
* **FR-ADM-02:** Pencatatan pelanggan *walk-in* langsung oleh admin untuk memblokir slot secara *real-time*.


* **FR-ADM-03:** Tampilan Kalender Interaktif (*Calendar View*) mingguan/bulanan.


* **FR-ADM-04:** Ekspor rekapitulasi data reservasi dan laporan pendapatan bulanan ke format PDF / Excel.



---

## 4. Skema Basis Data & Entitas Eloquent (*Database Schema*)

Sistem menggunakan struktur tabel relasional berikut:

| Tabel | Kolom Utama | Keterangan Relasi |
| --- | --- | --- |
| **`users`** | `id`, `name`, `email`, `phone`, `password`, `role`, `loyalty_points` | Menyimpan data pelanggan dan staf admin.

 |
| **`categories`** | `id`, `name`, `slug` | Kategori jenis perawatan kuku.

 |
| **`services`** | `id`, `category_id`, `name`, `price`, `duration_minutes`, `description` | Data master jenis layanan (*BelongsTo Category*).

 |
| **`nail_artists`** | `id`, `user_id`, `is_active` | Profil teknisi kuku (*BelongsTo User*).

 |
| **`artist_schedules`** | `id`, `artist_id`, `day_of_week`, `start_time`, `end_time`, `is_off` | Pengaturan jam shift & libur staf (*BelongsTo Artist*). |
| **`bookings`** | `id`, `booking_code`, `customer_id`, `artist_id`, `booking_date`, `start_time`, `end_time`, `custom_design_photo`, `total_price`, `dp_amount`, `status` | Record transaksi reservasi (*HasMany Details*).

 |
| **`booking_details`** | `id`, `booking_id`, `service_id`, `price` | Pivot table rincian layanan.

 |
| **`payments`** | `id`, `booking_id`, `proof_file`, `status`, `verified_at` | Data bukti bayar DP (*BelongsTo Booking*).

 |
| **`reviews`** | `id`, `booking_id`, `customer_id`, `artist_id`, `rating`, `comment` | Rating & ulasan staf (*BelongsTo Booking*).

 |
| **`wa_logs`** | `id`, `phone_number`, `message_type`, `status`, `sent_at` | Log riwayat pengiriman notifikasi WhatsApp.

 |

---

## 5. Aturan Bisnis Utama (*Core Business Logic*)

### A. Algoritma Validasi Bentrok Jadwal

Saat reservasi diajukan pada tanggal $D$, teknisi $A$, jam mulai $T_{start}$, dan durasi total $D_{total}$ ($T_{end} = T_{start} + D_{total}$):
Sistem mengeksekusi pemeriksaan tumpang tindih waktu:

1. Cek tabel `artist_schedules`: pastikan $D$ bukan hari libur teknisi $A$ dan rentang waktu $[T_{start}, T_{end}]$ berada di dalam jam shift kerja.
2. Cek tabel `bookings` untuk $A$ pada tanggal $D$ dengan status `confirmed` atau `pending`.
3. Terdapat bentrok jadwal jika:
$(T_{start} < \text{existing\_end\_time}) \land (T_{end} > \text{existing\_start\_time})$
4. Jika bentrok, sistem menolak reservasi dan menampilkan pesan peringatan.



### B. Algoritma Pembatalan Otomatis (Laravel Task Scheduler)

Sistem menjalankan perintah terjadwal (`Cron Job`) setiap 5 menit:

```php
// app/Console/Commands/CancelUnpaidBookings.php
Booking::where('status', 'pending')
    ->where('created_at', '<=', now()->subMinutes(60))
    ->whereDoesntHave('payment')
    ->update(['status' => 'cancelled']);

```

*Dampak:* Slot waktu yang tergantung tanpa pembayaran DP otomatis kembali terbuka untuk pelanggan lain.

### C. Alur Pengiriman WhatsApp Reminder (Queue Engine)

Pekerjaan pengiriman pesan diolah melalui *Laravel Queue* untuk menjaga performa server:

1. $H-1$ Pukul 09:00 WIB: *Scheduler* memicu pencarian seluruh jadwal pengerjaan esok hari dan mengirimkan WA pengingat.


2. $2$ jam sebelum $T_{start}$: *Scheduler* memicu notifikasi pengingat kedua.



---

## 6. Persyaratan Non-Fungsional (*Non-Functional Requirements*)

* **Keamanan (Security):** Enkripsi *password* menggunakan *Bcrypt*, proteksi CSRF token, sanitasi input file *custom design* & bukti DP, serta otorisasi via *Laravel Policy*.


* **Performa & Skalabilitas (Performance):** Penggunaan *Laravel Queue* (Redis/Database driver) untuk pemrosesan WhatsApp API agar *page load* pelanggan tetap $\le 2$ detik.


* **Progressive Web App (PWA Ready):** Menggunakan *Service Worker* dan *Web App Manifest* sehingga situs dapat diinstal di layar utama ponsel pelanggan tanpa melalui Play Store/App Store.


* **Evaluasi Usability:** Target skor *System Usability Scale* (SUS) dari responden minimal bernilai $\ge 70$ (kategori "Baik").



---

## 7. Tahapan Pengembangan & Milestones (Laravel Workflow)

1. **Fase 1 - Database, Auth & Role Setup:** Migrasi database, model Eloquent, autentikasi RBAC, dan struktur tabel pendukung.


2. **Fase 2 - Back-Office & Staff Management:** Fitur CRUD layanan, galeri, kalender jadwal, dan manajemen shift teknisi.


3. **Fase 3 - Front-End, Custom Upload & Booking Engine:** Integrasi pencarian slot *real-time*, kalkulasi durasi, dan pengunggah gambar acuan desain.


4. **Fase 4 - WA Gateway, Cron Jobs & Loyalty System:** Integrasi API WhatsApp, konfigurasi pembatalan DP otomatis via *Task Scheduler*, modul poin & ulasan.


5. **Fase 5 - Testing & Deployment:** Pengujian fungsionalitas (*Black-Box Testing*) dan evaluasi kepuasan pengguna (*System Usability Scale*).