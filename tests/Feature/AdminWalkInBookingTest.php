<?php

namespace Tests\Feature;

use App\Models\ArtistSchedule;
use App\Models\Booking;
use App\Models\Category;
use App\Models\NailArtist;
use App\Models\Payment;
use App\Models\Service;
use App\Models\User;
use App\Services\SlotAvailabilityService;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class AdminWalkInBookingTest extends TestCase
{
    use RefreshDatabase;

    protected User $admin;

    protected NailArtist $artist;

    protected Service $service;

    protected function setUp(): void
    {
        parent::setUp();

        $adminRole = Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
        Role::firstOrCreate(['name' => 'customer', 'guard_name' => 'web']);

        $this->admin = User::factory()->create([
            'name' => 'Admin Test',
            'email' => 'admin@booknail.test',
        ]);
        $this->admin->assignRole($adminRole);

        $artistUser = User::factory()->create([
            'name' => 'Terapis Siti',
            'email' => 'siti@booknail.test',
        ]);
        $this->artist = NailArtist::create([
            'user_id' => $artistUser->id,
            'bio' => 'Senior Nail Artist',
            'is_active' => true,
        ]);

        // Create schedule for every day 09:00 - 19:00
        for ($i = 0; $i <= 6; $i++) {
            ArtistSchedule::create([
                'artist_id' => $this->artist->id,
                'day_of_week' => $i,
                'start_time' => '09:00:00',
                'end_time' => '19:00:00',
                'is_off' => false,
            ]);
        }

        $category = Category::create([
            'name' => 'Nail Art',
            'slug' => 'nail-art',
            'is_active' => true,
        ]);

        $this->service = Service::create([
            'category_id' => $category->id,
            'name' => 'Gel Nail Art Premium',
            'price' => 150000,
            'duration_minutes' => 60,
            'is_active' => true,
        ]);
    }

    public function test_guest_and_customer_cannot_access_walk_in_page(): void
    {
        $this->get(route('admin.walk-in.create'))
            ->assertRedirect('/login');

        $customer = User::factory()->create();
        $customer->assignRole('customer');

        $this->actingAs($customer)
            ->get(route('admin.walk-in.create'))
            ->assertForbidden();
    }

    public function test_admin_can_view_walk_in_page(): void
    {
        $response = $this->actingAs($this->admin)
            ->get(route('admin.walk-in.create'));

        $response->assertOk()
            ->assertSee('Input Pesanan Walk-In')
            ->assertDontSee('Citra Garden 6')
            ->assertSee('Metland Puri')
            ->assertSee('Gel Nail Art Premium')
            ->assertSee('Terapis Siti')
            ->assertSee("const preserveInactive = slot.status === 'available' && old?.status === 'inactive';", false);
    }

    public function test_walk_in_slot_picker_uses_compact_customer_style_tiles_without_per_slot_admin_controls(): void
    {
        $response = $this->actingAs($this->admin)
            ->get(route('admin.walk-in.create'));

        $response->assertOk()
            ->assertSee('grid-cols-3 sm:grid-cols-4', false)
            ->assertSee(':disabled="slot.status !== \'available\'"', false)
            ->assertSee('x-text="slot.value"', false)
            ->assertSee("x-text=\"'– ' + slot.end_time\"", false)
            ->assertSee("slot.status === 'booked' ? 'text-[#79747E] line-through'", false)
            ->assertSee('x-show="slot.status === \'booked\'"', false)
            ->assertSee('x-show="slot.status === \'inactive\'"', false)
            ->assertSee("slot.status === 'booked'", false)
            ->assertSee("slot.status === 'inactive'", false)
            ->assertSee('Edit Profil Terapis')
            ->assertSee('Tambah Slot Jam baru')
            ->assertDontSee('Aksi Admin')
            ->assertDontSee('x-text="slot.formatted_price"', false)
            ->assertDontSee('Klik untuk ubah harga slot langsung')
            ->assertDontSee('Nonaktifkan Slot Jam Ini')
            ->assertDontSee('Edit Jam Slot')
            ->assertDontSee('Hapus Slot Jam');
    }

    public function test_admin_can_check_slot_availability_via_ajax(): void
    {
        $date = Carbon::today()->format('Y-m-d');

        $response = $this->actingAs($this->admin)
            ->postJson(route('admin.walk-in.checkSlot'), [
                'artist_id' => $this->artist->id,
                'booking_date' => $date,
                'start_time' => '14:00',
                'duration_minutes' => 60,
            ]);

        $response->assertOk()
            ->assertJson([
                'available' => true,
                'start_time' => '14:00',
                'end_time' => '15:00',
            ]);
    }

    public function test_admin_can_store_walk_in_order_with_manual_guest_and_lock_slot(): void
    {
        $date = Carbon::today()->format('Y-m-d');

        $response = $this->actingAs($this->admin)
            ->post(route('admin.walk-in.store'), [
                'branch' => 'Citra Garden 6',
                'customer_type' => 'guest',
                'customer_name' => 'Ibu Diana',
                'customer_phone' => '081234567890',
                'service_ids' => [$this->service->id],
                'artist_id' => $this->artist->id,
                'booking_date' => $date,
                'start_time' => '14:00',
                'status' => 'in_progress',
                'payment_method' => 'moka_pos',
                'cashier_notes' => 'STRUK-MOKA-001',
                'design_notes' => 'Warna soft pink nude',
            ]);

        $response->assertRedirect(route('admin.bookings.index'))
            ->assertSessionHas('success');

        $booking = Booking::where('customer_name', 'Ibu Diana')->first();
        $this->assertNotNull($booking);
        $this->assertNull($booking->customer_id);
        $this->assertEquals('Citra Garden 6', $booking->branch);
        $this->assertEquals(Booking::SOURCE_WALK_IN, $booking->booking_source);
        $this->assertTrue($booking->is_walk_in);
        $this->assertTrue($booking->is_walk_in_order);
        $this->assertEquals('in_progress', $booking->status);
        $this->assertEquals('STRUK-MOKA-001', $booking->cashier_notes);
        $this->assertEquals(150000, $booking->total_price);
        $this->assertEquals('14:00:00', $booking->start_time);
        $this->assertEquals('15:00:00', $booking->end_time);

        // Verify payment is automatically created & verified
        $payment = Payment::where('booking_id', $booking->id)->first();
        $this->assertNotNull($payment);
        $this->assertEquals(Payment::STATUS_VERIFIED, $payment->status);
        $this->assertEquals(Payment::TYPE_FULL, $payment->payment_type);
        $this->assertEquals(150000, $payment->amount);

        // Verify anti double-booking logic blocks overlapping slot (14:30 - 15:30)
        $slotService = app(SlotAvailabilityService::class);
        $conflictCheck = $slotService->check(
            $this->artist->id,
            $date,
            '14:30:00',
            60
        );

        $this->assertFalse($conflictCheck['available']);
        $this->assertStringContainsString('bentrok dengan booking lain', strtolower($conflictCheck['reason']));
    }

    public function test_walk_in_slots_finish_by_nineteen_not_start_at_nineteen(): void
    {
        $date = Carbon::today()->format('Y-m-d');
        $slotService = app(SlotAvailabilityService::class);

        $this->assertTrue($slotService->check(
            $this->artist->id,
            $date,
            '18:00:00',
            60
        )['available']);

        $this->assertFalse($slotService->check(
            $this->artist->id,
            $date,
            '18:30:00',
            60
        )['available']);

        $this->assertFalse($slotService->check(
            $this->artist->id,
            $date,
            '19:00:00',
            60
        )['available']);

        $slots = collect($slotService->getAvailableSlots(
            $this->artist->id,
            $date,
            60,
            30
        ));

        $this->assertContains('18:00', $slots->where('available', true)->pluck('time')->all());
        $this->assertNotContains('18:30', $slots->where('available', true)->pluck('time')->all());
        $this->assertNotContains('19:00', $slots->where('available', true)->pluck('time')->all());
    }

    public function test_walk_in_rejects_store_when_selected_duration_finishes_after_nineteen(): void
    {
        $date = Carbon::today()->format('Y-m-d');
        $secondService = Service::create([
            'category_id' => $this->service->category_id,
            'name' => 'Laminate 60 Menit',
            'price' => 100000,
            'duration_minutes' => 60,
            'is_active' => true,
        ]);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.walk-in.store'), [
                'branch' => 'Metland Puri',
                'customer_type' => 'guest',
                'customer_name' => 'Ibu Laras',
                'customer_phone' => '081234567890',
                'service_ids' => [$this->service->id, $secondService->id],
                'artist_id' => $this->artist->id,
                'booking_date' => $date,
                'start_time' => '18:30',
                'status' => 'confirmed',
                'payment_method' => 'cash',
            ]);

        $response->assertSessionHasErrors('slot_conflict');
    }

    public function test_recalculate_slots_uses_authoritative_schedule_overlap_and_duration(): void
    {
        $date = Carbon::today()->format('Y-m-d');

        Booking::create([
            'booking_code' => 'BNOVERLAP120',
            'customer_name' => 'Pelanggan Bentrok',
            'artist_id' => $this->artist->id,
            'booking_date' => $date,
            'start_time' => '14:00:00',
            'end_time' => '15:00:00',
            'total_price' => 150000,
            'dp_amount' => 150000,
            'status' => 'confirmed',
            'booking_source' => Booking::SOURCE_ONLINE,
            'is_walk_in' => false,
        ]);

        $offUser = User::factory()->create([
            'name' => 'Terapis Libur',
            'email' => 'libur@booknail.test',
        ]);
        $offArtist = NailArtist::create([
            'user_id' => $offUser->id,
            'bio' => 'Off Schedule Test',
            'is_active' => true,
        ]);
        ArtistSchedule::create([
            'artist_id' => $offArtist->id,
            'day_of_week' => Carbon::parse($date)->dayOfWeek,
            'start_time' => '11:00:00',
            'end_time' => '19:00:00',
            'is_off' => true,
        ]);

        $response = $this->actingAs($this->admin)
            ->postJson(route('admin.walk-in.recalculateSlots'), [
                'booking_date' => $date,
                'duration_minutes' => 120,
                'artist_ids' => [$this->artist->id, $offArtist->id],
            ]);

        $response->assertOk()
            ->assertJson([
                'status' => 'success',
            ]);

        $artistSlots = collect($response->json("slots.{$this->artist->id}"));
        $this->assertNotEmpty($artistSlots);
        $this->assertContains('13:00', $artistSlots->where('status', 'booked')->pluck('value')->all());
        $this->assertContains('14:00', $artistSlots->where('status', 'booked')->pluck('value')->all());
        $this->assertNotContains('18:30', $artistSlots->pluck('value')->all());
        $this->assertSame('13:00 – 15:00', $artistSlots->firstWhere('value', '13:00')['display']);
        $this->assertSame([], $response->json("slots.{$offArtist->id}"));
    }

    public function test_initial_slots_ignore_completed_and_pending_payment_booking_statuses(): void
    {
        $date = Carbon::today()->format('Y-m-d');

        foreach (['completed', 'pending_payment'] as $index => $status) {
            Booking::create([
                'booking_code' => 'BNINACTIVE' . $index,
                'customer_name' => 'Riwayat ' . $status,
                'artist_id' => $this->artist->id,
                'booking_date' => $date,
                'start_time' => '14:00:00',
                'end_time' => '15:00:00',
                'total_price' => 150000,
                'dp_amount' => 150000,
                'status' => $status,
                'booking_source' => Booking::SOURCE_ONLINE,
                'is_walk_in' => false,
            ]);
        }

        $response = $this->actingAs($this->admin)
            ->get(route('admin.walk-in.create', ['date' => $date]));

        $response->assertOk();
        $artistSlots = $response->viewData('artistSlots');
        $slot14 = collect($artistSlots[$this->artist->id])->firstWhere('value', '14:00');

        $this->assertNotNull($slot14);
        $this->assertSame('available', $slot14['status']);
        $this->assertNull($slot14['reason']);

        $ajax = $this->actingAs($this->admin)
            ->postJson(route('admin.walk-in.recalculateSlots'), [
                'booking_date' => $date,
                'duration_minutes' => 60,
                'artist_ids' => [$this->artist->id],
            ])
            ->assertOk();

        $ajaxSlot = collect($ajax->json("slots.{$this->artist->id}"))
            ->firstWhere('value', '14:00');
        $this->assertSame('available', $ajaxSlot['status']);
    }

    public function test_admin_can_filter_walk_in_and_online_bookings_on_index(): void
    {
        $date = Carbon::today()->format('Y-m-d');

        // Create 1 online booking
        Booking::create([
            'booking_code' => 'BNONLINE001',
            'customer_id' => $this->admin->id,
            'artist_id' => $this->artist->id,
            'booking_date' => $date,
            'start_time' => '10:00:00',
            'end_time' => '11:00:00',
            'total_price' => 100000,
            'dp_amount' => 30000,
            'status' => 'confirmed',
            'booking_source' => Booking::SOURCE_ONLINE,
            'is_walk_in' => false,
        ]);

        // Create 1 walk-in booking
        Booking::create([
            'booking_code' => 'BNWALKIN002',
            'customer_name' => 'Tamu Walkin Rina',
            'branch' => 'Metland Puri',
            'artist_id' => $this->artist->id,
            'booking_date' => $date,
            'start_time' => '16:00:00',
            'end_time' => '17:00:00',
            'total_price' => 200000,
            'dp_amount' => 200000,
            'status' => 'in_progress',
            'booking_source' => Booking::SOURCE_WALK_IN,
            'is_walk_in' => true,
        ]);

        // Filter: walk_in
        $resWalkIn = $this->actingAs($this->admin)
            ->get(route('admin.bookings.index', ['source' => 'walk_in']));

        $resWalkIn->assertOk()
            ->assertSee('BNWALKIN002')
            ->assertSee('Tamu Walkin Rina')
            ->assertSee('Walk-In')
            ->assertDontSee('BNONLINE001');

        // Filter: online
        $resOnline = $this->actingAs($this->admin)
            ->get(route('admin.bookings.index', ['source' => 'online']));

        $resOnline->assertOk()
            ->assertSee('BNONLINE001')
            ->assertDontSee('BNWALKIN002');
    }
}
