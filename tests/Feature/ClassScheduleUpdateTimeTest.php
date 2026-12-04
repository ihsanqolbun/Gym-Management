<?php

namespace Tests\Feature;

use App\Models\ClassSchedule;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ClassScheduleUpdateTimeTest extends TestCase
{
    use RefreshDatabase;

    private function makeSchedule(): ClassSchedule
    {
        return ClassSchedule::create([
            'class_name' => 'Muay Thai Dasar',
            'level' => 'beginner',
            'day_of_week' => 'senin',
            'start_time' => '10:00',
            'end_time' => '11:00',
            'capacity' => 10,
        ]);
    }

    // Membuktikan dugaan lama: PATCH end_time saja yang valid harus lolos
    public function test_patch_end_time_only_with_valid_value_is_accepted(): void
    {
        $schedule = $this->makeSchedule();
        Sanctum::actingAs(User::factory()->create(['role' => 'admin']));

        $this->patchJson("/api/class-schedules/{$schedule->id}", [
            'end_time' => '12:00',
        ])->assertOk();
    }

        // start_time sent after stored end_time (11:00) should be rejected
        public function test_patch_start_time_after_stored_end_time_is_rejected(): void
        {
            $schedule = $this->makeSchedule();
            Sanctum::actingAs(User::factory()->create(['role' => 'admin']));
    
            $this->patchJson("/api/class-schedules/{$schedule->id}", [
                'start_time' => '12:00',
            ])->assertStatus(422);
        }

    // Celah sebenarnya: end_time lebih awal dari start_time yang tersimpan (10:00) harus ditolak
    public function test_patch_end_time_before_stored_start_time_is_rejected(): void
    {
        $schedule = $this->makeSchedule();
        Sanctum::actingAs(User::factory()->create(['role' => 'admin']));

        $this->patchJson("/api/class-schedules/{$schedule->id}", [
            'end_time' => '09:00',
        ])->assertStatus(422);
    }
}