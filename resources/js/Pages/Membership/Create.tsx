import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useState, type FormEventHandler } from 'react';
import api from '@/lib/api';
import useAuth from '@/hooks/useAuth';
import PublicLayout, { Eyebrow, primary, secondary } from '@/Layouts/PublicLayout';
import { PACKAGE_LABEL } from '@/lib/publicLabels';
import type { User } from '@/types';

const field =
    'mt-2 block min-h-11 w-full rounded-md border border-border bg-background px-3 text-sm text-cream';

export default function Create() {
    const { role, isLoading: isAuthLoading } = useAuth();
    const isMember = role === 'member';
    const isStaff = role === 'admin' || role === 'developer';

    const [userId, setUserId] = useState('');
    const [pkg, setPkg] = useState('visit_1x');
    const [privateCategory, setPrivateCategory] = useState('');
    const [paymentStatus, setPaymentStatus] = useState('pending');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [status, setStatus] = useState('active');
    const [members, setMembers] = useState<User[]>([]);
    const [errors, setErrors] = useState<Record<string, string[]>>({});
    const [message, setMessage] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (isStaff) {
            api.get<{ data: User[] }>('/users').then((r) => setMembers(r.data.data));
        }
    }, [isStaff]);

    const handleSubmit: FormEventHandler = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrors({});
        setMessage(null);

        const payload = isMember
            ? { package: pkg }
            : {
                  user_id: Number(userId),
                  package: pkg,
                  private_category: privateCategory || null,
                  payment_status: paymentStatus,
                  start_date: startDate,
                  end_date: endDate,
                  status,
              };

        try {
            await api.post('/memberships', payload);
            router.visit('/memberships');
        } catch (err: any) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors ?? {});
                setMessage(err.response.data.message ?? null);
            } else {
                setMessage('Gagal menyimpan membership.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const fieldError = (name: string) =>
        errors[name]?.[0] && <p className="mt-2 text-sm text-[#ff827b]">{errors[name][0]}</p>;

    if (isAuthLoading) {
        return (
            <PublicLayout>
                <div role="status" className="mx-auto max-w-2xl px-5 py-14">Loading...</div>
            </PublicLayout>
        );
    }

    return (
        <PublicLayout>
            <Head title={isMember ? 'Buy membership' : 'Add membership'} />
            <section className="mx-auto max-w-2xl px-5 py-14 md:px-10">
                <Eyebrow>{isMember ? 'Your plan' : 'Members'}</Eyebrow>
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                    {isMember ? 'Buy membership' : 'Add membership'}
                </h1>

                {role === 'owner' && (
                    <p className="mt-8 rounded-md border border-border bg-surface px-4 py-3 text-sm text-muted">
                        Owner accounts are read-only and cannot create memberships.
                    </p>
                )}

                {role !== 'owner' && (
                    <form onSubmit={handleSubmit} className="mt-9 space-y-6 rounded-lg border border-border bg-surface p-6 md:p-8">
                        {isStaff && (
                            <div>
                                <label htmlFor="user_id" className="text-sm font-medium">Member</label>
                                <select id="user_id" value={userId} onChange={(e) => setUserId(e.target.value)} className={field} required>
                                    <option value="">Select a member</option>
                                    {members.map((m) => (
                                        <option key={m.id} value={m.id}>{m.name}</option>
                                    ))}
                                </select>
                                {fieldError('user_id')}
                            </div>
                        )}

                        <div>
                            <label htmlFor="package" className="text-sm font-medium">Package</label>
                            <select id="package" value={pkg} onChange={(e) => setPkg(e.target.value)} className={field}>
                                {Object.entries(PACKAGE_LABEL).map(([value, label]) => (
                                    <option key={value} value={value}>{label}</option>
                                ))}
                            </select>
                            {fieldError('package')}
                        </div>

                        {isMember && (
                            <p className="text-sm leading-6 text-muted">
                                The price is calculated automatically from your age category. The one-time
                                registration fee (Rp 75.000) applies only to your first membership. Your
                                membership stays pending until an admin confirms your payment.
                            </p>
                        )}

                        {isStaff && (
                            <>
                                <div>
                                    <label htmlFor="private_category" className="text-sm font-medium">Private (leave empty for regular)</label>
                                    <select id="private_category" value={privateCategory} onChange={(e) => setPrivateCategory(e.target.value)} className={field}>
                                        <option value="">Not private</option>
                                        <option value="private_siang">Private Siang</option>
                                        <option value="private_malam">Private Malam</option>
                                    </select>
                                    {fieldError('private_category')}
                                </div>
                                <div>
                                    <label htmlFor="payment_status" className="text-sm font-medium">Payment status</label>
                                    <select id="payment_status" value={paymentStatus} onChange={(e) => setPaymentStatus(e.target.value)} className={field}>
                                        <option value="pending">Pending</option>
                                        <option value="paid">Paid</option>
                                    </select>
                                    {fieldError('payment_status')}
                                </div>
                                <div className="grid gap-6 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="start_date" className="text-sm font-medium">Start date</label>
                                        <input id="start_date" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className={field} required />
                                        {fieldError('start_date')}
                                    </div>
                                    <div>
                                        <label htmlFor="end_date" className="text-sm font-medium">End date</label>
                                        <input id="end_date" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className={field} required />
                                        {fieldError('end_date')}
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="status" className="text-sm font-medium">Status</label>
                                    <select id="status" value={status} onChange={(e) => setStatus(e.target.value)} className={field}>
                                        <option value="active">Active</option>
                                        <option value="expired">Expired</option>
                                    </select>
                                    {fieldError('status')}
                                </div>
                            </>
                        )}

                        {message && Object.keys(errors).length === 0 && (
                            <p role="alert" className="text-sm text-[#ff827b]">{message}</p>
                        )}

                        <div className="flex flex-wrap gap-3">
                            <button type="submit" disabled={isSubmitting} className={`${primary} disabled:opacity-50`}>
                                {isSubmitting ? 'Saving...' : isMember ? 'Buy membership' : 'Save'}
                            </button>
                            <Link href="/memberships" className={secondary}>Back</Link>
                        </div>
                    </form>
                )}
            </section>
        </PublicLayout>
    );
}