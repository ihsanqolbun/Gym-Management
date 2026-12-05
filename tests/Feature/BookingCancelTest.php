<?php

namespace Tests\Feature;

use App\Models\Booking;
use App\Models\ClassSchedule;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class BookingCancelTest extends TestCase
{
    use RefreshDatabase;

    private function makeUser(string $role, string $email): User
    {
        return User::create([
            'name' => ucfirst($role),
            'email' => $email,
            'password' => 'password123',
            'role' => $role,
        ]);
    }

    // Kelas mulai 18:00 WIB
    private function makeBooking(User $member, string $date, string $status = 'booked'): Booking
    {
        $schedule = ClassSchedule::create([
            'class_name' => 'Muay Thai Basic',
            'level' => 'beginner',
            'day_of_week' => 'minggu',
            'start_time' => '18:00',
            'end_time' => '19:00',
            'capacity' => 10,
        ]);

        return Booking::create([
            'user_id' => $member->id,
            'class_schedule_id' => $schedule->id,
            'booking_date' => $date,
            'status' => $status,
        ]);
    }

    // Bekukan jam di momen tertentu. Input ditulis dalam WIB.
    private function nowIsWib(string $datetime): void
    {
        $this->travelTo(Carbon::parse($datetime, 'Asia/Jakarta'));
    }

    public function test_member_can_cancel_own_booking_more_than_4_hours_before_class(): void
    {
        $member = $this->makeUser('member', 'm@test.com');
        $booking = $this->makeBooking($member, '2026-11-15');
        $this->nowIsWib('2026-11-15 13:00');
        Sanctum::actingAs($member);

        $this->patchJson("/api/bookings/{$booking->id}/cancel")->assertOk();
        $this->assertSame('cancelled', $booking->fresh()->status);
    }

    public function test_member_can_cancel_exactly_4_hours_before_class(): void
    {
        $member = $this->makeUser('member', 'm@test.com');
        $booking = $this->makeBooking($member, '2026-11-15');
        $this->nowIsWib('2026-11-15 14:00');
        Sanctum::actingAs($member);

        $this->patchJson("/api/bookings/{$booking->id}/cancel")->assertOk();
    }

    // Test pembuktian: 3 jam sebelum kelas (15:00 WIB) harus ditolak.
    // Kalau jam kelas salah dibaca sebagai UTC, batasnya mundur 7 jam dan ini malah lolos.
    public function test_member_cannot_cancel_less_than_4_hours_before_class_wib(): void
    {
        $member = $this->makeUser('member', 'm@test.com');
        $booking = $this->makeBooking($member, '2026-11-15');
        $this->nowIsWib('2026-11-15 15:00');
        Sanctum::actingAs($member);

        $this->patchJson("/api/bookings/{$booking->id}/cancel")->assertUnprocessable();
        $this->assertSame('booked', $booking->fresh()->status);
    }

    public function test_member_cannot_cancel_a_class_that_already_passed(): void
    {
        $member = $this->makeUser('member', 'm@test.com');
        $booking = $this->makeBooking($member, '2026-11-09');
        $this->nowIsWib('2026-11-15 10:00');
        Sanctum::actingAs($member);

        $this->patchJson("/api/bookings/{$booking->id}/cancel")->assertUnprocessable();
    }

    public function test_member_cannot_cancel_someone_elses_booking(): void
    {
        $owner = $this->makeUser('member', 'm1@test.com');
        $other = $this->makeUser('member', 'm2@test.com');
        $booking = $this->makeBooking($owner, '2026-11-15');
        $this->nowIsWib('2026-11-15 10:00');
        Sanctum::actingAs($other);

        $this->patchJson("/api/bookings/{$booking->id}/cancel")->assertForbidden();
        $this->assertSame('booked', $booking->fresh()->status);
    }

    public function test_admin_can_cancel_inside_the_4_hour_window(): void
    {
        $member = $this->makeUser('member', 'm@test.com');
        $booking = $this->makeBooking($member, '2026-11-15');
        $this->nowIsWib('2026-11-15 17:00');
        Sanctum::actingAs($this->makeUser('admin', 'a@test.com'));

        $this->patchJson("/api/bookings/{$booking->id}/cancel")->assertOk();
    }

    public function test_owner_cannot_cancel(): void
    {
        $member = $this->makeUser('member', 'm@test.com');
        $booking = $this->makeBooking($member, '2026-11-15');
        $this->nowIsWib('2026-11-15 10:00');
        Sanctum::actingAs($this->makeUser('owner', 'o@test.com'));

        $this->patchJson("/api/bookings/{$booking->id}/cancel")->assertForbidden();
    }

        // BARU: booking yang tanggalnya sudah lewat (WIB) dianggap missed, terkunci untuk semua role
        public function test_admin_cannot_cancel_a_booking_whose_date_has_passed(): void
        {
            $member = $this->makeUser('member', 'm@test.com');
            $booking = $this->makeBooking($member, '2026-11-09');
            $this->nowIsWib('2026-11-15 10:00');
            Sanctum::actingAs($this->makeUser('admin', 'a@test.com'));
    
            $this->patchJson("/api/bookings/{$booking->id}/cancel")->assertUnprocessable();
            $this->assertSame('booked', $booking->fresh()->status);
        }
    
        // booking hari ini yang kelasnya sudah selesai belum missed (masih bisa check-in), jadi admin masih boleh cancel
        public function test_admin_can_still_cancel_a_booking_on_the_same_day_after_class_started(): void
        {
            $member = $this->makeUser('member', 'm@test.com');
            $booking = $this->makeBooking($member, '2026-11-15');
            $this->nowIsWib('2026-11-15 20:00');
            Sanctum::actingAs($this->makeUser('admin', 'a@test.com'));
    
            $this->patchJson("/api/bookings/{$booking->id}/cancel")->assertOk();
        }
}