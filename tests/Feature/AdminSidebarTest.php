<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;
use Tests\TestCase;

class AdminSidebarTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_layout_exposes_accessible_mobile_navigation_and_all_sidebar_links(): void
    {
        $this->app->make(PermissionRegistrar::class)->forgetCachedPermissions();
        $adminRole = Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
        Role::firstOrCreate(['name' => 'customer', 'guard_name' => 'web']);

        $admin = User::factory()->create();
        $admin->assignRole($adminRole);

        $response = $this->actingAs($admin)->get(route('admin.services.index'));

        $response->assertOk();
        $response->assertSee('id="sidebar-toggle"', false);
        $response->assertSee('aria-label="Buka menu admin"', false);
        $response->assertSee('aria-controls="sidebar"', false);
        $response->assertSee('aria-expanded="false"', false);
        $response->assertSee('<aside id="sidebar"', false);
        $response->assertSee('aria-label="Navigasi admin"', false);
        $response->assertSee('id="sidebar-backdrop"', false);
        $response->assertSee('bg-[#F4D7D4]/50', false);
        $response->assertSee('max-w-[calc(100vw-1rem)]', false);
        $response->assertSee('min-h-0 flex-1 p-4 space-y-1.5 overflow-y-auto', false);
        $response->assertSee('w-full min-w-0 px-3 sm:px-10', false);
        $response->assertSee('truncate font-serif text-lg sm:text-2xl', false);
        $response->assertSee('hidden sm:block text-xs', false);
        $response->assertSee('w-full min-w-0 flex-1 p-4 sm:p-10', false);

        foreach ([
            'Dashboard',
            'Input Walk-In',
            'Reservasi',
            'Jadwal Mingguan',
            'Laporan &amp; Ekspor',
            'Galeri Portofolio',
            'Layanan',
            'Kategori',
            'Teknisi / Artist',
            'Jadwal',
            'Izin Artist',
            'Keluar',
        ] as $label) {
            $response->assertSee($label, false);
        }

        $bookingResponse = $this->actingAs($admin)->get(route('admin.bookings.index'));

        $bookingResponse->assertOk();
        $bookingResponse->assertSee('w-full min-w-0 max-w-full', false);
        $bookingResponse->assertSee('grid min-w-0 grid-cols-2 md:grid-cols-4', false);
        $bookingResponse->assertSee('flex w-full min-w-0 flex-col sm:w-auto sm:flex-row', false);
        $bookingResponse->assertSee('min-w-0 max-w-full flex-nowrap items-center', false);
        $bookingResponse->assertSee('min-w-0 max-w-full items-center gap-2 overflow-x-auto w-full md:w-auto', false);
        $bookingResponse->assertSee('shrink-0 whitespace-nowrap px-4 py-2.5', false);
    }
}
