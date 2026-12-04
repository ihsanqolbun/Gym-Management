<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class UpdateClassScheduleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'coach_id' => 'sometimes|nullable|exists:coaches,id',
            'class_name' => 'sometimes|required|string|max:255',
            'level' => 'sometimes|required|in:beginner,intermediate,advanced',
            'day_of_week' => 'sometimes|required|in:senin,selasa,rabu,kamis,jumat,sabtu,minggu',
            'start_time' => 'sometimes|required|date_format:H:i',
            'end_time' => 'sometimes|required|date_format:H:i|after:start_time',
            'capacity' => 'sometimes|required|integer|min:1',
            'location' => 'sometimes|nullable|string|max:255',
            'is_active' => 'sometimes|boolean',
        ];
    }

    // end_time dikirim tanpa start_time -> bandingkan dengan start_time yang tersimpan di DB
    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator) {
            if (! $this->has('end_time') || $this->has('start_time')) {
                return;
            }

            $stored = $this->route('class_schedule'); // nama parameter dari route:list

            if ($stored && $this->input('end_time') <= substr($stored->start_time, 0, 5)) {
                $validator->errors()->add('end_time', 'The end time must be after the start time.');
            }
        });
    }
}