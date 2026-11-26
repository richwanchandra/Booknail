# PROPOSAL SKRIPSI

**PERANCANGAN APLIKASI RESERVASI LAYANAN NAIL ART BERBASIS WEB PADA NAIL GLAM STUDIO**

---

## DAFTAR ISI

- [BAB I PENDAHULUAN](#bab-i-pendahuluan)
  - [1.1 Latar Belakang Masalah](#11-latar-belakang-masalah)
  - [1.2 Batasan Masalah](#12-batasan-masalah)
  - [1.3 Tujuan dan Manfaat](#13-tujuan-dan-manfaat)
    - [1.3.1 Tujuan](#131-tujuan)
    - [1.3.2 Manfaat](#132-manfaat)
  - [1.4 Metodologi Penelitian](#14-metodologi-penelitian)
  - [1.5 Lokasi dan Waktu Pelaksanaan](#15-lokasi-dan-waktu-pelaksanaan)
  - [1.6 Referensi](#16-referensi)
  - [1.7 Sistematika Penulisan](#17-sistematika-penulisan)
- [BAB II DASAR TEORITIK, METODOLOGI, DAN PERANCANGAN](#bab-ii-dasar-teoritik-metodologi-dan-perancangan)
  - [2.1 Teori Dasar](#21-teori-dasar)
  - [2.2 Perancangan Proses](#22-perancangan-proses)
  - [2.3 Perancangan Basis Data](#23-perancangan-basis-data)
  - [2.4 Perancangan Antarmuka Sistem](#24-perancangan-antarmuka-sistem)
  - [2.5 Perancangan Pembuatan Kode](#25-perancangan-pembuatan-kode)
- [BAB III PEMBUATAN DAN IMPLEMENTASI](#bab-iii-pembuatan-dan-implementasi)
  - [3.1 Tata Laksana Program yang Dibuat](#31-tata-laksana-program-yang-dibuat)
  - [3.2 Kebutuhan Implementasi Sistem](#32-kebutuhan-implementasi-sistem)
  - [3.3 Rencana Implementasi Sistem dan Jadwal](#33-rencana-implementasi-sistem-dan-jadwal)
  - [3.4 Perawatan Sistem dan Jadwal](#34-perawatan-sistem-dan-jadwal)
- [BAB IV HASIL PENGUJIAN DAN PEMBAHASAN](#bab-iv-hasil-pengujian-dan-pembahasan)
  - [4.1 Rencana Pengujian](#41-rencana-pengujian)
- [BAB V KESIMPULAN DAN SARAN](#bab-v-kesimpulan-dan-saran)
  - [5.1 Kesimpulan Target/Kondisi yang Diharapkan](#51-kesimpulan-targetkondisi-yang-diharapkan)
  - [5.2 Saran Pengembangan](#52-saran-pengembangan)
- [LAMPIRAN](#lampiran)

---

## BAB I PENDAHULUAN

### 1.1 Latar Belakang Masalah

Perkembangan industri kecantikan, khususnya pada sektor estetika kuku (*nail art*) dan perawatan diri, mengalami peningkatan pesat seiring dengan tingginya kesadaran masyarakat akan penampilan. Nail Glam Studio merupakan salah satu pelaku usaha yang bergerak di bidang ini. Dalam operasionalnya, layanan *nail art* memiliki karakteristik khusus di mana durasi pengerjaan sangat bervariasi bergantung pada tingkat kompleksitas desain dan jenis layanan yang dipilih oleh pelanggan. Di sisi lain, Nail Glam Studio memiliki keterbatasan pada jumlah tempat duduk (*station*) dan ketersediaan teknisi (*nail artist*) pada waktu yang bersamaan.

Saat ini, proses reservasi di Nail Glam Studio masih dilakukan secara konvensional, yaitu pelanggan melakukan pemesanan melalui pesan WhatsApp, media sosial, atau datang langsung ke lokasi (*walk-in*). Proses pencatatan yang masih dilakukan secara manual ini rentan terhadap *human error*. Hal ini sering kali menyebabkan tingginya risiko terjadinya *double booking* atau bentrok jadwal antara satu pelanggan dengan pelanggan lainnya. Selain itu, pelanggan yang datang secara langsung (*walk-in*) sering kali mengalami waktu tunggu yang tidak pasti jika kapasitas studio sedang penuh atau seluruh teknisi sedang melayani pelanggan lain.

Permasalahan administratif juga turut dialami oleh pihak Nail Glam Studio, di mana pemilik maupun teknisi harus meluangkan waktu secara berulang untuk membalas pertanyaan pelanggan mengenai ketersediaan jadwal dan jenis layanan. Data transaksi maupun reservasi yang dicatat secara tidak terstruktur menyulitkan pengelola dalam melacak riwayat pelanggan, memantau jam sibuk (*peak hours*), serta membuat rekapitulasi laporan secara cepat dan akurat. Mengacu pada berbagai kendala tersebut, dibutuhkan suatu sistem informasi berbasis web yang dapat menyediakan informasi slot secara transparan dan terstruktur agar proses operasional menjadi lebih efisien.

Oleh karena itu, penelitian ini akan berfokus pada perancangan dan pembangunan aplikasi reservasi layanan *nail art* berbasis web. Sistem yang dikembangkan akan dirancang untuk melakukan alokasi dan perhitungan slot waktu secara otomatis berdasarkan durasi layanan, serta melakukan pengecekan konflik jadwal (*double booking*) dengan mempertimbangkan ketersediaan teknisi dan kapasitas studio secara *real-time*. Selain itu, sistem akan diintegrasikan dengan layanan pengingat melalui WhatsApp sebelum jadwal reservasi tiba. Untuk meminimalkan *no-show* atau reservasi yang menggantung, sistem juga memiliki mekanisme pembatalan otomatis (auto-cancellation) jika pelanggan tidak melakukan konfirmasi pembayaran uang muka (*down payment*) dalam batas waktu yang telah ditetapkan. Berdasarkan latar belakang tersebut, penelitian ini mengangkat judul **"Perancangan Aplikasi Reservasi Layanan Nail Art Berbasis Web pada Nail Glam Studio"**.

### 1.2 Batasan Masalah

Untuk menjaga agar penelitian ini lebih fokus dan terarah, ditetapkan batasan masalah sebagai berikut:
1. Sistem yang dibangun berupa aplikasi web yang responsif (dapat diakses dengan baik melalui perangkat desktop maupun mobile).
2. Terdapat dua peran utama pengguna (*user*), yaitu Admin/Pemilik dan Pelanggan.
3. Fitur yang dapat diakses oleh Admin meliputi: mengelola layanan, mengelola harga dan durasi layanan, mengelola jam operasional, mengelola data teknisi, mengatur kapasitas studio/station, mengelola reservasi (konfirmasi, penjadwalan ulang/reschedule, pembatalan), pengaturan aturan pembatalan, pengaturan reminder, dan melihat rekapitulasi laporan.
4. Fitur yang dapat diakses oleh Pelanggan meliputi: registrasi dan login, melihat katalog layanan beserta harga dan durasinya, melihat ketersediaan slot waktu secara real-time, membuat reservasi, mengunggah bukti pembayaran (*down payment*), melihat status reservasi, melakukan reschedule (sesuai syarat dan ketentuan), dan melihat riwayat reservasi.
5. Sistem tidak menggunakan sistem pembayaran otomatis atau *payment gateway* yang kompleks, melainkan menggunakan metode transfer bank di mana pelanggan mengunggah bukti transfer, kemudian diverifikasi secara manual oleh admin.
6. Sistem menggunakan durasi masing-masing layanan sebagai dasar utama penentuan rentang slot waktu yang dialokasikan.
7. Sistem dirancang untuk melakukan validasi konflik jadwal guna meminimalkan atau mencegah potensi *double booking*.
8. Sistem menyediakan notifikasi pengingat melalui WhatsApp.
9. Sistem menyediakan mekanisme pembatalan otomatis (*auto-cancel*) terhadap reservasi yang melewati batas waktu pembayaran yang ditentukan.
10. Evaluasi fungsional sistem menggunakan metode *Black-Box Testing*, dan evaluasi usabilitas menggunakan *System Usability Scale* (SUS).
11. Sistem ini tidak mencakup fitur di luar reservasi, seperti marketplace, sistem *payroll* (penggajian) teknisi, *inventory*, atau modul akuntansi keuangan.

### 1.3 Tujuan dan Manfaat

#### 1.3.1 Tujuan
1. Merancang dan membangun aplikasi reservasi layanan *nail art* berbasis web yang sesuai dengan kebutuhan operasional Nail Glam Studio.
2. Mengembangkan mekanisme alokasi waktu otomatis berdasarkan durasi layanan, ketersediaan teknisi, dan kapasitas studio yang dirancang untuk mencegah terjadinya *double booking*.
3. Mengimplementasikan fitur pengingat (*reminder*) reservasi melalui notifikasi WhatsApp untuk membantu pelanggan datang tepat waktu.
4. Mengimplementasikan mekanisme pembatalan otomatis terhadap reservasi yang tidak dikonfirmasi pembayarannya guna mengoptimalkan *slot availability*.
5. Melakukan pengujian fungsionalitas dan *usability* dari sistem yang dirancang.

#### 1.3.2 Manfaat
1. **Bagi Nail Glam Studio:** Mengoptimalkan alokasi teknisi, meminimalkan *double booking*, mempercepat proses reservasi, dan menyederhanakan pelaporan.
2. **Bagi Pelanggan:** Mempermudah pelanggan dalam melihat jadwal ketersediaan layanan secara *real-time*, melakukan *booking* dari mana saja, dan mendapatkan notifikasi pengingat via WhatsApp.
3. **Bagi Peneliti:** Menambah wawasan, pengalaman, dan penerapan nyata terkait ilmu perancangan sistem informasi, *database*, dan rekayasa perangkat lunak.
4. **Bagi Akademik:** Sebagai sumber referensi, perbandingan, atau studi literatur untuk penelitian selanjutnya yang berkaitan dengan sistem informasi penjadwalan dan reservasi berbasis web.

### 1.4 Metodologi Penelitian

Metode penelitian yang digunakan mengadaptasi model *System Development Life Cycle* (SDLC) Waterfall, yang terdiri dari tahapan berikut:
1. **Requirements Analysis (Analisa Kebutuhan):** Pengumpulan data melalui observasi langsung, wawancara dengan pengelola Nail Glam Studio, serta studi pustaka dari penelitian terdahulu yang relevan. Pada tahap ini ditentukan kebutuhan fungsional dan non-fungsional aplikasi.
2. **System Design (Perancangan Sistem):** Membuat rancangan arsitektur sistem, *Use Case*, *Activity Diagram*, *Sequence Diagram*, perancangan basis data menggunakan ERD dan spesifikasi tabel, serta pembuatan *mockup* antarmuka aplikasi.
3. **Implementation (Implementasi):** Proses penerjemahan desain sistem ke dalam bentuk baris-baris kode (*coding*) menggunakan bahasa pemrograman PHP, HTML, CSS, JavaScript, framework yang sesuai, serta konfigurasi basis data MySQL.
4. **Testing (Pengujian):** Menguji fungsionalitas aplikasi menggunakan *Black-Box Testing* untuk memverifikasi kesesuaian input dan output, serta evaluasi usabilitas menggunakan *System Usability Scale* (SUS).
5. **Maintenance (Pemeliharaan):** Pemeliharaan sistem secara berkala (*akan dilakukan jika sistem telah digunakan secara penuh di waktu mendatang*).

### 1.5 Lokasi dan Waktu Pelaksanaan

Penelitian dan pengumpulan data dirancang untuk dilakukan di lingkungan Nail Glam Studio, dengan jadwal penelitian yang disesuaikan selama periode pengerjaan skripsi.

### 1.6 Referensi

Referensi dalam perancangan penelitian ini mengambil beberapa studi literatur terdahulu, di antaranya:
- Penelitian "Perancangan Aplikasi Reservasi pada Avril Nailz Berbasis Web" yang menggunakan metode Agile Scrum.
- Penelitian "Perancangan Sistem Booking Salon Berbasis Web pada Salon Ratih Langit" yang mengevaluasi purwarupa (prototyping) dengan menggunakan kuesioner SUS.
- Penelitian "Sistem Informasi Penjadwalan Appointment Berbasis Web di Soraaya Studio" yang berfokus pada penjadwalan otomatis menggunakan pendekatan Waterfall. 
(Daftar referensi lengkap dijabarkan pada bagian Lampiran dan Bab II).

### 1.7 Sistematika Penulisan

Sistematika penulisan proposal ini disusun sebagai berikut:
- **BAB I PENDAHULUAN:** Berisi latar belakang, batasan masalah, tujuan, manfaat, metodologi, dan sistematika penulisan.
- **BAB II DASAR TEORITIK, METODOLOGI, DAN PERANCANGAN:** Membahas landasan teori, analisis kebutuhan, perancangan diagram proses (UML), basis data, dan antarmuka.
- **BAB III PEMBUATAN DAN IMPLEMENTASI:** Menguraikan rencana tata laksana implementasi program dan kebutuhan sistem (software/hardware).
- **BAB IV HASIL PENGUJIAN DAN PEMBAHASAN:** Menjelaskan rencana skenario pengujian aplikasi menggunakan metode *Black-Box* dan evaluasi SUS.
- **BAB V KESIMPULAN DAN SARAN:** Memaparkan target/harapan yang ingin dicapai beserta saran untuk perbaikan sistem di masa mendatang.

---

## BAB II DASAR TEORITIK, METODOLOGI, DAN PERANCANGAN

### 2.1 Teori Dasar

#### 2.1.1 Reservasi
Reservasi adalah proses pemesanan suatu fasilitas, tempat, barang, atau jasa sebelum waktu penggunaannya, guna memastikan pengguna mendapatkan hak atas apa yang dipesan tersebut pada saat waktu yang ditentukan.

#### 2.1.2 Sistem Informasi Reservasi
Sistem informasi reservasi adalah perpaduan perangkat keras, perangkat lunak, dan prosedur yang memungkinkan suatu organisasi menerima, menyimpan, dan memproses data pemesanan secara komputasi menjadi informasi ketersediaan jadwal yang terintegrasi.

#### 2.1.3 Nail Art
*Nail art* merupakan seni menghias, melukis, dan memperindah kuku yang seringkali membutuhkan ketelitian dan variasi durasi waktu pengerjaan, bergantung pada gaya, bahan, dan jumlah detail dari masing-masing desain.

#### 2.1.4 Penjadwalan
Penjadwalan adalah pengalokasian waktu, sumber daya, maupun fasilitas secara sistematis. Pada layanan jasa, penjadwalan melibatkan sinkronisasi antara waktu pelanggan, ketersediaan staf, dan ketersediaan ruangan kerja.

#### 2.1.5 Alokasi Waktu
Alokasi waktu merupakan durasi spesifik yang ditetapkan untuk pengerjaan suatu tugas. Dalam sistem ini, alokasi waktu dirancang agar otomatis menyesuaikan dengan estimasi lama pengerjaan setiap jenis *nail art* yang dipilih pelanggan.

#### 2.1.6 Double Booking
*Double booking* merupakan kondisi anomali penjadwalan di mana dua pelanggan atau lebih tercatat untuk menggunakan sumber daya yang sama (seperti staf atau ruangan) pada waktu yang bersamaan.

#### 2.1.7 Teknisi/Nail Artist
Teknisi atau *nail artist* merupakan sumber daya manusia yang mengeksekusi layanan. Dalam konteks penjadwalan, keberadaan teknisi dipetakan sebagai sumber daya terbatas yang harus diikutsertakan dalam validasi jadwal.

#### 2.1.8 Notifikasi WhatsApp
Notifikasi WhatsApp merupakan pesan teks atau multimedia yang dikirim melalui sistem otomasi (*API Gateway*) kepada pengguna untuk menginformasikan status sistem atau jadwal, berfungsi sebagai pengingat atau *reminder*.

#### 2.1.9 Pembatalan Otomatis
Pembatalan otomatis adalah mekanisme berbasis sistem yang secara berkala memeriksa kondisi tertentu (misalnya waktu kadaluarsa pembayaran) dan membatalkan pesanan tanpa campur tangan admin manusia, lalu mengembalikan slot yang batal agar tersedia kembali.

#### 2.1.10 Website
Website adalah sekumpulan halaman web yang tergabung dalam sebuah domain atau subdomain, dihosting pada *web server* yang dapat diakses melalui internet.

#### 2.1.11 Web Application
Aplikasi berbasis web adalah aplikasi klien-server yang kliennya berupa antarmuka pengguna berbasis browser, menyajikan fungsionalitas aplikasi penuh tanpa perlu diunduh secara lokal oleh pelanggan.

#### 2.1.12 Waterfall
Metodologi siklus hidup pengembangan perangkat lunak (SDLC) linear berurutan di mana setiap tahap (analisis, desain, implementasi, pengujian) mengalir ke bawah secara sistematis seperti air terjun.

#### 2.1.13 Black-Box Testing
Pengujian fungsionalitas yang tidak melihat ke dalam struktur kode, melainkan berfokus pada spesifikasi input yang diberikan terhadap kesesuaian output yang dihasilkan sistem.

#### 2.1.14 System Usability Scale (SUS)
Metodologi instrumen kuesioner ringkas (10 butir pertanyaan) yang digunakan untuk menilai usabilitas dan kemudahan sistem dari perspektif pengguna secara kuantitatif.

---

### 2.2 Perancangan Proses

#### 2.2.1 Teori Umum UML
*Unified Modeling Language* (UML) merupakan standar visualisasi dan perancangan perangkat lunak berorientasi objek yang membantu pemahaman alur kerja dan arsitektur sistem.

#### 2.2.2 Rancangan Diagram Proses

##### 2.2.2.1 Use Case Diagram
- **Aktor:** Terdapat dua aktor utama yaitu Pelanggan dan Admin. Sistem (*Scheduler/Notification Engine*) secara konseptual berjalan di latar belakang.
- **Use Case Pelanggan:** Register, Login, Melihat Katalog Layanan, Membuat Reservasi (memilih slot berdasarkan ketersediaan), Mengunggah Bukti Pembayaran (DP), Melihat Status Reservasi, Mengubah Jadwal (Reschedule), dan Membatalkan Reservasi.
- **Use Case Admin:** Login, Mengelola Kategori dan Layanan, Mengelola Data Teknisi dan Jadwal Kerja, Mengelola Jam Operasional & Kapasitas Station, Mengonfirmasi Reservasi (validasi pembayaran), Mengatur *Cancellation Rules* dan *Reminder*, Melihat Rekap Laporan.
- **Use Case Sistem (Otomasi):** Mengirim Notifikasi WhatsApp, Mengeksekusi Pembatalan Otomatis (*Auto-Cancellation*).

##### 2.2.2.2 Use Case Scenario (Contoh: Membuat Reservasi)
1. Pelanggan menavigasi ke halaman reservasi.
2. Pelanggan memilih jenis layanan.
3. Sistem mengkalkulasi durasi layanan dan memeriksa jadwal teknisi serta kapasitas studio, lalu menampilkan daftar slot yang tersedia.
4. Pelanggan memilih slot waktu.
5. Sistem memvalidasi kembali ketersediaan (*prevent double booking*).
6. Pelanggan menyetujui pemesanan.
7. Sistem mengubah status reservasi menjadi "Menunggu Pembayaran".

##### 2.2.2.3 Activity Diagram (Algoritma Alokasi Waktu)
Rancangan proses pengecekan alokasi waktu:
- *Input:* Tanggal dipilih, jam operasional hari tersebut, durasi layanan terpilih, jadwal kerja teknisi, kapasitas station, dan daftar reservasi aktif yang ada.
- *Proses:*
  1. Sistem mengambil rentang jam operasional (misalnya 10:00 - 20:00).
  2. Sistem mengambil durasi (misalnya Layanan A = 60 menit).
  3. Sistem mengkuantisasi slot waktu (contoh per 30 menit atau per 60 menit).
  4. Untuk setiap slot waktu, sistem mengecek jumlah reservasi aktif pada rentang waktu slot + durasi tersebut.
  5. Sistem membandingkan jumlah teknisi yang tidak ada jadwal dengan jumlah station yang tersedia.
  6. Jika masih ada teknisi dan station yang luang di rentang tersebut, slot diizinkan dan ditampilkan ke pelanggan.
- *Validasi akhir:* Ketika pelanggan menekan submit, pengecekan ini dijalankan ulang sebelum `INSERT` ke database. Jika bentrok, reservasi ditolak dan pelanggan diminta memilih slot lain.

##### 2.2.2.4 Sequence Diagram
(Menggambarkan urutan pengiriman pesan antara *Interface*, *Controller*, dan *Database*. Contoh: Pemanggilan API WhatsApp dilakukan *asynchronous* ketika status reservasi menjadi "Confirmed").

##### 2.2.2.5 Class Diagram
Terdapat *Class* utama: `User`, `Customer`, `Admin`, `Service`, `Technician`, `Reservation`, `Payment`, `Notification_Log`. Masing-masing kelas berelasi berdasarkan fungsi penjadwalan.

---

### 2.3 Perancangan Basis Data

#### 2.3.1 Conceptual Database Design
Relasi antar entitas mencakup seorang pelanggan (`customers`) dapat memiliki banyak reservasi (`reservations`). Setiap reservasi berisi detail layanan (`service`) dan dilayani oleh teknisi tertentu (`technicians`). Setiap reservasi juga terhubung pada entitas pembayaran (`payments`).

#### 2.3.2 Logical Database Design (ERD Description)
- Tabel `reservations` berelasi *Many-to-One* ke `customers` dan *Many-to-One* ke `technicians`.
- Tabel `reservations` berelasi *One-to-One* ke `payments` dan *One-to-Many* ke `notification_logs`.

#### 2.3.3 Table Specification
*Asumsi Perancangan Penelitian*:
1. **`users`**: `user_id` (PK), `email`, `password`, `role`.
2. **`customers`**: `customer_id` (PK), `user_id` (FK), `nama`, `no_wa`, `alamat`.
3. **`services`**: `service_id` (PK), `kategori`, `nama_layanan`, `durasi_menit`, `harga`.
4. **`technicians`**: `tech_id` (PK), `nama_teknisi`, `spesialisasi`, `status_aktif`.
5. **`stations`**: `station_id` (PK), `nama_station`, `deskripsi`.
6. **`reservations`**: `res_id` (PK), `customer_id` (FK), `tech_id` (FK), `service_id` (FK), `tgl_reservasi`, `waktu_mulai`, `waktu_selesai`, `status` (Pending/Confirmed/Cancelled/Completed), `batas_waktu_bayar`.
7. **`payments`**: `pay_id` (PK), `res_id` (FK), `nominal`, `bukti_transfer_url`, `status_bayar`.

---

### 2.4 Perancangan Antarmuka Sistem

#### 2.4.1 Mockup
*Mockup* sistem akan dirancang dengan pendekatan responsif (UI *Mobile First*).
- **Public & Customer Area:** Meliputi *Homepage*, *Katalog Layanan*, *Form Reservasi* (berupa *wizard step-by-step*), *Dashboard Pelanggan* (riwayat & upload DP), dan halaman *Reschedule*.
- **Admin Area:** Meliputi *Dashboard Admin* (grafik reservasi harian), *Kalender Penjadwalan*, form manajemen *Services* & *Technicians*, form validasi *Payments*, serta *Settings* untuk mengatur rentang waktu pembatalan otomatis.

#### 2.4.2 Windows Navigation Diagram
Menggambarkan hierarki menu dari *Landing Page* -> Login -> *Dashboard Customer* -> Reservasi -> Validasi.

---

### 2.5 Perancangan Pembuatan Kode

#### 2.5.1 Teori Pembuatan Kode
1. **HTML & CSS:** Sebagai standar representasi *markup* antarmuka.
2. **JavaScript:** Untuk interaktivitas klien, khususnya kalender reservasi dan perhitungan *real-time*.
3. **PHP:** Sebagai logika *backend* sistem (disesuaikan dengan *framework* seperti Laravel atau CodeIgniter pada saat implementasi).
4. **Bootstrap / CSS Framework:** Mempercepat perancangan tata letak (*layout*) sistem.
5. **MySQL:** Sebagai *Relational Database Management System* (RDBMS).
6. **Layanan WhatsApp API Gateway (e.g. Fonnte / Twilio):** *API Gateway* resmi atau pihak ketiga (*akan ditentukan pada tahap implementasi*) yang digunakan untuk memicu *webhook* / *endpoint* pengiriman notifikasi pengingat via nomor WA server.

---

## BAB III PEMBUATAN DAN IMPLEMENTASI

### 3.1 Tata Laksana Program yang Dibuat

#### 3.1.1 Persiapan Lingkungan Pengembangan
Akan dilakukan instalasi *web server* lokal (contoh: XAMPP/Herd), pengaturan basis data MySQL, dan instalasi *framework* pendukung.

#### 3.1.2 Membuat Database
Menerjemahkan perancangan spesifikasi tabel ke dalam *Data Definition Language* (DDL) di basis data.

#### 3.1.3 Implementasi Modul Sistem
Merancang kerangka dasar antarmuka pengguna untuk Admin dan Pelanggan beserta fitur autentikasinya.

#### 3.1.4 Implementasi Modul Reservasi
Mengimplementasikan form reservasi di mana pelanggan memilih layanan, dan sistem akan mengalkulasi durasi secara *backend*.

#### 3.1.5 Implementasi Alokasi Waktu & Pencegahan Double Booking
Logika (*query* ke *database*) dirancang untuk memvalidasi ketersediaan teknisi dan station. Sistem mengeksekusi validasi ganda sebelum melakukan operasi simpan (`INSERT`), untuk meminimalkan potensi terjadinya anomali kelipatan pemesanan jadwal (*race condition / double booking*).

#### 3.1.6 Implementasi Notifikasi WhatsApp
Mengintegrasikan *controller* dengan API WhatsApp. Ketika jadwal reservasi berstatus *Confirmed* dan waktu menunjukkan H-1 atau beberapa jam sebelum pelayanan, *Cron Job* atau layanan *background* akan mengirimkan pesan notifikasi.
*Data yang dikirim:* Nama pelanggan, layanan, tanggal, jam, dan lokasi.

#### 3.1.7 Implementasi Pembatalan Otomatis
Sistem dirancang untuk memeriksa atribut `batas_waktu_bayar` setiap menit menggunakan *Task Scheduler/Cron Job*. Jika waktu sekarang melampaui batas dan `status_bayar` masih *pending*, reservasi secara otomatis diubah menjadi *Cancelled*.

### 3.2 Kebutuhan Implementasi Sistem
1. **Software:** OS Windows/Mac, Web Browser, Code Editor (VS Code), Web Server Lokal, RDBMS (MySQL).
2. **Hardware:** Komputer/Laptop standar *development*, dan *smartphone* untuk validasi tampilan responsif.

### 3.3 Rencana Implementasi Sistem dan Jadwal
Tahap implementasi direncanakan akan berlangsung selama satu sampai dua bulan setelah proposal disetujui, mencakup pembuatan *database*, *backend*, integrasi API, dan perakitan *frontend*.

### 3.4 Perawatan Sistem dan Jadwal
Perawatan sistem (pemeliharaan kode dan pelacakan *bug*) direncanakan akan dilakukan secara berkelanjutan pasca rilis uji coba pertama kepada pengguna.

---

## BAB IV HASIL PENGUJIAN DAN PEMBAHASAN

*Catatan: Pada tahap proposal ini, bagian berikut disajikan sebagai bentuk **Rencana Pengujian** karena sistem masih dalam tahap perancangan.*

### 4.1 Rencana Pengujian

Sistem yang telah dibangun nantinya akan dievaluasi melalui berbagai metode guna memastikan fungsionalitas dan kemudahan penggunaan aplikasi.

#### 4.1.1 Rencana Pengujian Fungsionalitas Modul (Black-Box Testing)
Pengujian *Black-Box* akan difokuskan untuk menguji apakah fungsionalitas sistem berjalan sesuai rancangan, terutama pada modul kritis: alokasi jadwal, *double booking*, *WhatsApp reminder*, dan pembatalan otomatis.

**Contoh Rancangan Skenario Pengujian (Test Case):**

| No | Fitur | Skenario | Input Skenario | Expected Result | Status (Nantinya) |
|---|---|---|---|---|---|
| 1 | Pengecekan Slot | Menampilkan ketersediaan waktu untuk layanan berdurasi 60 menit. | Pilih Layanan A (durasi 60 mnt) pada tanggal 20. | Sistem menampilkan slot waktu yang hanya memiliki jeda/ruang kosong selama minimal 60 menit. | [Rencana] |
| 2 | Double Booking | Dua pelanggan mencoba memesan 1 teknisi di slot yang persis sama dan memproses di detik bersamaan. | User 1 & 2 menekan tombol 'Booking' di waktu bersamaan. | User 1 berhasil; User 2 ditolak dan mendapat peringatan "Slot sudah terisi". | [Rencana] |
| 3 | Auto-Cancellation | Membiarkan reservasi menggantung tanpa pembayaran hingga batas waktu (misal 2 jam). | Waktu sistem melewati `batas_waktu_bayar` | Sistem mengubah status reservasi otomatis menjadi *Cancelled*. | [Rencana] |
| 4 | WhatsApp Reminder | Jadwal pelayanan mendekati H-1. | Trigger *Cron job* aktif pada H-1. | Pesan notifikasi masuk ke nomor WA Pelanggan dengan info valid. | [Rencana] |

#### 4.1.2 Rencana Pengujian Usabilitas (System Usability Scale)
Sistem akan diujikan kepada pengguna yang terdiri dari Pelanggan dan pihak Admin Nail Glam Studio.
- **Tujuan:** Mengetahui tingkat penerimaan sistem dari segi antarmuka dan kemudahan.
- **Instrumen:** 10 butir pertanyaan standar SUS.
- **Perhitungan:** Responden mengisi skala Likert 1-5. Skor akan dikalkulasi sesuai aturan pengali SUS untuk mendapatkan persentase/skor akhir, yang akan diinterpretasikan dari tingkatan *Poor* hingga *Excellent*.

---

## BAB V KESIMPULAN DAN SARAN

### 5.1 Kesimpulan Target/Kondisi yang Diharapkan
Pembangunan sistem aplikasi reservasi berbasis web ini diharapkan mampu mengotomatisasi alokasi waktu penjadwalan di Nail Glam Studio dengan lebih presisi. Mekanisme validasi jadwal secara *real-time* ditargetkan dapat mencegah serta meminimalkan potensi terjadinya *double booking*. Selain itu, diimplementasikannya integrasi notifikasi WhatsApp serta otomasi pembatalan batas waktu diharapkan mampu mengurangi tingkat pelanggan yang *no-show*, mempercepat perputaran jadwal kosong, dan mereduksi tugas administratif manual dari pemilik.

### 5.2 Saran Pengembangan
Dalam perancangan ini, sistem hanya difokuskan pada pemrosesan reservasi dan transfer uang muka. Rencana pengembangan lanjutan (*future works*) dapat berupa:
1. Mengintegrasikan aplikasi dengan *Payment Gateway* penuh untuk verifikasi transaksi secara instan tanpa validasi Admin.
2. Mengembangkan modul pelacakan komisi dan *payroll* untuk teknisi berdasarkan layanan yang telah diselesaikan.

---

## LAMPIRAN

*(Daftar lampiran yang akan dilengkapi dalam pengerjaan skripsi selanjutnya)*
1. Tabel Kebutuhan Fungsional
2. Tabel Kebutuhan Non-Fungsional
3. Deskripsi Rancangan *Use Case* & *Scenario*
4. Deskripsi *Activity*, *Sequence*, & *Class Diagram*
5. Deskripsi *Entity Relationship Diagram* (ERD) dan Tabel *Database*
6. Rancangan UI/UX (Mockup Screens)
7. Daftar Lengkap Test Case Black-Box
8. Formulir & Kuesioner System Usability Scale (SUS)
9. Jadwal Rencana Penelitian (*Gantt Chart*)
10. Daftar Referensi / Daftar Pustaka Lengkap (Jurnal-jurnal yang relevan)
