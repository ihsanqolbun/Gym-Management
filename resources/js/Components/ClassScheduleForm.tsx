import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { primary, secondary } from '@/Layouts/PublicLayout';
import { DAY_LABEL, LEVEL_LABEL } from '@/lib/publicLabels';
import type { ClassSchedule, Coach, PaginatedResponse } from '@/types';

const field =
    'mt-2 block w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-cream focus:border-cream focus:outline-none';
const label = 'block text-xs font-semibold uppercase tracking-[.18em] text-muted';

const LEVELS: ClassSchedule['level'][] = ['beginner', 'intermediate', 'advanced'];
const DAYS: ClassSchedule['day_of_week'][] = ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu'];

// Bentuk data yang dikirim ke API (sama dengan body POST/PUT sebelumnya)
export interface ClassSchedulePayload {
    coach_id: string | null;
    class_name: string;
    level: string;
    day_of_week: string;
    start_time: string;
    end_time: string;
    capacity: number;
    location: string | null;
    is_active: boolean;
}

// Nilai awal form: semua string, karena itu yang dipegang <input>
export interface ClassScheduleFormValues {
    className: string;
    level: string;
    dayOfWeek: string;
    startTime: string;
    endTime: string;
    capacity: string;
    location: string;
    isActive: boolean;
    coachId: string;
}

export const emptyScheduleValues: ClassScheduleFormValues = {
    className: '',
    level: 'beginner',
    dayOfWeek: 'senin',
    startTime: '',
    endTime: '',
    capacity: '',
    location: '',
    isActive: true,
    coachId: '',
};

interface Props {
    initial: ClassScheduleFormValues;
    submitLabel: string;
    isSubmitting: boolean;
    errors: Record<string, string[]>;
    formError: string | null;
    onSubmit: (payload: ClassSchedulePayload) => void;
}

export default function ClassScheduleForm({ initial, submitLabel, isSubmitting, errors, formError, onSubmit }: Props) {
    const [className, setClassName] = useState(initial.className);
    const [level, setLevel] = useState(initial.level);
    const [dayOfWeek, setDayOfWeek] = useState(initial.dayOfWeek);
    const [startTime, setStartTime] = useState(initial.startTime);
    const [endTime, setEndTime] = useState(initial.endTime);
    const [capacity, setCapacity] = useState(initial.capacity);
    const [location, setLocation] = useState(initial.location);
    const [isActive, setIsActive] = useState(initial.isActive);
    const [coachId, setCoachId] = useState(initial.coachId);
    const [coaches, setCoaches] = useState<Coach[]>([]);

    useEffect(() => {
        api.get<PaginatedResponse<Coach>>('/coaches').then((response) => setCoaches(response.data.data));
    }, []);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        onSubmit({
            coach_id: coachId || null,
            class_name: className,
            level,
            day_of_week: dayOfWeek,
            start_time: startTime,
            end_time: endTime,
            capacity: Number(capacity),
            location: location || null,
            is_active: isActive,
        });
    }

    const err = (key: string) =>
        errors[key] && <p className="mt-2 text-sm text-accent">{errors[key][0]}</p>;

    return (
        <form onSubmit={handleSubmit} className="mt-9 space-y-6 rounded-lg border border-border bg-surface p-6 md:p-8">
            {formError && (
                <p role="alert" className="rounded-md border border-accent/50 bg-background px-4 py-3 text-sm">
                    {formError}
                </p>
            )}

            <div>
                <label htmlFor="class_name" className={label}>Nama kelas</label>
                <input id="class_name" className={field} value={className} onChange={(e) => setClassName(e.target.value)} />
                {err('class_name')}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <div>
                    <label htmlFor="level" className={label}>Level</label>
                    <select id="level" className={field} value={level} onChange={(e) => setLevel(e.target.value)}>
                        {LEVELS.map((l) => (
                            <option key={l} value={l}>{LEVEL_LABEL[l]}</option>
                        ))}
                    </select>
                    {err('level')}
                </div>
                <div>
                    <label htmlFor="day_of_week" className={label}>Hari</label>
                    <select id="day_of_week" className={field} value={dayOfWeek} onChange={(e) => setDayOfWeek(e.target.value)}>
                        {DAYS.map((d) => (
                            <option key={d} value={d}>{DAY_LABEL[d]}</option>
                        ))}
                    </select>
                    {err('day_of_week')}
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <div>
                    <label htmlFor="start_time" className={label}>Jam mulai</label>
                    <input id="start_time" type="time" className={field} value={startTime} onChange={(e) => setStartTime(e.target.value)} />
                    {err('start_time')}
                </div>
                <div>
                    <label htmlFor="end_time" className={label}>Jam selesai</label>
                    <input id="end_time" type="time" className={field} value={endTime} onChange={(e) => setEndTime(e.target.value)} />
                    {err('end_time')}
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <div>
                    <label htmlFor="capacity" className={label}>Kapasitas</label>
                    <input id="capacity" type="number" className={field} value={capacity} onChange={(e) => setCapacity(e.target.value)} />
                    {err('capacity')}
                </div>
                <div>
                    <label htmlFor="location" className={label}>Lokasi</label>
                    <input id="location" className={field} value={location} onChange={(e) => setLocation(e.target.value)} />
                    {err('location')}
                </div>
            </div>

            <div>
                <label htmlFor="coach_id" className={label}>Coach</label>
                <select id="coach_id" className={field} value={coachId} onChange={(e) => setCoachId(e.target.value)}>
                    <option value="">-- Belum ada coach --</option>
                    {coaches.map((coach) => (
                        <option key={coach.id} value={coach.id}>{coach.name}</option>
                    ))}
                </select>
                {err('coach_id')}
            </div>

            <label className="flex min-h-11 items-center gap-3 text-sm">
                <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
                Aktif
            </label>

            <div className="flex flex-wrap gap-3 pt-2">
                <button type="submit" disabled={isSubmitting} className={`${primary} disabled:opacity-50`}>
                    {isSubmitting ? 'Menyimpan...' : submitLabel}
                </button>
                <Link href="/class-schedules" className={secondary}>Batal</Link>
            </div>
        </form>
    );
}