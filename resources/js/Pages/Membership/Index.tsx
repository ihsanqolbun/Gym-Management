import { Head, Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import useAuth from '@/hooks/useAuth';
import Modal from '@/Components/Modal';
import PublicLayout, { Eyebrow, primary, secondary } from '@/Layouts/PublicLayout';
import { CATEGORY_LABEL, PACKAGE_LABEL, rupiah } from '@/lib/publicLabels';
import type { Membership, PaginatedResponse } from '@/types';

const paymentStyle: Record<Membership['payment_status'], string> = {
    pending: 'bg-warning text-black',
    paid: 'bg-success text-black',
};

const statusStyle: Record<Membership['status'], string> = {
    active: 'bg-info text-black',
    expired: 'bg-muted text-black',
};

export default function Index() {
    const [memberships, setMemberships] = useState<Membership[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [actionError, setActionError] = useState<string | null>(null);
    const [toDelete, setToDelete] = useState<Membership | null>(null);
    const { role, isLoading: isAuthLoading } = useAuth();

    useEffect(() => {
        api
            .get<PaginatedResponse<Membership>>('/memberships')
            .then((response) => setMemberships(response.data.data))
            .catch(() => setError('Gagal memuat data membership.'))
            .finally(() => setIsLoading(false));
    }, []);

    const canManage = role === 'admin' || role === 'developer';
    const canCreate = canManage || role === 'member';
    const loading = isLoading || isAuthLoading;

    async function handleDelete() {
        if (!toDelete) return;
        const id = toDelete.id;
        try {
            await api.delete(`/memberships/${id}`);
            setMemberships((prev) => prev.filter((m) => m.id !== id));
        } catch {
            setActionError('Gagal menghapus membership.');
        } finally {
            setToDelete(null);
        }
    }

    return (
        <PublicLayout>
            <Head title="My Membership" />
            <section className="mx-auto max-w-5xl px-5 py-14 md:px-10">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <Eyebrow>{canManage ? 'Members' : 'Your plan'}</Eyebrow>
                        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                            {canManage ? 'Memberships' : 'My Membership'}
                        </h1>
                    </div>
                    {canCreate && (
                        <Link href="/memberships/create" className={primary}>
                            {canManage ? 'Add membership' : 'Buy membership'}
                        </Link>
                    )}
                </div>

                {actionError && (
                    <p role="alert" className="mt-6 rounded-md border border-accent/50 bg-surface px-4 py-3 text-sm">
                        {actionError}
                    </p>
                )}

                <div className="mt-9 space-y-4">
                    {loading && (
                        <div role="status" className="space-y-4">
                            {[1, 2, 3].map((n) => (
                                <div key={n} className="h-32 animate-pulse rounded-lg border border-border bg-surface" />
                            ))}
                        </div>
                    )}

                    {!loading && error && (
                        <div role="status" className="rounded-lg border border-border bg-surface p-12 text-center">
                            <h3 className="text-2xl">Unable to load memberships</h3>
                            <p className="mt-3 text-sm text-muted">{error}</p>
                        </div>
                    )}

                    {!loading && !error && memberships.length === 0 && (
                        <div role="status" className="rounded-lg border border-border bg-surface p-12 text-center">
                            <h3 className="text-2xl">No membership yet</h3>
                            <p className="mt-3 text-sm text-muted">Buy a package to start training.</p>
                            {canCreate && (
                                <Link href="/memberships/create" className={`${primary} mt-6`}>
                                    Buy membership
                                </Link>
                            )}
                        </div>
                    )}

                    {!loading &&
                        !error &&
                        memberships.map((m) => (
                            <article key={m.id} className="rounded-lg border border-border bg-surface p-6">
                                <div className="flex flex-wrap items-start justify-between gap-4">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-3">
                                            <h3 className="text-2xl font-medium">
                                                {m.package ? PACKAGE_LABEL[m.package] : m.type}
                                            </h3>
                                            <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${paymentStyle[m.payment_status]}`}>
                                                {m.payment_status}
                                            </span>
                                            <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${statusStyle[m.status]}`}>
                                                {m.status}
                                            </span>
                                        </div>
                                        <p className="mt-2 text-sm text-muted">
                                            {canManage && m.user && `${m.user.name} · `}
                                            {m.category ? CATEGORY_LABEL[m.category] : '-'}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xl font-semibold">{rupiah(Number(m.price))}</p>
                                        {m.register_fee > 0 && (
                                            <p className="mt-1 text-sm text-muted">
                                                + registration {rupiah(m.register_fee)}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-sm text-muted">
                                    <span>
                                        {m.start_date.slice(0, 10)} to {m.end_date.slice(0, 10)}
                                    </span>
                                    {m.payment_status === 'pending' && !canManage && (
                                        <span>Waiting for payment confirmation by an admin</span>
                                    )}
                                    {canManage && (
                                        <div className="flex gap-3">
                                            <Link href={`/memberships/${m.id}/edit`} className={secondary}>Edit</Link>
                                            <button type="button" className={secondary} onClick={() => setToDelete(m)}>
                                                Delete
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </article>
                        ))}
                </div>
            </section>

            <Modal show={toDelete !== null} onClose={() => setToDelete(null)} maxWidth="md">
                <div className="p-6 text-gray-900">
                    <h2 className="text-lg font-medium">Delete this membership?</h2>
                    <p className="mt-2 text-sm text-gray-600">This cannot be undone.</p>
                    <div className="mt-6 flex justify-end gap-3">
                        <button type="button" className="rounded-md border border-gray-300 px-4 py-2 text-sm" onClick={() => setToDelete(null)}>
                            Keep
                        </button>
                        <button type="button" className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white" onClick={handleDelete}>
                            Yes, delete
                        </button>
                    </div>
                </div>
            </Modal>
        </PublicLayout>
    );
}