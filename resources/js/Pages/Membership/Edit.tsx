import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import StaffLayout from '@/Layouts/StaffLayout';
import { Eyebrow, primary, secondary } from '@/Layouts/PublicLayout';
import { PACKAGE_LABEL } from '@/lib/publicLabels';
import type { Membership } from '@/types';

const field =
    'mt-2 block w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-cream focus:border-cream focus:outline-none';
const label = 'block text-xs font-semibold uppercase tracking-[.18em] text-muted';

interface EditProps {
    membershipId: number;
}

export default function Edit({ membershipId }: EditProps) {
    const [paymentStatus, setPaymentStatus] = useState('pending');
    const [endDate, setEndDate] = useState('');
    const [status, setStatus] = useState('active');
    const [summary, setSummary] = useState('');
    const [errors, setErrors] = useState<Record<string, string[]>>({});
    const [formError, setFormError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        api
            .get<{ data: Membership }>(`/memberships/${membershipId}`)
            .then((response) => {
                const m = response.data.data;
                setPaymentStatus(m.payment_status);
                setEndDate(m.end_date.slice(0, 10));
                setStatus(m.status);
                setSummary(
                    `${m.user?.name ?? 'Unknown'} · ${m.package ? PACKAGE_LABEL[m.package] : m.type} · Rp ${Number(m.price).toLocaleString('id-ID')}`,
                );
            })
            .catch(() => setFormError('Gagal memuat data membership.'))
            .finally(() => setIsLoading(false));
    }, [membershipId]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setIsSubmitting(true);
        setErrors({});
        setFormError(null);

        try {
            await api.put(`/memberships/${membershipId}`, {
                payment_status: paymentStatus,
                end_date: endDate,
                status,
            });
            router.visit('/memberships');
        } catch (err: any) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors ?? {});
                setFormError(err.response.data.message ?? null);
            } else {
                setFormError('Gagal menyimpan perubahan.');
            }
        } finally {
            setIsSubmitting(false);
        }
    }

    const err = (key: string) =>
        errors[key] && <p className="mt-2 text-sm text-accent">{errors[key][0]}</p>;

    return (
        <StaffLayout>
            <Head title="Edit Membership" />
            <div className="mx-auto max-w-2xl">
                <Eyebrow>Members</Eyebrow>
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Edit Membership</h1>
                {summary && <p className="mt-3 text-sm text-muted">{summary}</p>}

                {isLoading ? (
                    <div role="status" className="mt-9 h-72 animate-pulse rounded-lg border border-border bg-surface" />
                ) : (
                    <form onSubmit={handleSubmit} className="mt-9 space-y-6 rounded-lg border border-border bg-surface p-6 md:p-8">
                        {formError && (
                            <p role="alert" className="rounded-md border border-accent/50 bg-background px-4 py-3 text-sm">
                                {formError}
                            </p>
                        )}

                        <div>
                            <label htmlFor="payment_status" className={label}>Status pembayaran</label>
                            <select id="payment_status" className={field} value={paymentStatus} onChange={(e) => setPaymentStatus(e.target.value)}>
                                <option value="pending">Pending</option>
                                <option value="paid">Paid</option>
                            </select>
                            {err('payment_status')}
                        </div>

                        <div>
                            <label htmlFor="end_date" className={label}>Tanggal selesai</label>
                            <input id="end_date" type="date" className={field} value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                            {err('end_date')}
                        </div>

                        <div>
                            <label htmlFor="status" className={label}>Status</label>
                            <select id="status" className={field} value={status} onChange={(e) => setStatus(e.target.value)}>
                                <option value="active">Active</option>
                                <option value="expired">Expired</option>
                            </select>
                            {err('status')}
                        </div>

                        <div className="flex flex-wrap gap-3 pt-2">
                            <button type="submit" disabled={isSubmitting} className={`${primary} disabled:opacity-50`}>
                                {isSubmitting ? 'Menyimpan...' : 'Update'}
                            </button>
                            <Link href="/memberships" className={secondary}>Batal</Link>
                        </div>
                    </form>
                )}
            </div>
        </StaffLayout>
    );
}