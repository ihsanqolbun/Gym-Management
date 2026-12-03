<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DashboardPageAccessTest extends TestCase
{
    use RefreshDatabase;

    // BARU: halaman Inertia butuh file hasil build Vite. Di test kita nggak butuh
    // tampilannya, cuma status HTTP-nya, jadi Vite dimatikan.
    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutVite();
    }

    public function test_guest_is_redirected_to_login(): void
    {
        $this->get('/dashboard')->assertRedirect(route('login'));
    }

    public function test_member_cannot_open_dashboard_page(): void
    {
        $member = User::factory()->create(['role' => 'member']);

        $this->actingAs($member)->get('/dashboard')->assertForbidden();
    }

    public function test_staff_roles_can_open_dashboard_page(): void
    {
        foreach (['developer', 'owner', 'admin'] as $role) {
            $user = User::factory()->create(['role' => $role]);

            $this->actingAs($user)->get('/dashboard')->assertOk();
        }
    }
}