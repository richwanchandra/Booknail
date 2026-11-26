# 📋 RENCANA IMPLEMENTASI DETAIL BOOKNAIL
## (8 Fitur Tambahan - Fase Lanjutan)

**Proyek:** Booknail (Nail Art Reservation System)  
**Stack:** Laravel 13.x (11-style) + Breeze Blade + Spatie Permission v8 + Tailwind v3  
**Date:** 2026-07-26  
**Total Files:** ~43 (27 NEW + 16 MODIFIED)

---

## 🚨 URGEN TINGGI - FIX BUG FATAL SEBELUM SEMUA FITUR (Fase 0)

| # | Bug | Lokasi | Perbaikan |
|---|-----|--------|-----------|
| 0.1 | `scopeActive()` TIDAK ADA (FATAL di home/services) | [Category.php](file:///C:/Users/richw/Herd/Booknail/app/Models/Category.php) + [Service.php](file:///C:/Users/richw/Herd/Booknail/app/Models/Service.php) | Tambah: `public function scopeActive($q) { return $q->where('is_active', true); }` |
| 0.2 | Scope Booking Kurang 3 | [Booking.php](file:///C:/Users/richw/Herd/Booknail/app/Models/Booking.php) | Tambah `scopeCompleted()`, `scopeInProgress()`, `scopeCancelled()` |
| 0.3 | BookingDetail tanpa `formatted_duration` | [BookingDetail.php](file:///C:/Users/richw/Herd/Booknail/app/Models/BookingDetail.php) | Copy accessor dari Service.php (intdiv formula) |
| 0.4 | User tanpa relasi `paymentsVerified` | [User.php](file:///C:/Users/richw/Herd/Booknail/app/Models/User.php) | `paymentsVerified(): HasMany(Payment::class, 'verified_by')` |
| 0.5 | `.env` FILESYSTEM_DISK=local | `.env:37` | Ubah menjadi `FILESYSTEM_DISK=public` |
| 0.6 | Symlink storage tidak ada | Terminal | Jalankan `php artisan storage:link` |
| 0.7 | Livewire BELUM terinstall (composer.json) | Terminal | `composer require livewire/livewire:^3.0` |

---

## URUTAN EKSEKUSI (Dependency Chain)

```
Fase 0 Fix Bug + Install
  ↓
A. Booking Engine (Models fix → SlotAvailabilityService → Livewire Step 2-4 → Submit Transaction)
  ↓
B. File Upload Validation (FormRequest)
  ↓
C. Admin CRUD Panel (Routes Group + Controllers namespace Admin\)
  ↓
D. WA Gateway Fonnte (Interface → 2 Drivers → SendWaJob → Template Service)
  ↓
E. Task Scheduler Commands (CancelUnpaidBookings → ReminderH1 → Reminder2h)
  ↓
F. Loyalty Poin Fix (Earn method fix → Redeem validation → SetCompleted integration)
  ↓
G. Review System (Controller → Routes → Dashboard Modal → Landing Query)
  ↓
H. End-to-End Verifikasi
```

---

## A. MODUL 1 - BOOKING ENGINE (10 Files)

### A.1 Slot Availability Checker (1 NEW)
- **File:** `app/Services/SlotAvailabilityService.php`
  ```php
  check(int $artistId, string $bookingDate, string $startTime, int $durationMin): array
  // Step 1: Cek ArtistSchedule day_of_week, is_off=false, start_in_shift, end_in_shift
  // Step 2: Cek ArtistLeave whereDate(leave_date) = booking_date
  // Step 3: Overlap formula (T_start < existing_end AND T_end > existing_start)
  //         Booking status IN [pending, confirmed, in_progress]
  // Return: ['available' => bool, 'reason' => string|null]
  ```

### A.2 Livewire Step 2: Slot Picker (2 NEW)
- **File:** `app/Livewire/Booking/Step2SlotPicker.php` + `resources/views/livewire/booking/step2-slot-picker.blade.php`
  - Property: `$artistId`, `$bookingDate`, `$selectedTime`, `$totalDuration`
  - Grid slot: 09:00 - 17:00 step 60 menit. Warna: hijau=available, merah=booked/off
  - Hit `check()` via SlotAvailabilityService untuk setiap slot

### A.3 Livewire Step 3: Design Upload (2 NEW)
- **File:** `app/Livewire/Booking/Step3DesignUpload.php` + `resources/views/livewire/booking/step3-design-upload.blade.php`
  - `WithFileUploads` trait
  - Validasi: `designPhoto` → nullable, mimes:jpg,jpeg,png,pdf, max:2048
  - Upload path: `Storage::disk('public')->putFileAs('designs', ...)`
  - `designNotes` → textarea text nullable

### A.4 Livewire Step 4: DP + Summary (2 NEW)
- **File:** `app/Livewire/Booking/Step4ConfirmPayment.php` + `resources/views/livewire/booking/step4-confirm-payment.blade.php`
  - `WithFileUploads` trait
  - Property: `$loyaltyPointsRedeemed`, `$dpProofFile`
  - Validasi:
    - `loyaltyPointsRedeemed` → nullable integer, ≤ `Auth::user()->loyalty_points`
    - `dpProofFile` → nullable (walk-in) / required, mimes:jpg,jpeg,png,pdf, max:2048
  - Kalkulasi realtime:
    ```php
    $discount = (int)floor($redeemed / 100) * 10000; // 100 poin = Rp 10.000
    $finalTotal = $totalPrice - $discount;
    $dp = (int)ceil($finalTotal * 0.3); // 30% DP
    ```
  - Tombol Submit → trigger `BookingController::submitBooking()`

### A.5 Refactor Halaman Booking (1 MODIFIED, 1 NEW Route)
- **Modified:** [booking/index.blade.php](file:///C:/Users/richw/Herd/Booknail/resources/views/booking/index.blade.php) Step1 card → form POST ke `booking.storeStep1` (bukan alert)
- **Modified:** [FrontendController.php](file:///C:/Users/richw/Herd/Booknail/app/Http/Controllers/FrontendController.php) → tambah `storeStep1(Request)` → simpan session('booking_step1'): `service_ids`, `artist_id`, `booking_date`, `start_time`
- **New Route:** `POST /booking/store-step1` → `FrontendController@storeStep1` (`middleware auth`)

### A.6 Submit Booking Transaction Controller (1 NEW)
- **File:** `app/Http/Controllers/BookingController.php`
  - Method: `submitBooking(Request $request)`
  - Flow DB Transaction:
    1. `DB::beginTransaction()` + try-catch
    2. Read `session('booking_step1')` + Step 2/3/4 data
    3. Slot check FINAL (race condition guard)
    4. `$code = Booking::generateBookingCode()` (try-catch duplicate → retry x3)
    5. Calculate `$totalPrice` (sum services), `$discount`, `$finalTotal`, `$dp`
    6. **INSERT bookings** (isi snapshot `total_price`, `dp_amount`, `loyalty_discount`, `loyalty_points_used`)
    7. **INSERT booking_details** (FOREACH services → COPY `price`, `duration_minutes` DARI Service model SAAT INI!)
    8. Jika `dpProofFile`: `Storage::disk('public')->putFileAs('payments', ...)` → INSERT payments (status=pending, amount=dp, proof_file=path)
    9. Jika `$redeemed > 0`: `Auth::user()->fresh()->decrement('loyalty_points', $redeemed)` (fresh() = race condition guard)
    10. **INSERT wa_logs** (TYPE_BOOKING_CREATED, phone=customer.phone, status=queued) → `$waLog->id`
    11. `dispatch(new SendWaJob($waLog->id))`
    12. `DB::commit()` → session()->forget('booking_step1') → redirect dashboard flash('success')
    13. Jika exception: `DB::rollBack()` + Storage delete files (if any) → back withErrors

---

## B. MODUL 2 - FILE UPLOAD VALIDATION (2-3 NEW)

### B.1 Form Request Bukti Transfer (1 NEW)
- **File:** `app/Http/Requests/StorePaymentProofRequest.php`
  ```php
  return [
    'proof_file' => 'nullable|file|mimes:jpg,jpeg,png,pdf|max:2048', // 2MB
    'amount' => 'required|numeric|min:0'
  ];
  ```
  - Naming file: `payments/BN{CODE}_dp_{str_random(6)}.{ext}`

### B.2 Form Request Design Upload (1 NEW)
- **File:** `app/Http/Requests/StoreDesignRequest.php`
  ```php
  return [
    'design_photo' => 'nullable|file|mimes:jpg,jpeg,png,pdf|max:2048',
    'design_notes' => 'nullable|string|max:2000'
  ];
  ```

### B.3 (Opsional) File Naming Helper (1 NEW)
- **File:** `app/Helpers/FileUploadHelper.php`
  ```php
  static function generateFileName(string $prefix, string $bookingCode, UploadedFile $file): string
  ```

---

## C. MODUL 3 - ADMIN CRUD PANEL (~14 NEW Files, 2 MODIFIED)

### C.1 Setup Admin Routes (1 MODIFIED)
- **Modified:** [routes/web.php](file:///C:/Users/richw/Herd/Booknail/routes/web.php)
  - Dalam `middleware ['auth', 'verified']`:
  ```php
  Route::middleware(function($req, $next) {
      abort_unless(Auth::user()?->isAdmin(), 403);
      return $next($req);
  })->prefix('admin')->name('admin.')->group(function () {
      Route::resource('categories', Admin\CategoryController::class);
      Route::resource('services', Admin\ServiceController::class);
      Route::resource('artists', Admin\NailArtistController::class);
      Route::resource('schedules', Admin\ArtistScheduleController::class)->only(['index', 'store']); // bulk update per artist
      Route::resource('leaves', Admin\ArtistLeaveController::class);
      Route::get('/bookings', [Admin\BookingController::class, 'index'])->name('bookings.index');
      Route::post('/bookings/{booking}/approve', [Admin\BookingController::class, 'approvePayment'])->name('bookings.approve');
      Route::post('/bookings/{booking}/reject', [Admin\BookingController::class, 'rejectPayment'])->name('bookings.reject');
      Route::post('/bookings/{booking}/start', [Admin\BookingController::class, 'setInProgress'])->name('bookings.start');
      Route::post('/bookings/{booking}/complete', [Admin\BookingController::class, 'setCompleted'])->name('bookings.complete');
      Route::post('/bookings/{booking}/cancel', [Admin\BookingController::class, 'cancelBooking'])->name('bookings.cancel');
  });
  ```

### C.2 CRUD Controllers (6 NEW)
Semua namespace `App\Http\Controllers\Admin\`:

| Controller | Operasi | Catatan Khusus |
|------------|---------|----------------|
| `CategoryController` | Index/Create/Store/Edit/Update/Destroy | Toggle `is_active`, slug auto via model boot |
| `ServiceController` | CRUD | Upload `image` service ke `Storage::disk('public')/services/`, filter by category, toggle is_active |
| `NailArtistController` | CRUD | **Link ke User:** Create new User (role=artist/staff) atau pilih existing. Upload foto profil artis. `specialty`, `bio`, toggle `is_active`. |
| `ArtistScheduleController` | Index per artist, Bulk Store | Tampilkan 7 baris (day 0=Minggu s/d 6=Sabtu). Per baris: `start_time`, `end_time`, `is_off`. Bulk save upsert. |
| `ArtistLeaveController` | CRUD | `artist_id`, `leave_date` (unique per artist+date), `reason` string |
| `BookingController` | Index + 5 actions (lihat C.3) | Filter by status, tanggal, artist |

### C.3 Booking Management Actions (Detail)
Semua pakai DB Transaction + dispatch WA Job:

**Action 1 — approvePayment(Booking $booking):**
1. Validasi booking punya payment, payment.status = pending
2. `$booking->payment->update([verified_at=>now, verified_by=>Auth::id(), status=>Payment::STATUS_VERIFIED])`
3. `$booking->update([status => STATUS_CONFIRMED, confirmed_at => now])`
4. INSERT WaLog `TYPE_DP_CONFIRMED` → dispatch `SendWaJob`

**Action 2 — rejectPayment(Booking $booking, Request $req):**
1. `$booking->payment->update([status => STATUS_REJECTED, rejection_reason => $req->reason])`
2. `$booking->update([status => STATUS_CANCELLED, cancellation_reason => 'DP ditolak: '.$req->reason])`
3. INSERT WaLog `TYPE_BOOKING_CANCELLED` → dispatch job

**Action 3 — setInProgress(Booking $booking):**
1. `$booking->update([status => STATUS_IN_PROGRESS])`

**Action 4 — setCompleted(Booking $booking):**
1. DB Transaction:
2. `$booking->update([status => STATUS_COMPLETED, completed_at => now])`
3. **EARN LOYALTY POINTS:**
   ```php
   $earnedPoints = (int)floor($booking->total_price / 10000);
   $booking->customer->addLoyaltyPoints($earnedPoints); // Customer, BUKAN Auth::user()!
   ```
4. INSERT WaLog `TYPE_BOOKING_COMPLETED` → dispatch job (ajak isi review)

**Action 5 — cancelBooking(Booking $booking, Request $req):**
1. `$booking->update([status => STATUS_CANCELLED, cancellation_reason => $req->reason])`
2. Jika `$booking->loyalty_points_used > 0`: kembalikan poin → `$booking->customer->increment('loyalty_points', $booking->loyalty_points_used)` (fair policy)
3. INSERT WaLog `TYPE_BOOKING_CANCELLED` → dispatch job

---

## D. MODUL 4 - WA GATEWAY + QUEUE JOBS (5 NEW)

### D.1 Config Services + .env (1 MODIFIED + .env APPEND)
- **Modified:** `config/services.php` tambah:
  ```php
  'fonnte' => [
      'key' => env('FONNTE_API_KEY'),
      'url' => env('FONNTE_URL', 'https://api.fonnte.com/send'),
  ],
  ```
- **Append .env:**
  ```
  FONNTE_API_KEY=
  ```

### D.2 WaGateway Layer (3 NEW Files)
```
app/Services/WaGateway/
├── WaGatewayInterface.php    → interface send($phone, $msg): array{success, providerId?, error?}
├── FonnteDriver.php          → implement: POST Authorization: TOKEN ke config('services.fonnte.url')
│                              → body: target, message, countryCode: 'ID'
└── MockDriver.php            → implement: Log::channel('single')->info('[WA_MOCK] phone=X msg=Y')
                               → return success=true providerId='mock_'.Str::random(8)
```

### D.3 Service Container Binding
- **Modified:** `app/Providers/AppServiceProvider.php` dalam `register()`:
  ```php
  $this->app->bind(WaGatewayInterface::class, function () {
      return app()->environment('production') && config('services.fonnte.key')
          ? new FonnteDriver()
          : new MockDriver();
  });
  ```

### D.4 SendWaJob Queueable (1 NEW)
- **File:** `app/Jobs/SendWaJob.php`
  ```php
  implements ShouldQueue; use Dispatchable, InteractsWithQueue, Queueable;
  public function __construct(public int $waLogId) {}
  public function handle() {
      $log = WaLog::findOrFail($this->waLogId);
      $result = app(WaGatewayInterface::class)->send($log->phone_number, $log->message_body);
      $log->update($result['success']
          ? ['status' => WaLog::STATUS_SENT, 'provider_message_id' => $result['providerId'], 'sent_at' => now()]
          : ['status' => WaLog::STATUS_FAILED, 'error_message' => $result['error']]);
  }
  ```

### D.5 Template WA Service (1 NEW)
- **File:** `app/Services/WaTemplateService.php`
  ```php
  static function buildMessage(string $type, array $data): string
  // Supported types: booking_created, dp_confirmed, reminder_h1, reminder_2h, booking_cancelled, booking_completed
  // Placeholder: {customer_name} {booking_code} {artist_name} {date} {time} {total} {dp} {payment_instructions}
  ```

---

## E. MODUL 5 - TASK SCHEDULER (3 NEW + console MODIFIED)

### E.1 Artisan Command Cancel Unpaid (1 NEW)
- **File:** `app/Console/Commands/CancelUnpaidBookings.php`
  ```php
  signature: booking:cancel-unpaid
  handle():
    $deadline = now()->subMinutes(60);
    Booking::pending()
      ->where('created_at', '<=', $deadline)
      ->where(function($q) {
          $q->whereDoesntHave('payment')
            ->orWhereHas('payment', fn($p) => $p->where('status', Payment::STATUS_PENDING));
      })
      ->chunk(100, function($bookings) {
          foreach ($bookings as $b) {
              DB::transaction(function() use ($b) {
                  $b->update([status => STATUS_CANCELLED, cancellation_reason => 'Auto cancel: DP tidak dibayar dalam 60 menit']);
                  if ($b->loyalty_points_used > 0) $b->customer->increment('loyalty_points', $b->loyalty_points_used);
                  INSERT WaLog TYPE_BOOKING_CANCELLED → dispatch SendWaJob
              });
          }
      });
  ```

### E.2 Reminder Jobs (2 NEW)
- `app/Jobs/SendReminderH1Job.php`:
  ```
  Query: Booking whereDate(booking_date, today()->addDay()) whereIn status [pending,confirmed]
  → foreach → INSERT WaLog TYPE_REMINDER_H1 → dispatch SendWaJob
  ```
- `app/Jobs/SendReminder2hJob.php`:
  ```
  Query: Booking whereDate(booking_date, today()) status=confirmed
  AND TIME(start_time) BETWEEN now() AND now()->addHours(2)
  → foreach → INSERT WaLog TYPE_REMINDER_2H → dispatch SendWaJob
  ```

### E.3 Daftarkan ke Scheduler (1 MODIFIED)
- **Modified:** `routes/console.php` append:
  ```php
  use Illuminate\Support\Facades\Schedule;
  
  Schedule::command('booking:cancel-unpaid')->everyFiveMinutes();
  Schedule::job(new SendReminderH1Job)->dailyAt('09:00');
  Schedule::job(new SendReminder2hJob)->everyThirtyMinutes();
  ```

---

## F. MODUL 6 - LOYALTY POIN (2 MODIFIED + Integration 3 Locations)

### F.1 Fix User Model Method (1 MODIFIED)
- **Modified:** [User.php](file:///C:/Users/richw/Herd/Booknail/app/Models/User.php) `addLoyaltyPoints()`:
  - Sebelum (buggy): mungkin accept `$totalPrice` + internal floor
  - **Sesudah (correct per PRD):**
    ```php
    public function addLoyaltyPoints(int $points): void
    {
        if ($points > 0) {
            $this->increment('loyalty_points', $points);
        }
    }
    ```
  - Kalkulasi `floor(total/10000)` DILAKUKAN di CALLER (Admin BookingController@setCompleted), BUKAN di dalam method.

### F.2 Integration Point Locations:
| Lokasi | Aksi | Formula |
|--------|------|---------|
| **Step 4 Livewire** | Validasi redeem | `$redeemable = min(Auth::user()->loyalty_points, floor down kelipatan 100)` |
| **BookingController submit (B.4)** | DB-level guard + decrement | `Auth::user()->fresh()->decrement('loyalty_points', $redeemed)` |
| **Admin setCompleted (C.3)** | Earn poin | `floor($booking->total_price / 10000)` → `$booking->customer->addLoyaltyPoints(...)` |
| **Cancel Booking (C.3 + E.1)** | Refund poin | `$booking->customer->increment('loyalty_points', $booking->loyalty_points_used)` (only if >0) |

---

## G. MODUL 7 - REVIEW SYSTEM (1 NEW Controller + 3 MODIFIED Views/Routes)

### G.1 Review Controller (1 NEW)
- **File:** `app/Http/Controllers/ReviewController.php` method `store(Request $req, Booking $booking)`:
  1. **AUTHORIZATION 3 lapis:**
     - `abort_unless(Auth::id() === $booking->customer_id, 403)` → hanya booking owner
     - `abort_unless($booking->status === Booking::STATUS_COMPLETED, 400)` → harus completed
     - `abort_if($booking->review()->exists(), 409, 'Booking ini sudah direview')` → unique per booking
  2. Validasi:
     ```php
     $validated = $req->validate([
       'rating'  => 'required|integer|between:1,5',
       'comment' => 'nullable|string|max:1000',
       'photo'   => 'nullable|file|mimes:jpg,jpeg,png|max:2048',
     ]);
     ```
  3. Jika photo: upload ke `Storage::disk('public')/reviews/`
  4. INSERT: `Review::create([booking_id, customer_id, artist_id=>$booking->artist_id, rating, comment, photo])`
  5. Redirect back with flash success.

### G.2 Routes (1 MODIFIED - web.php auth group)
```php
Route::post('/bookings/{booking}/review', [ReviewController::class, 'store'])->name('reviews.store');
```

### G.3 Customer Dashboard "Beri Review" Button (1 MODIFIED)
- **Modified:** [dashboard.blade.php](file:///C:/Users/richw/Herd/Booknail/resources/views/dashboard.blade.php) line ~417:
  - Tombol "Beri Review" tadinya alert → diganti dengan trigger modal inline
  - Tambah modal HTML di bawah page:
    ```
    <x-modal id="reviewModal">
      <form method="POST" enctype="multipart/form-data" action="{{ route('reviews.store', ':bookingId') }}">
        @csrf
        Rating bintang 1-5 (radio) · textarea comment · file photo · Submit
      </form>
    </x-modal>
    ```
  - JS inline: set action URL + booking code di modal berdasarkan `data-*` dari tombol yang diklik

### G.4 Landing Page Testimonials Improve (1 MODIFIED)
- **Modified:** [FrontendController home()](file:///C:/Users/richw/Herd/Booknail/app/Http/Controllers/FrontendController.php#L28):
  - Perbaiki query: `Review::with(['customer', 'artist.user'])->latest()->limit(6)->get()` (tampilkan artis yang direview)
- **Modified:** [welcome.blade.php](file:///C:/Users/richw/Herd/Booknail/resources/views/welcome.blade.php) Testimonials section:
  - Loop foreach $reviews → display `$review->star_display` (★★★★☆), nama customer, artist_name (jika ada), comment text, jika photo tampilkan thumbnail

---

## H. VERIFIKASI (E2E Test Manual)

### Test Credentials:
| Role | Email | Password | Saldo Poin |
|------|-------|----------|-----------:|
| Admin | `admin@booknail.id` | `password123` | - |
| Customer | `customer@booknail.id` | `password123` | 250 pts (seeder) |

### Test Flow Checklist:
- [ ] **HOMEPAGE:** Buka `/` → Tidak ada error `scopeActive` (Fase 0 fix sukses)
- [ ] **BOOKING Step 1:** Pilih 2 service + artist + tanggal besok → submit → session tersimpan
- [ ] **BOOKING Step 2:** Grid slot tampil sesuai artist schedule. Slot off/libur/booked = merah. Select slot hijau
- [ ] **BOOKING Step 3:** Upload design 1MB → tersimpan di designs/ folder
- [ ] **BOOKING Step 4:** Redeem 200 poin → discount Rp20.000 terhitung, DP 30%=correct. Upload bukti transfer jpg <2MB. Submit booking.
- [ ] **HASIL SUBMIT:** booking_code ter-generate, booking_details snapshot OK, payment pending, WaLog created, jobs table ada SendWaJob entry
- [ ] **QUEUE:** Jalankan `php artisan queue:listen` → Job terproses. WaLog.status = sent. WA Mock log di storage/logs/laravel.log
- [ ] **ADMIN APPROVE:** Login admin → `/admin/bookings` → Approve → payment verified, booking confirmed, WaLog DP_CONFIRMED
- [ ] **ADMIN COMPLETE:** Set In Progress → Set Completed. Customer loyalty_points += floor(total/10000). WaLog COMPLETED
- [ ] **CUSTOMER REVIEW:** Login customer → Dashboard → Booking completed → Beri Review modal (rating 5, comment, foto). Submit. Coba submit lagi → error 409 already review
- [ ] **SCHEDULER CANCEL:** Tinker ubah booking pending `created_at` jadi 61 menit lalu → `php artisan booking:cancel-unpaid` → status=cancelled, poin refund (jika redeem)
- [ ] **SCHEDULER REMINDER:** Tinker booking confirmed besok → dispatch `SendReminderH1Job` → WaLog H1 terbuat
- [ ] **CRUD SCHEDULE:** Admin edit schedule Minggu artist 1 → is_off=true → Cek Step 2 tanggal Minggu artist itu: slot merah semua
- [ ] **CRUD LEAVE:** Admin tambah leave_date besok → Step2 slot tanggal itu: merah semua dengan reason leave

---

### 📝 NOTES TEKNIS:
1. **Laravel 11:** Semua schedule di `routes/console.php`, middleware di `bootstrap/app.php`. TIDAK ADA `app/Console/Kernel.php`
2. **Queue Driver:** Default = `database` (config/queue.php). Jangan lupa jalankan worker: `php artisan queue:listen`
3. **Storage Upload:** Semua upload di `storage/app/public/` → symlink `public/storage/` sudah dibuat via `php artisan storage:link`
4. **Wa Driver:** Development pakai MockDriver (log). Production isi `FONNTE_API_KEY` di .env
5. **Design Pattern:** Booking submission & admin actions SEMUA pakai `DB::transaction()` + try-catch rollback untuk data integrity
6. **Race Condition Guard:** Poin redeem pakai `Auth::user()->fresh()->decrement()` (baca ulang DB sebelum update). Booking code pakai unique index + retry on duplicate
7. **Snapshot Pattern:** `booking_details.price` dan `duration_minutes` dicopy SAAT BOOKING (bukan diambil dari Service实时) → jika harga service berubah besok, riwayat booking tetap akurat
