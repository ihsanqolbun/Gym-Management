import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useMemo, useState, type FormEventHandler } from 'react';
import api from '@/lib/api';
import useAuth from '@/hooks/useAuth';
import AppLayout from '@/Layouts/AppLayout';
import { Eyebrow, primary, secondary } from '@/Layouts/PublicLayout'; 
import { DAY_LABEL, DAY_ORDER } from '@/lib/publicLabels';
import type { PublicClassSchedule, User } from '@/types';

type FieldErrors = Record<string, string[]>;

// Tanggal berikutnya (maks 4) yang jatuh di hari kelas, dihitung dari hari ini WIB
function upcomingDates(dayOfWeek: string, count = 4): string[] {
    const todayWib = new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const result: string[] = [];
    for (let i = 0; i < 60 && result.length < count; i++) {
        const d = new Date(`${todayWib}T00:00:00Z`);
        d.setUTCDate(d.getUTCDate() + i);
        const idx = (d.getUTCDay() + 6) % 7; // 0 = senin ... 6 = minggu
        if (DAY_ORDER[idx] === dayOfWeek) result.push(d.toISOString().slice(0, 10));
    }
    return result;
}

const field =
    'mt-2 block min-h-11 w-full rounded-md border border-border bg-background px-3 text-sm text-cream';

export default function Create() {
    const { role, isLoading: isAuthLoading } = useAuth();
    const isStaff = role === 'admin' || role === 'developer';

    const [schedules, setSchedules] = useState<PublicClassSchedule[]>([]);
    const [members, setMembers] = useState<User[]>([]);
    const [loadError, setLoadError] = useState<string | null>(null);

    const [scheduleId, setScheduleId] = useState('');
    const [date, setDate] = useState('');
    const [userId, setUserId] = useState('');
    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState<FieldErrors>({});
    const [message, setMessage] = useState<string | null>(null);
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        api
            .get<{ data: PublicClassSchedule[] }>('/public/class-schedules')
            .then((r) => setSchedules(r.data.data))
            .catch(() => setLoadError('Gagal memuat jadwal kelas.'));
    }, []);

    useEffect(() => {
        if (!isStaff) return;
        api
            .get<{ data: User[] }>('/users')
            .then((r) => setMembers(r.data.data))
            .catch(() => setLoadError('Gagal memuat daftar member.'));
    }, [isStaff]);

    const selected = schedules.find((s) => String(s.id) === scheduleId);
    const dates = useMemo(() => (selected ? upcomingDates(selected.day_of_week) : []), [selected]);

    const submit: FormEventHandler = async (e) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});
        setMessage(null);
        try {
            await api.post('/bookings', {
                class_schedule_id: Number(scheduleId),
                booking_date: date,
                ...(isStaff ? { user_id: Number(userId) } : {}),
                ...(notes ? { notes } : {}),
            });
            router.visit('/booking');
        } catch (err: any) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors ?? {});
                setMessage(err.response.data.message ?? null);
            } else {
                setMessage('Gagal membuat booking.');
            }
        } finally {
            setProcessing(false);
        }
    };

    const fieldError = (name: string) =>
        errors[name]?.[0] && <p className="mt-2 text-sm text-[#ff827b]">{errors[name][0]}</p>;

    return (
        <AppLayout>
            <Head title="Book a class" />
            <section className="mx-auto max-w-2xl">
                <Eyebrow>Your sessions</Eyebrow>
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Book a class</h1>

                {role === 'owner' && (
                    <p className="mt-8 rounded-md border border-border bg-surface px-4 py-3 text-sm text-muted">
                        Owner accounts are read-only and cannot create bookings.
                    </p>
                )}

                {loadError && (
                    <p role="alert" className="mt-8 rounded-md border border-accent/50 bg-surface px-4 py-3 text-sm">
                        {loadError}
                    </p>
                )}

                {role !== 'owner' && (
                    <form onSubmit={submit} className="mt-9 space-y-6 rounded-lg border border-border bg-surface p-6 md:p-8">
                        {isStaff && (
                            <div>
                                <label htmlFor="user_id" className="text-sm font-medium">Member</label>
                                <select
                                    id="user_id"
                                    value={userId}
                                    onChange={(e) => setUserId(e.target.value)}
                                    className={field}
                                    required
                                >
                                    <option value="">Select a member</option>
                                    {members.map((m) => (
                                        <option key={m.id} value={m.id}>{m.name} ({m.email})</option>
                                    ))}
                                </select>
                                {fieldError('user_id')}
                            </div>
                        )}

                        <div>
                            <label htmlFor="class_schedule_id" className="text-sm font-medium">Class</label>
                            <select
                                id="class_schedule_id"
                                value={scheduleId}
                                onChange={(e) => {
                                    setScheduleId(e.target.value);
                                    setDate('');
                                }}
                                className={field}
                                required
                            >
                                <option value="">Select a class</option>
                                {schedules.map((s) => (
                                    <option key={s.id} value={s.id}>
                                        {s.class_name} · {DAY_LABEL[s.day_of_week]} {s.start_time}-{s.end_time}
                                    </option>
                                ))}
                            </select>
                            {fieldError('class_schedule_id')}
                        </div>

                        <div>
                            <label htmlFor="booking_date" className="text-sm font-medium">Date</label>
                            <select
                                id="booking_date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className={field}
                                disabled={!selected}
                                required
                            >
                                <option value="">{selected ? 'Select a date' : 'Select a class first'}</option>
                                {dates.map((d) => (
                                    <option key={d} value={d}>{d} ({DAY_LABEL[selected!.day_of_week]})</option>
                                ))}
                            </select>
                            {fieldError('booking_date')}
                        </div>

                        <div>
                            <label htmlFor="notes" className="text-sm font-medium">Notes (optional)</label>
                            <input
                                id="notes"
                                value={notes}
                                maxLength={255}
                                onChange={(e) => setNotes(e.target.value)}
                                className={field}
                            />
                            {fieldError('notes')}
                        </div>

                        {message && Object.keys(errors).length === 0 && (
                            <p role="alert" className="text-sm text-[#ff827b]">{message}</p>
                        )}

                        <div className="flex flex-wrap gap-3">
                            <button type="submit" disabled={processing || isAuthLoading} className={`${primary} disabled:opacity-50`}>
                                Confirm booking
                            </button>
                            <Link href="/booking" className={secondary}>Back</Link>
                        </div>
                    </form>
                )}
            </section>
        </AppLayout>
    );
}