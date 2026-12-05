<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RegistrationTest extends TestCase
{
    use RefreshDatabase;

    public function test_registration_screen_can_be_rendered(): void
    {
        $this->get('/register')->assertStatus(200);
    }

    public function test_new_users_can_register(): void
    {
        $response = $this->post('/register', [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'date_of_birth' => '2000-01-15',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        $this->assertAuthenticated();
        $response->assertRedirect('/');

        $user = User::where('email', 'test@example.com')->first();
        $this->assertSame('member', $user->role);
        $this->assertSame('2000-01-15', $user->date_of_birth->toDateString());
    }

    public function test_registration_rejects_date_of_birth_under_7_years(): void
    {
        $response = $this->post('/register', [
            'name' => 'Kid User',
            'email' => 'kid@example.com',
            'date_of_birth' => now()->subYears(5)->toDateString(),
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        $response->assertSessionHasErrors('date_of_birth');
        $this->assertGuest();
        $this->assertDatabaseMissing('users', ['email' => 'kid@example.com']);
    }

    public function test_registration_requires_date_of_birth(): void
    {
        $response = $this->post('/register', [
            'name' => 'No Dob',
            'email' => 'nodob@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        $response->assertSessionHasErrors('date_of_birth');
        $this->assertGuest();
    }
}