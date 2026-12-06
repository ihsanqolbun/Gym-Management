<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProfileDateOfBirthTest extends TestCase
{
    use RefreshDatabase;

    private function payload(array $override = []): array
    {
        return array_merge([
            'name' => 'Demo Member',
            'email' => 'member@example.com',
        ], $override);
    }

    public function test_member_can_save_date_of_birth(): void
    {
        $user = User::factory()->create(['role' => 'member', 'date_of_birth' => null]);

        $this->actingAs($user)
            ->patch('/profile', $this->payload(['date_of_birth' => '2000-01-15']))
            ->assertSessionHasNoErrors()
            ->assertRedirect('/profile');

        $this->assertSame('2000-01-15', $user->fresh()->date_of_birth->toDateString());
    }

    public function test_date_of_birth_under_7_years_is_rejected(): void
    {
        $user = User::factory()->create(['role' => 'member', 'date_of_birth' => null]);

        $this->actingAs($user)
            ->patch('/profile', $this->payload(['date_of_birth' => now()->subYears(5)->toDateString()]))
            ->assertSessionHasErrors('date_of_birth');

        $this->assertNull($user->fresh()->date_of_birth);
    }

    public function test_date_of_birth_is_required(): void
    {
        $user = User::factory()->create(['role' => 'member']);

        $this->actingAs($user)
            ->patch('/profile', $this->payload())
            ->assertSessionHasErrors('date_of_birth');
    }
}