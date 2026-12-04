<?php

namespace Database\Factories;

use App\Models\Coach;
use Illuminate\Database\Eloquent\Factories\Factory;

class ClassScheduleFactory extends Factory
{
    public function definition(): array
    {
        // BARU: nama kelas dan level diambil sebagai satu pasangan, jadi selalu cocok
        $class = fake()->randomElement([
            ['name' => 'Muay Thai Basic', 'level' => 'beginner'],
            ['name' => 'Fundamentals & Technique', 'level' => 'beginner'],
            ['name' => 'Padwork & Conditioning', 'level' => 'intermediate'],
            ['name' => 'Clinch & Knees', 'level' => 'intermediate'],
            ['name' => 'Muay Thai Advanced', 'level' => 'advanced'],
            ['name' => 'Sparring Class', 'level' => 'advanced'],
        ]);

        $startTime = fake()->randomElement(['06:00', '08:00', '17:00', '19:00']);
        $endTime = date('H:i', strtotime($startTime) + 3600); // +1 jam

        return [
            'coach_id' => Coach::factory(),
            'class_name' => $class['name'],
            'level' => $class['level'],
            'day_of_week' => fake()->randomElement([
                'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu',
            ]),
            'start_time' => $startTime,
            'end_time' => $endTime,
            'capacity' => fake()->numberBetween(10, 25),
            'location' => fake()->randomElement(['Main Ring', 'Outdoor Area', 'Studio 2']),
            'is_active' => true,
        ];
    }
}