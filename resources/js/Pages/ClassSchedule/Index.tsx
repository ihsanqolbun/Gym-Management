import { Head, Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import useAuth from '@/hooks/useAuth';
import StaffLayout from '@/Layouts/StaffLayout';
import { Eyebrow, primary, secondary } from '@/Layouts/PublicLayout';
import Modal from '@/Components/Modal';
import { DAY_LABEL, LEVEL_LABEL } from '@/lib/publicLabels';
import type { ClassSchedule, PaginatedResponse } from '@/types';

export default function Index() {
    const [schedules, setSchedules] = useState<ClassSchedule[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [actionError, setActionError] = useState<string | null>(null);
    const [toDelete, setToDelete] = useState<ClassSchedule | null>(null);
    const [deleting, setDeleting] = useState(false);
    const { role, isLoading: isAuthLoading } = useAuth();
    const rowButton =
        'inline-flex min-h-9 items-center justify-center rounded-md border border-cream px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-cream transition hover:bg-white/10 active:scale-[0.98]';

    useEffect(() => {
        api
            .get<PaginatedResponse<ClassSchedule>>('/class-schedules')
            .then((response) => setSchedules(response.data.data))
            .catch(() => setError('Gagal memuat data jadwal.'))
            .finally(() => setIsLoading(false));
    }, []);

    const loading = isLoading || isAuthLoading;
    const canManage = role === 'admin' || role === 'developer';

    async function handleDelete() {
        if (!toDelete) return;
        setDeleting(true);
        setActionError(null);
        const id = toDelete.id;
        try {
            await api.delete(`/class-schedules/${id}`);
            setSchedules((prev) => prev.filter((s) => s.id !== id));
        } catch {
            setActionError('Gagal menghapus jadwal.');
        } finally {
            setDeleting(false);
            setToDelete(null);
        }
    }

    return (
        <StaffLayout>
            <Head title="Class Schedules" />
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <Eyebrow>Training</Eyebrow>
                    <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Class Schedules</h1>
                </div>
                {canManage && (
                    <Link href="/class-schedules/create" className={primary}>
                        Add schedule
                    </Link>
                )}
            </div>

            {actionError && (
                <p role="alert" className="mt-6 rounded-md border border-accent/50 bg-surface px-4 py-3 text-sm">
                    {actionError}
                </p>
            )}

            <div className="mt-9">
                {loading && (
                    <div role="status" className="h-48 animate-pulse rounded-lg border border-border bg-surface" />
                )}

                {!loading && error && (
                    <div role="status" className="rounded-lg border border-border bg-surface p-12 text-center">
                        <h3 className="text-2xl">Unable to load schedules</h3>
                        <p className="mt-3 text-sm text-muted">{error}</p>
                    </div>
                )}

                {!loading && !error && schedules.length === 0 && (
                    <div role="status" className="rounded-lg border border-border bg-surface p-12 text-center">
                        <h3 className="text-2xl">No schedules yet</h3>
                    </div>
                )}

                {!loading && !error && schedules.length > 0 && (
                    <div className="overflow-x-auto rounded-lg border border-border bg-surface">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-border text-xs uppercase tracking-widest text-muted">
                                <tr>
                                    <th className="px-5 py-4 font-semibold">Class</th>
                                    <th className="px-5 py-4 font-semibold">Level</th>
                                    <th className="px-5 py-4 font-semibold">Day</th>
                                    <th className="px-5 py-4 font-semibold">Time</th>
                                    <th className="px-5 py-4 font-semibold">Location</th>
                                    <th className="px-5 py-4 font-semibold">Coach</th>
                                    <th className="px-5 py-4 font-semibold">Status</th>
                                    {canManage && <th className="px-5 py-4" />}
                                </tr>
                            </thead>
                            <tbody>
                                {schedules.map((s) => (
                                    <tr key={s.id} className="border-b border-border last:border-0">
                                        <td className="px-5 py-4 font-medium">{s.class_name}</td>
                                        <td className="px-5 py-4 text-muted">{LEVEL_LABEL[s.level]}</td>
                                        <td className="px-5 py-4 text-muted">{DAY_LABEL[s.day_of_week]}</td>
                                        <td className="whitespace-nowrap px-5 py-4 text-muted">
                                            {s.start_time.slice(0, 5)} - {s.end_time.slice(0, 5)}
                                        </td>
                                        <td className="px-5 py-4 text-muted">{s.location ?? '-'}</td>
                                        <td className="px-5 py-4 text-muted">{s.coach?.name ?? '-'}</td>
                                        <td className="px-5 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${
                                                    s.is_active ? 'bg-success text-black' : 'bg-muted text-black'
                                                }`}
                                            >
                                                {s.is_active ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        {canManage && (
                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <Link href={`/class-schedules/${s.id}/edit`} className={rowButton}>
                                                        Edit
                                                    </Link>
                                                    <button type="button" className={secondary} onClick={() => setToDelete(s)}>
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <Modal show={toDelete !== null} onClose={() => setToDelete(null)} maxWidth="md">
                <div className="p-6 text-cream">
                    <h2 className="text-lg font-medium">Delete this schedule?</h2>
                    <p className="mt-2 text-sm text-muted">
                        {toDelete?.class_name} will be removed, along with all bookings made for it.
                    </p>
                    <div className="mt-6 flex justify-end gap-3">
                        <button
                            type="button"
                            className="rounded-md border border-cream px-4 py-2 text-sm text-cream"
                            onClick={() => setToDelete(null)}
                        >
                            Keep schedule
                        </button>
                        <button
                            type="button"
                            disabled={deleting}
                            className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                            onClick={handleDelete}
                        >
                            Yes, delete
                        </button>
                    </div>
                </div>
            </Modal>
        </StaffLayout>
    );
}