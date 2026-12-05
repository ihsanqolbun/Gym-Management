import { Head, Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import useAuth from '@/hooks/useAuth';
import StaffLayout from '@/Layouts/StaffLayout'; // BARU
import { Eyebrow, primary, secondary } from '@/Layouts/PublicLayout';
import Modal from '@/Components/Modal';
import type { Coach, PaginatedResponse } from '@/types';

export default function Index() {
    const [coaches, setCoaches] = useState<Coach[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [actionError, setActionError] = useState<string | null>(null); // BARU
    const [toDelete, setToDelete] = useState<Coach | null>(null); // BARU
    const [deleting, setDeleting] = useState(false); // BARU
    const { role, isLoading: isAuthLoading } = useAuth();

    useEffect(() => {
        api
            .get<PaginatedResponse<Coach>>('/coaches')
            .then((response) => setCoaches(response.data.data))
            .catch(() => setError('Gagal memuat data coach.'))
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
            await api.delete(`/coaches/${id}`);
            setCoaches((prev) => prev.filter((c) => c.id !== id));
        } catch {
            setActionError('Gagal menghapus coach.');
        } finally {
            setDeleting(false);
            setToDelete(null);
        }
    }

    return (
        <StaffLayout>
            <Head title="Coaches" />
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <Eyebrow>Team</Eyebrow>
                    <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Coaches</h1>
                </div>
                {canManage && (
                    <Link href="/coaches/create" className={primary}>
                        Add coach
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
                        <h3 className="text-2xl">Unable to load coaches</h3>
                        <p className="mt-3 text-sm text-muted">{error}</p>
                    </div>
                )}

                {!loading && !error && coaches.length === 0 && (
                    <div role="status" className="rounded-lg border border-border bg-surface p-12 text-center">
                        <h3 className="text-2xl">No coaches yet</h3>
                    </div>
                )}

                {!loading && !error && coaches.length > 0 && (
                    <div className="overflow-x-auto rounded-lg border border-border bg-surface">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-border text-xs uppercase tracking-widest text-muted">
                                <tr>
                                    <th className="px-5 py-4 font-semibold">Name</th>
                                    <th className="px-5 py-4 font-semibold">Specialty</th>
                                    <th className="px-5 py-4 font-semibold">Phone</th>
                                    {canManage && <th className="px-5 py-4" />}
                                </tr>
                            </thead>
                            <tbody>
                                {coaches.map((coach) => (
                                    <tr key={coach.id} className="border-b border-border last:border-0">
                                        <td className="px-5 py-4 font-medium">{coach.name}</td>
                                        <td className="px-5 py-4 text-muted">{coach.specialty || '-'}</td>
                                        <td className="px-5 py-4 text-muted">{coach.phone ?? '-'}</td>
                                        {canManage && (
                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-3">
                                                    <Link href={`/coaches/${coach.id}/edit`} className={secondary}>
                                                        Edit
                                                    </Link>
                                                    <button type="button" className={secondary} onClick={() => setToDelete(coach)}>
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
                    <h2 className="text-lg font-medium">Delete this coach?</h2>
                    <p className="mt-2 text-sm text-muted">
                        {toDelete?.name} will be removed. Existing class schedules stay, but will have no coach.
                    </p>
                    <div className="mt-6 flex justify-end gap-3">
                        <button
                            type="button"
                            className="rounded-md border border-cream px-4 py-2 text-sm text-cream"
                            onClick={() => setToDelete(null)}
                        >
                            Keep coach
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