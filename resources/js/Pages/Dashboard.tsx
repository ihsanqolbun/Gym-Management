import { Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import StaffLayout from '@/Layouts/StaffLayout';
import { Eyebrow } from '@/Layouts/PublicLayout';
import type { StaffDashboard } from '@/types';

export default function Dashboard() {
    const [data, setData] = useState<StaffDashboard | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        api
            .get<{ data: StaffDashboard }>('/dashboard')
            .then((response) => setData(response.data.data))
            .catch(() => setError('Gagal memuat data dashboard.'))
            .finally(() => setIsLoading(false));
    }, []);

    // kartu angka: label + nilai, dibuat dari array supaya tidak copy-paste tiga kali
    const stats = data
        ? [
              { label: 'Active memberships', value: data.active_memberships },
              { label: 'Pending payments', value: data.pending_payments },
              { label: 'Pending private sessions', value: data.pending_private_sessions },
          ]
        : [];

    return (
        <StaffLayout>
            <Head title="Dashboard" />
            <Eyebrow>Overview</Eyebrow>
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Dashboard</h1>
            {data && <p className="mt-2 text-sm text-muted">{data.date}</p>}

            {isLoading && (
                <div role="status" className="mt-9 grid gap-5 md:grid-cols-3">
                    {[1, 2, 3].map((n) => (
                        <div key={n} className="h-28 animate-pulse rounded-lg border border-border bg-surface" />
                    ))}
                </div>
            )}

            {!isLoading && error && (
                <div role="status" className="mt-9 rounded-lg border border-border bg-surface p-12 text-center">
                    <h3 className="text-2xl">Unable to load dashboard</h3>
                    <p className="mt-3 text-sm text-muted">{error}</p>
                </div>
            )}

            {data && (
                <>
                    <div className="mt-9 grid gap-5 md:grid-cols-3">
                        {stats.map((s) => (
                            <div key={s.label} className="rounded-lg border border-border bg-surface p-6">
                                <p className="text-sm text-muted">{s.label}</p>
                                <p className="mt-3 font-heading text-5xl font-medium">{s.value}</p>
                            </div>
                        ))}
                    </div>

                    <h2 className="mt-12 text-2xl font-medium">Classes today</h2>
                    <div className="mt-4 overflow-x-auto rounded-lg border border-border bg-surface">
                        {data.classes_today.length === 0 ? (
                            <p className="p-8 text-center text-sm text-muted">No classes scheduled today.</p>
                        ) : (
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-border text-xs uppercase tracking-widest text-muted">
                                    <tr>
                                        <th className="px-5 py-4 font-semibold">Class</th>
                                        <th className="px-5 py-4 font-semibold">Time</th>
                                        <th className="px-5 py-4 font-semibold">Coach</th>
                                        <th className="px-5 py-4 font-semibold">Slots left</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.classes_today.map((c) => (
                                        <tr key={c.id} className="border-b border-border last:border-0">
                                            <td className="px-5 py-4 font-medium">{c.class_name}</td>
                                            <td className="px-5 py-4 text-muted">
                                                {c.start_time} - {c.end_time}
                                            </td>
                                            <td className="px-5 py-4 text-muted">{c.coach ?? '-'}</td>
                                            <td className="px-5 py-4">
                                                {c.available_slots} / {c.capacity}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </>
            )}
        </StaffLayout>
    );
}