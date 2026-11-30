<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LoginRedirectTest extends TestCase
{
    use RefreshDatabase;

    public function test_member_is_redirected_to_landing_page_after_login(): void
    {
        $member = User::factory()->create(['role' => 'member']);

        $this->post('/login', [
            'email' => $member->email,
            'password' => 'password',
        ])->assertRedirect('/');
    }

    public function test_staff_is_redirected_to_dashboard_after_login(): void
    {
        foreach (['admin', 'developer', 'owner'] as $role) {
            $user = User::factory()->create(['role' => $role]);

            $this->post('/login', [
                'email' => $user->email,
                'password' => 'password',
            ])->assertRedirect(route('dashboard', absolute: false));

            $this->post('/logout');
        }
    }

    public function test_logged_in_member_visiting_register_goes_to_landing_page(): void
    {
        $member = User::factory()->create(['role' => 'member']);

        $this->actingAs($member)->get('/register')->assertRedirect('/');
    }

    public function test_logged_in_admin_visiting_register_goes_to_dashboard(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);

        $this->actingAs($admin)->get('/register')->assertRedirect('/dashboard');
    }
}