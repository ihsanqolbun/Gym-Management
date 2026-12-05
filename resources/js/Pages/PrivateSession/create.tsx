import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import useAuth from '@/hooks/useAuth';
import AppLayout from '@/Layouts/AppLayout';
import { Eyebrow, primary, secondary } from '@/Layouts/PublicLayout';
import type { User } from '@/types';

// gaya input dipakai ulang di semua field
const field =
    'mt-2 block w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-cream focus:border-cream focus:outline-none';
const label = 'block text-xs font-semibold uppercase tracking-[.18em] text-muted';

export default function Create() {
    const { role, isLoading: isAuthLoading } = useAuth();
    const isMember = role === 'member';

    const [userId, setUserId] = useState('');
    const [sessionDate, setSessionDate] = useState('');
    const [startTime, setStartTime] = useState('');
    const [locationType, setLocationType] = useState('gym');
    const [address, setAddress] = useState('');
    const [members, setMembers] = useState<User[]>([]);
    const [errors, setErrors] = useState<Record<string, string[]>>({});
    const [formError, setFormError] = useState<string | null>(null); // BARU
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (role === 'admin' || role === 'developer') {
            api.get<{ data: User[] }>('/users').then((response) => setMembers(response.data.data));
        }
    }, [role]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setIsSubmitting(true);
        setErrors({});
        setFormError(null); // BARU

        try {
            await api.post('/private-sessions', {
                ...(isMember ? {} : { user_id: Number(userId) }),
                session_date: sessionDate,
                start_time: startTime,
                location_type: locationType,
                address: locationType === 'rumah' ? address : null,
            });
            router.visit('/private-sessions');
        } catch (err: any) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors ?? {});
                setFormError(err.response.data.message ?? null); // BARU
            } else {
                setFormError('Gagal menyimpan request.'); // BERUBAH: bukan alert()
            }
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <AppLayout>
            <Head title="Request Private Session" />
            <section className="mx-auto max-w-2xl">
                <Eyebrow>One-on-one training</Eyebrow>
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Request Private</h1>

                {isAuthLoading ? (
                    <div role="status" className="mt-9 h-64 animate-pulse rounded-lg border border-border bg-surface" />
                ) : (
                    <form onSubmit={handleSubmit} className="mt-9 space-y-6 rounded-lg border border-border bg-surface p-6 md:p-8">
                        {formError && (
                            <p role="alert" className="rounded-md border border-accent/50 bg-background px-4 py-3 text-sm">
                                {formError}
                            </p>
                        )}

                        {!isMember && (
                            <div>
                                <label htmlFor="user_id" className={label}>Member</label>
                                <select id="user_id" className={field} value={userId} onChange={(e) => setUserId(e.target.value)}>
                                    <option value="">-- Pilih Member --</option>
                                    {members.map((m) => (
                                        <option key={m.id} value={m.id}>{m.name}</option>
                                    ))}
                                </select>
                                {errors.user_id && <p className="mt-2 text-sm text-accent">{errors.user_id[0]}</p>}
                            </div>
                        )}

                        <div className="grid gap-6 md:grid-cols-2">
                            <div>
                                <label htmlFor="session_date" className={label}>Tanggal</label>
                                <input id="session_date" type="date" className={field} value={sessionDate} onChange={(e) => setSessionDate(e.target.value)} />
                                {errors.session_date && <p className="mt-2 text-sm text-accent">{errors.session_date[0]}</p>}
                            </div>
                            <div>
                                <label htmlFor="start_time" className={label}>Jam mulai</label>
                                <input id="start_time" type="time" className={field} value={startTime} onChange={(e) => setStartTime(e.target.value)} />
                                {errors.start_time && <p className="mt-2 text-sm text-accent">{errors.start_time[0]}</p>}
                            </div>
                        </div>

                        <div>
                            <label htmlFor="location_type" className={label}>Lokasi</label>
                            <select id="location_type" className={field} value={locationType} onChange={(e) => setLocationType(e.target.value)}>
                                <option value="gym">Gym</option>
                                <option value="rumah">Rumah</option>
                            </select>
                            {errors.location_type && <p className="mt-2 text-sm text-accent">{errors.location_type[0]}</p>}
                        </div>

                        {locationType === 'rumah' && (
                            <div>
                                <label htmlFor="address" className={label}>Alamat</label>
                                <input id="address" className={field} value={address} onChange={(e) => setAddress(e.target.value)} />
                                {errors.address && <p className="mt-2 text-sm text-accent">{errors.address[0]}</p>}
                            </div>
                        )}

                        <div className="flex flex-wrap gap-3 pt-2">
                            <button type="submit" disabled={isSubmitting} className={`${primary} disabled:opacity-50`}>
                                {isSubmitting ? 'Menyimpan...' : 'Kirim request'}
                            </button>
                            <Link href="/private-sessions" className={secondary}>Batal</Link>
                        </div>
                    </form>
                )}
            </section>
        </AppLayout>
    );
}