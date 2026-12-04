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

    // sent end_time without start_time -> compare with start_time stored in DB
    // changed: keep both directions. If only one time is sent, compare with the stored time in DB.
    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator) {
            $hasStart = $this->has('start_time');
            $hasEnd = $this->has('end_time');

            if ($hasStart === $hasEnd) {
                return;
            }

            if ($validator->errors()->hasAny(['start_time', 'end_time'])) {
                return;
            }

            $stored = $this->route('class_schedule'); // nama parameter dari route:list

            if (! $stored) {
                return;
            }

            $start = $hasStart ? $this->input('start_time') : substr($stored->start_time, 0, 5);
            $end = $hasEnd ? $this->input('end_time') : substr($stored->end_time, 0, 5);

            if ($end <= $start) {
                $field = $hasStart ? 'start_time' : 'end_time';
                $message = $hasStart
                    ? 'The start time must be before the stored end time.'
                    : 'The end time must be after the start time.';
                $validator->errors()->add($field, $message);
            }
        });
    }
}