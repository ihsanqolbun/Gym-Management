import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import api from '@/lib/api';
import StaffLayout from '@/Layouts/StaffLayout';
import { Eyebrow } from '@/Layouts/PublicLayout';
import ClassScheduleForm, { emptyScheduleValues, type ClassSchedulePayload } from '@/Components/ClassScheduleForm';

export default function Create() {
    const [errors, setErrors] = useState<Record<string, string[]>>({});
    const [formError, setFormError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(payload: ClassSchedulePayload) {
        setIsSubmitting(true);
        setErrors({});
        setFormError(null);

        try {
            await api.post('/class-schedules', payload);
            router.visit('/class-schedules');
        } catch (err: any) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors ?? {});
            } else {
                setFormError('Gagal menyimpan jadwal.');
            }
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <StaffLayout>
            <Head title="Add Schedule" />
            <div className="mx-auto max-w-2xl">
                <Eyebrow>Training</Eyebrow>
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Add Schedule</h1>
                <ClassScheduleForm
                    initial={emptyScheduleValues}
                    submitLabel="Simpan"
                    isSubmitting={isSubmitting}
                    errors={errors}
                    formError={formError}
                    onSubmit={handleSubmit}
                />
            </div>
        </StaffLayout>
    );
}