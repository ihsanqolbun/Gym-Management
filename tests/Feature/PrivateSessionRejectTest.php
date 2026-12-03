<?php

namespace Tests\Feature;

use App\Models\PrivateSession;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon; // BARU
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class PrivateSessionRejectTest extends TestCase
{
    use RefreshDatabase;

    // BARU: bekukan "sekarang" ke sebelum sesi (2026-12-01 08:00 WIB),
    // supaya test nggak bergantung pada tanggal asli saat dijalankan
    protected function setUp(): void
    {
        parent::setUp();
        $this->travelTo(Carbon::parse('2026-11-30 10:00', 'Asia/Jakarta'));
    }

    private function makeRequestedSession(): PrivateSession
    {
        return PrivateSession::factory()->create([
            'user_id' => User::factory()->create(['role' => 'member'])->id,
            'session_date' => '2026-12-01',
            'start_time' => '08:00',
            'status' => 'requested',
            'coach_id' => null,
            'admin_note' => null,
        ]);
    }

    public function test_admin_can_reject_session_with_note(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $session = $this->makeRequestedSession();

        Sanctum::actingAs($admin);

        $this->patchJson("/api/private-sessions/{$session->id}", [
            'status' => 'rejected',
            'admin_note' => 'Jadwal coach penuh.',
        ])->assertOk();

        $this->assertDatabaseHas('private_sessions', [
            'id' => $session->id,
            'status' => 'rejected',
            'admin_note' => 'Jadwal coach penuh.',
        ]);
    }

    public function test_status_other_than_approved_or_rejected_is_invalid(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $session = $this->makeRequestedSession();

        Sanctum::actingAs($admin);

        $this->patchJson("/api/private-sessions/{$session->id}", [
            'status' => 'cancelled',
        ])->assertStatus(422)
          ->assertJsonValidationErrors(['status']);

        $this->assertDatabaseHas('private_sessions', [
            'id' => $session->id,
            'status' => 'requested',
        ]);
    }

    public function test_member_cannot_reject_session(): void
    {
        $session = $this->makeRequestedSession();

        Sanctum::actingAs($session->user);

        $this->patchJson("/api/private-sessions/{$session->id}", [
            'status' => 'rejected',
        ])->assertForbidden();

        $this->assertDatabaseHas('private_sessions', [
            'id' => $session->id,
            'status' => 'requested',
        ]);
    }

    public function test_cancelled_session_cannot_be_approved(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $session = $this->makeRequestedSession();
        $session->update(['status' => 'cancelled']);

        Sanctum::actingAs($admin);

        $this->patchJson("/api/private-sessions/{$session->id}", [
            'status' => 'approved',
        ])->assertStatus(422);

        $this->assertDatabaseHas('private_sessions', [
            'id' => $session->id,
            'status' => 'cancelled',
        ]);
    }

    public function test_approved_session_cannot_be_rejected(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $session = $this->makeRequestedSession();
        $session->update(['status' => 'approved']);

        Sanctum::actingAs($admin);

        $this->patchJson("/api/private-sessions/{$session->id}", [
            'status' => 'rejected',
        ])->assertStatus(422);

        $this->assertDatabaseHas('private_sessions', [
            'id' => $session->id,
            'status' => 'approved',
        ]);
    }

    public function test_admin_can_still_change_note_on_approved_session(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $session = $this->makeRequestedSession();
        $session->update(['status' => 'approved']);

        Sanctum::actingAs($admin);

        $this->patchJson("/api/private-sessions/{$session->id}", [
            'admin_note' => 'Coach diganti.',
        ])->assertOk();

        $this->assertDatabaseHas('private_sessions', [
            'id' => $session->id,
            'status' => 'approved',
            'admin_note' => 'Coach diganti.',
        ]);
    }

    // BARU: sesi yang waktunya sudah lewat nggak bisa di-approve/reject
    public function test_expired_session_cannot_be_approved_or_rejected(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $session = $this->makeRequestedSession();

        // maju ke setelah sesi dimulai (2026-12-01 08:00 WIB)
        $this->travelTo(Carbon::parse('2026-12-01 09:00', 'Asia/Jakarta'));
        Sanctum::actingAs($admin);

        $this->patchJson("/api/private-sessions/{$session->id}", [
            'status' => 'approved',
        ])->assertStatus(422);

        $this->patchJson("/api/private-sessions/{$session->id}", [
            'status' => 'rejected',
        ])->assertStatus(422);

        $this->assertDatabaseHas('private_sessions', [
            'id' => $session->id,
            'status' => 'requested',
        ]);
    }
}