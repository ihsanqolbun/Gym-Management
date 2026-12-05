import { Head, Link } from '@inertiajs/react';
import { Clock, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { canCancelBooking, getDisplayBookingStatus } from '@/lib/booking';
import useAuth from '@/hooks/useAuth';
import AppLayout from '@/Layouts/AppLayout';
import { Eyebrow, primary, secondary } from '@/Layouts/PublicLayout'; 
import Modal from '@/Components/Modal';
import { DAY_LABEL } from '@/lib/publicLabels';
import type { Booking, PaginatedResponse } from '@/types';

const statusStyle: Record<Booking['status'] | 'missed', string> = { 
    booked: 'bg-info text-black',
    attended: 'bg-success text-black',
    cancelled: 'bg-muted text-black',
    missed: 'bg-warning text-black',
};

export default function Index() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [actionError, setActionError] = useState<string | null>(null);
    const [toCancel, setToCancel] = useState<Booking | null>(null);
    const [cancelling, setCancelling] = useState(false);
    const { role, isLoading: isAuthLoading } = useAuth();
    const [toDelete, setToDelete] = useState<Booking | null>(null);
    const [deleting, setDeleting] = useState(false); 

    useEffect(() => {
        api
            .get<PaginatedResponse<Booking>>('/bookings')
            .then((response) => setBookings(response.data.data))
            .catch(() => setError('Gagal memuat data booking.'))
            .finally(() => setIsLoading(false));
    }, []);

    async function handleCancel() {
        if (!toCancel) return;
        setCancelling(true);
        setActionError(null);
        const id = toCancel.id;
        try {
            await api.patch(`/bookings/${id}/cancel`);
            setBookings((prev) =>
                prev.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b)),
            );
        } catch (err: any) {
            setActionError(
                err.response?.status === 422
                    ? err.response.data.message
                    : 'Gagal membatalkan booking.',
            );
        } finally {
            setCancelling(false);
            setToCancel(null);
        }
    }

        // hanya staff yang melihat tombolnya, backend tetap menjaga lewat policy
    async function handleDelete() {
        if (!toDelete) return;
        setDeleting(true);
        setActionError(null);
        const id = toDelete.id;
        try {
            await api.delete(`/bookings/${id}`);
            setBookings((prev) => prev.filter((b) => b.id !== id));
        } catch {
            setActionError('Gagal menghapus booking.');
        } finally {
            setDeleting(false);
            setToDelete(null);
        }
    }
    const canManage = role === 'admin' || role === 'developer';

    const loading = isLoading || isAuthLoading;

    return (
        <AppLayout>
            <Head title="My Bookings" />
            <section>
            <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <Eyebrow>Your sessions</Eyebrow>
                        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">My Bookings</h1>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Link href="/schedule" className={secondary}>View schedule</Link>
                        {role !== 'owner' && (
                            <Link href="/booking/create" className={primary}>Book a class</Link>
                        )}
                    </div>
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
                            <h3 className="text-2xl">Unable to load bookings</h3>
                            <p className="mt-3 text-sm text-muted">{error}</p>
                        </div>
                    )}

                    {!loading && !error && bookings.length === 0 && (
                        <div role="status" className="rounded-lg border border-border bg-surface p-12 text-center">
                            <h3 className="text-2xl">No bookings yet</h3>
                            <p className="mt-3 text-sm text-muted">Pick a class from the schedule to get started.</p>
                            <Link href="/schedule" className={`${primary} mt-6`}>View schedule</Link>
                        </div>
                    )}

                    {!loading &&
                        !error &&
                        bookings.map((booking) => {
                            const cs = booking.class_schedule;
                            return (
                                <article
                                    key={booking.id}
                                    className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-surface p-6"
                                >
                                    <div>
                                        <div className="flex flex-wrap items-center gap-3">
                                            <h3 className="text-2xl font-medium">{cs?.class_name ?? 'Class'}</h3>
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${statusStyle[getDisplayBookingStatus(booking)]}`} // BERUBAH
                                                >
                                            {getDisplayBookingStatus(booking)}
                                            </span>
                                        </div>
                                        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                                            <span className="flex items-center gap-2">
                                                <Clock className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                                                {booking.booking_date.slice(0, 10)}
                                                {cs && ` · ${cs.start_time.slice(0, 5)} - ${cs.end_time.slice(0, 5)}`}
                                            </span>
                                            {cs?.location && (
                                                <span className="flex items-center gap-2">
                                                    <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                                                    {cs.location}
                                                </span>
                                            )}
                                            {cs && <span>{DAY_LABEL[cs.day_of_week]}</span>}
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-3"> 
                                        {canCancelBooking(booking, role) && (
                                            <button type="button" className={secondary} onClick={() => setToCancel(booking)}>
                                                Cancel
                                            </button>
                                        )}
                                        {canManage && (
                                            <button type="button" className={secondary} onClick={() => setToDelete(booking)}>
                                                Delete
                                            </button>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                </div>
            </section>

            <Modal show={toCancel !== null} onClose={() => setToCancel(null)} maxWidth="md">
                <div className="p-6 text-gray-900">
                    <h2 className="text-lg font-medium">Cancel this booking?</h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Cancellation is final. You cannot book the same class on the same date again.
                    </p>
                    <div className="mt-6 flex justify-end gap-3">
                        <button
                            type="button"
                            className="rounded-md border border-gray-300 px-4 py-2 text-sm"
                            onClick={() => setToCancel(null)}
                        >
                            Keep booking
                        </button>
                        <button
                            type="button"
                            disabled={cancelling}
                            className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                            onClick={handleCancel}
                        >
                            Yes, cancel
                        </button>
                    </div>
                </div>
            </Modal>

            <Modal show={toDelete !== null} onClose={() => setToDelete(null)} maxWidth="md">
                <div className="p-6 text-gray-900">
                    <h2 className="text-lg font-medium">Delete this booking?</h2>
                    <p className="mt-2 text-sm text-gray-600">
                        The record is permanently removed, including its attendance history. This cannot be undone.
                    </p>
                    <div className="mt-6 flex justify-end gap-3">
                        <button
                            type="button"
                            className="rounded-md border border-gray-300 px-4 py-2 text-sm"
                            onClick={() => setToDelete(null)}
                        >
                            Keep booking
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
        </AppLayout>
    );
}