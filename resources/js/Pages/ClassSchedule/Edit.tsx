import { Head, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import StaffLayout from '@/Layouts/StaffLayout';
import { Eyebrow } from '@/Layouts/PublicLayout';
import ClassScheduleForm, { type ClassScheduleFormValues, type ClassSchedulePayload } from '@/Components/ClassScheduleForm';
import type { ClassSchedule } from '@/types';

interface EditProps {
    scheduleId: number;
}

export default function Edit({ scheduleId }: EditProps) {
    const [initial, setInitial] = useState<ClassScheduleFormValues | null>(null);
    const [errors, setErrors] = useState<Record<string, string[]>>({});
    const [formError, setFormError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        api
            .get<{ data: ClassSchedule }>(`/class-schedules/${scheduleId}`)
            .then((response) => {
                const s = response.data.data;
                setInitial({
                    className: s.class_name,
                    level: s.level,
                    dayOfWeek: s.day_of_week,
                    startTime: s.start_time.slice(0, 5),
                    endTime: s.end_time.slice(0, 5),
                    capacity: String(s.capacity),
                    location: s.location ?? '',
                    isActive: s.is_active,
                    coachId: s.coach ? String(s.coach.id) : '',
                });
            })
            .catch(() => setFormError('Gagal memuat data jadwal.'))
            .finally(() => setIsLoading(false));
    }, [scheduleId]);

    async function handleSubmit(payload: ClassSchedulePayload) {
        setIsSubmitting(true);
        setErrors({});
        setFormError(null);

        try {
            await api.put(`/class-schedules/${scheduleId}`, payload);
            router.visit('/class-schedules');
        } catch (err: any) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors ?? {});
            } else {
                setFormError('Gagal menyimpan perubahan.');
            }
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <StaffLayout>
            <Head title="Edit Schedule" />
            <div className="mx-auto max-w-2xl">
                <Eyebrow>Training</Eyebrow>
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Edit Schedule</h1>

                {isLoading && (
                    <div role="status" className="mt-9 h-96 animate-pulse rounded-lg border border-border bg-surface" />
                )}

                {!isLoading && !initial && formError && (
                    <p role="alert" className="mt-9 rounded-md border border-accent/50 bg-surface px-4 py-3 text-sm">
                        {formError}
                    </p>
                )}

                {initial && (
                    <ClassScheduleForm
                        initial={initial}
                        submitLabel="Update"
                        isSubmitting={isSubmitting}
                        errors={errors}
                        formError={formError}
                        onSubmit={handleSubmit}
                    />
                )}
            </div>
        </StaffLayout>
    );
}