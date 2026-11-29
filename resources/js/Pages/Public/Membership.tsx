import { Head, Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import PublicLayout, { Eyebrow, primary, secondary } from '@/Layouts/PublicLayout';
import { rupiah } from '@/lib/publicLabels';
import type { PublicPricelist } from '@/types';

type LoadState = 'loading' | 'ready' | 'error';

const categories = [
    { key: 'pelajar', name: 'Pelajar', age: '17 years & under' },
    { key: 'reguler', name: 'Reguler', age: '18–24 years' },
    { key: 'dewasa', name: 'Dewasa', age: '25 years & above' },
];

const privates = [
    { key: 'private_siang', name: 'Private Siang', description: 'Daytime sessions' },
    { key: 'private_malam', name: 'Private Malam', description: 'Evening sessions' },
];

const packages = [
    { key: 'visit_1x', label: 'Visit 1x' },
    { key: 'visit_10x', label: 'Visit 10x' },
    { key: 'all_day_month', label: 'All Day Month' },
];

export default function Membership() {
    const [data, setData] = useState<PublicPricelist | null>(null);
    const [state, setState] = useState<LoadState>('loading');

    const load = () => {
        setState('loading');
        api
            .get<{ data: PublicPricelist }>('/public/pricelist')
            .then((r) => {
                setData(r.data.data);
                setState('ready');
            })
            .catch(() => setState('error'));
    };

    useEffect(load, []);

    return (
        <PublicLayout>
            <Head title="Membership" />
            <section className="mx-auto max-w-7xl px-5 py-14 md:px-10">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <Eyebrow>Invest in yourself</Eyebrow>
                        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Membership</h1>
                        <p className="mt-4 text-sm text-muted">No shortcuts. No egos. Just a plan that works for you.</p>
                    </div>
                    {data && (
                        <div className="rounded-md border border-border bg-surface px-5 py-4 text-sm">
                            One-time registration fee{' '}
                            <strong className="ml-1 text-cream">{rupiah(data.register_fee)}</strong>
                        </div>
                    )}
                </div>

                <div className="mt-10">
                    {state === 'loading' && (
                        <div role="status" className="grid gap-5 md:grid-cols-3">
                            {[1, 2, 3].map((n) => (
                                <div key={n} className="h-72 animate-pulse rounded-lg border border-border bg-surface" />
                            ))}
                        </div>
                    )}

                    {state === 'error' && (
                        <div role="status" className="rounded-lg border border-border bg-surface p-12 text-center">
                            <h3 className="text-2xl">Unable to load memberships</h3>
                            <p className="mt-3 text-sm text-muted">Something went wrong. Please try again.</p>
                            <button className={`${secondary} mt-6`} onClick={load}>Retry</button>
                        </div>
                    )}

                    {state === 'ready' && data && (
                        <>
                            <div className="grid gap-5 md:grid-cols-3">
                                {categories.map((c, i) => (
                                    <article
                                        key={c.key}
                                        className={`rounded-lg border bg-surface p-6 lg:p-8 ${i === 2 ? 'border-muted' : 'border-border'}`}
                                    >
                                        <div className="mb-7 flex items-start justify-between">
                                            <div>
                                                <h3 className="text-3xl font-medium">{c.name}</h3>
                                                <p className="mt-2 text-sm text-muted">{c.age}</p>
                                            </div>
                                            <span className="font-heading text-sm text-muted">0{i + 1}</span>
                                        </div>
                                        <div>
                                            {packages.map((p, j) => (
                                                <div
                                                    key={p.key}
                                                    className={`flex flex-wrap items-center justify-between gap-2 py-5 ${j < 2 ? 'border-b border-border' : ''}`}
                                                >
                                                    <div className="text-sm text-muted">
                                                        {p.label}
                                                        {i === 2 && j === 2 && (
                                                            <span className="mt-2 block w-fit rounded bg-accent px-2 py-1 text-[12px] font-bold uppercase tracking-wider text-white">
                                                                Best value
                                                            </span>
                                                        )}
                                                    </div>
                                                    <span className="text-lg font-semibold tracking-tight">
                                                        {rupiah(data.prices[c.key][p.key])}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                        <Link href="/register" className={`${i === 2 ? primary : secondary} mt-6 w-full`}>
                                            Join today →
                                        </Link>
                                    </article>
                                ))}
                            </div>

                            <div className="mb-6 mt-14 flex items-center gap-4">
                                <h3 className="shrink-0 text-2xl font-medium">Private training</h3>
                                <div className="h-px w-full bg-border" />
                                <span className="hidden shrink-0 text-sm text-muted sm:block">Your goals. Your pace.</span>
                            </div>

                            <div className="grid gap-5 md:grid-cols-2">
                                {privates.map((p) => (
                                    <article key={p.key} className="rounded-lg border border-border bg-surface p-6 lg:p-8">
                                        <h4 className="text-2xl font-medium">{p.name}</h4>
                                        <p className="mt-1 text-sm text-muted">{p.description} · One-on-one coaching</p>
                                        <div className="mt-6 grid grid-cols-2 divide-x divide-border">
                                            <div>
                                                <p className="text-sm text-muted">Visit 1x</p>
                                                <p className="mt-2 text-xl font-semibold">{rupiah(data.prices[p.key].visit_1x)}</p>
                                            </div>
                                            <div className="pl-6">
                                                <p className="text-sm text-muted">Visit 10x</p>
                                                <p className="mt-2 text-xl font-semibold">{rupiah(data.prices[p.key].visit_10x)}</p>
                                            </div>
                                        </div>
                                        <Link href="/private-sessions/create" className={`${secondary} mt-7 w-full`}>
                                            Book private session →
                                        </Link>
                                    </article>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}