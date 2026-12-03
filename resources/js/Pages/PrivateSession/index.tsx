import { Head, Link } from '@inertiajs/react';
import { Clock, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { canCancelPrivateSession, getDisplayStatus, isPrivateSessionExpired } from '@/lib/privateSession';
import useAuth from '@/hooks/useAuth';
import PublicLayout, { Eyebrow, primary, secondary } from '@/Layouts/PublicLayout';
import Modal from '@/Components/Modal';
import type { PrivateSession, PaginatedResponse } from '@/types';

const statusStyle: Record<PrivateSession['status'] | 'expired', string> = {
  requested: 'bg-info text-black',
  approved: 'bg-success text-black',
  rejected: 'bg-accent text-white',
  cancelled: 'bg-muted text-black',
  expired: 'bg-muted text-black',
};

type DialogState = { type: 'cancel' | 'delete'; session: PrivateSession } | null;

export default function Index() {
    const [sessions, setSessions] = useState<PrivateSession[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [actionError, setActionError] = useState<string | null>(null);
    const [dialog, setDialog] = useState<DialogState>(null);
    const [busy, setBusy] = useState(false);
    const { user, role, isLoading: isAuthLoading } = useAuth();

    useEffect(() => {
        api
            .get<PaginatedResponse<PrivateSession>>('/private-sessions')
            .then((response) => setSessions(response.data.data))
            .catch(() => setError('Gagal memuat data private session.'))
            .finally(() => setIsLoading(false));
    }, []);

    const loading = isLoading || isAuthLoading;
    const canManage = role === 'admin' || role === 'developer';

    function replaceSession(updated: PrivateSession) {
        setSessions((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
    }

    function errorMessage(err: any, fallback: string): string {
        return err.response?.status === 422 ? err.response.data.message : fallback;
    }

    async function handleStatus(id: number, status: 'approved' | 'rejected') {
        setActionError(null);
        try {
            const response = await api.put<{ data: PrivateSession }>(`/private-sessions/${id}`, { status });
            replaceSession(response.data.data);
        } catch (err: any) {
            setActionError(errorMessage(err, 'Gagal mengubah status.'));
        }
    }

    // satu fungsi untuk konfirmasi dialog (cancel atau delete)
    async function handleConfirm() {
        if (!dialog) return;
        setBusy(true);
        setActionError(null);
        const { type, session } = dialog;
        try {
            if (type === 'cancel') {
                const response = await api.patch<{ data: PrivateSession }>(
                    `/private-sessions/${session.id}/cancel`,
                );
                replaceSession(response.data.data);
            } else {
                await api.delete(`/private-sessions/${session.id}`);
                setSessions((prev) => prev.filter((s) => s.id !== session.id));
            }
        } catch (err: any) {
            setActionError(
                errorMessage(err, type === 'cancel' ? 'Gagal cancel sesi.' : 'Gagal menghapus sesi.'),
            );
        } finally {
            setBusy(false);
            setDialog(null);
        }
    }

    return (
        <PublicLayout>
            <Head title="Private Sessions" />
            <section className="mx-auto max-w-5xl px-5 py-14 md:px-10">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <Eyebrow>One-on-one training</Eyebrow>
                        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Private Sessions</h1>
                    </div>
                    {role !== 'owner' && (
                        <Link href="/private-sessions/create" className={primary}>
                            Request private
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
                                <div key={n} className="h-28 animate-pulse rounded-lg border border-border bg-surface" />
                            ))}
                        </div>
                    )}

                    {!loading && error && (
                        <div role="status" className="rounded-lg border border-border bg-surface p-12 text-center">
                            <h3 className="text-2xl">Unable to load sessions</h3>
                            <p className="mt-3 text-sm text-muted">{error}</p>
                        </div>
                    )}

                    {!loading && !error && sessions.length === 0 && (
                        <div role="status" className="rounded-lg border border-border bg-surface p-12 text-center">
                            <h3 className="text-2xl">No private sessions yet</h3>
                            <p className="mt-3 text-sm text-muted">Request a one-on-one session with a coach.</p>
                        </div>
                    )}

                    {!loading &&
                        !error &&
                        sessions.map((s) => (
                            <article
                                key={s.id}
                                className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-surface p-6"
                            >
                                <div>
                                    <div className="flex flex-wrap items-center gap-3">
                                        <h3 className="text-2xl font-medium">{s.user?.name ?? 'Unknown'}</h3>
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${statusStyle[getDisplayStatus(s)]}`} // BERUBAH
                                            >
                                            {getDisplayStatus(s)}
                                        </span>
                                    </div>
                                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                                        <span className="flex items-center gap-2">
                                            <Clock className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                                            {s.session_date.slice(0, 10)} · {s.start_time.slice(0, 5)}
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                                            {s.location_type === 'rumah' ? `Rumah (${s.address})` : 'Gym'}
                                        </span>
                                        <span>{s.time_slot === 'private_siang' ? 'Siang' : 'Pagi/Malam'}</span>
                                        <span>Rp {Number(s.price).toLocaleString('id-ID')}</span>
                                    </div>
                                    {s.admin_note && (
                                        <p className="mt-3 text-sm text-muted">Catatan admin: {s.admin_note}</p>
                                    )}
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    {canManage && s.status === 'requested' && !isPrivateSessionExpired(s) && ( // s.status sudah dibatasi di atas, sekarang s.status sudah berubah menjadi getDisplayStatus(s) jadi tidak perlu dicek lagi
                                        <>
                                            <button type="button" className={primary} onClick={() => handleStatus(s.id, 'approved')}>
                                                Approve
                                            </button>
                                            <button type="button" className={secondary} onClick={() => handleStatus(s.id, 'rejected')}>
                                                Reject
                                            </button>
                                        </>
                                    )}
                                    {canCancelPrivateSession(s, role, user?.id) && (
                                        <button type="button" className={secondary} onClick={() => setDialog({ type: 'cancel', session: s })}>
                                            Cancel
                                        </button>
                                    )}
                                    {canManage && (
                                        <button type="button" className={secondary} onClick={() => setDialog({ type: 'delete', session: s })}>
                                            Delete
                                        </button>
                                    )}
                                </div>
                            </article>
                        ))}
                </div>
            </section>

            <Modal show={dialog !== null} onClose={() => setDialog(null)} maxWidth="md">
                <div className="p-6 text-gray-900">
                    <h2 className="text-lg font-medium">
                        {dialog?.type === 'delete' ? 'Delete this session?' : 'Cancel this session?'}
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        {dialog?.type === 'delete'
                            ? 'The session will be permanently removed.'
                            : 'This session will be cancelled.'}
                    </p>
                    <div className="mt-6 flex justify-end gap-3">
                        <button
                            type="button"
                            className="rounded-md border border-gray-300 px-4 py-2 text-sm"
                            onClick={() => setDialog(null)}
                        >
                            Keep it
                        </button>
                        <button
                            type="button"
                            disabled={busy}
                            className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                            onClick={handleConfirm}
                        >
                            {dialog?.type === 'delete' ? 'Yes, delete' : 'Yes, cancel'}
                        </button>
                    </div>
                </div>
            </Modal>
        </PublicLayout>
    );
}