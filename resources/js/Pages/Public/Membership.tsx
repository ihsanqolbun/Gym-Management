import { Head, Link, usePage } from '@inertiajs/react';
import { joinHref } from '@/lib/joinLink';
import { ArrowRight, Check, Info } from 'lucide-react';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import Reveal from '@/Components/Reveal';
import PublicLayout, { Eyebrow, secondary } from '@/Layouts/PublicLayout';
import { rupiah } from '@/lib/publicLabels';
import type { PageProps, PublicPricelist } from '@/types';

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

const cardButton =
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-cream px-6 py-3 text-sm font-bold uppercase tracking-wide text-cream transition active:scale-[0.98] group-hover:bg-cream group-hover:text-background group-focus-within:bg-cream group-focus-within:text-background';

export default function Membership() {
    const [data, setData] = useState<PublicPricelist | null>(null);
    const [state, setState] = useState<LoadState>('loading');
    const { auth } = usePage<PageProps>().props;
    const join = joinHref(auth.user); 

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
            <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <Eyebrow className="opacity-0 animate-fade-up">Invest in yourself</Eyebrow>
                        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl opacity-0 animate-fade-up">Membership</h1>
                        <p className="mt-4 text-sm text-muted opacity-0 animate-fade-up">No shortcuts. No egos. Just a plan that works for you.</p>
                    </div>
                    {data && (
                        <div className="shrink-0 self-start rounded-md border border-border bg-surface px-5 py-4 text-sm md:self-end">
                            <span className="flex items-center gap-2 text-muted">
                                <Info aria-hidden="true" size={16} strokeWidth={1.75} />
                                One-time registration fee
                            </span>
                            <strong className="mt-1 block text-cream">{rupiah(data.register_fee)}</strong>
                            <span className="mt-1 block text-xs text-muted">For all ages, new members only.</span>
                        </div>
                    )}
                </div>

                <div className="mt-10">
                    {state === 'loading' && (
                        <div role="status" className="grid gap-5 md:grid-cols-3">
                            {[1, 2, 3].map((n) => (
                                <div key={n} className="h-72 skeleton-shimmer rounded-lg border border-border bg-surface" />
                            ))}
                        </div>
                    )}

                    {state === 'error' && (
                        <div role="status" className="rounded-lg border border-border bg-surface p-12 text-center">
                            <h3 className="text-2xl">Unable to load memberships</h3>
                            <p className="mt-3 text-sm text-muted">Something went wrong. Please try again.</p>
                            <button className={`${secondary} mt-6 group active:scale-[0.98] transition-transform`} onClick={load}>
                                <span className="group-hover:text-black">Retry</span>
                            </button>
                        </div>
                    )}

                    {state === 'ready' && data && (
                        <>
                            <div className="grid gap-5 md:grid-cols-3">
                                {categories.map((c, i) => (
                                    <Reveal key={c.key} delay={i * 80} threshold={0.1}>
                                        <article className="group reveal-card flex h-full flex-col rounded-lg border border-border bg-surface p-6 transition-all duration-300 hover:border-cream/50 hover:-translate-y-1 focus-within:border-cream/50 focus-within:-translate-y-1 lg:p-8">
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
                                                            <span className="flex items-center gap-2">
                                                                <Check aria-hidden="true" size={16} strokeWidth={1.75} className="text-cream" />
                                                                {p.label}
                                                            </span>
                                                            {i === 2 && j === 2 && (
                                                                <span className="mt-2 block w-fit rounded bg-accent px-2 py-1 text-[12px] font-bold uppercase tracking-wider text-white">
                                                                    Best value
                                                                </span>
                                                            )}
                                                        </div>
                                                        <span className="text-lg font-semibold tracking-tight text-cream">{rupiah(data.prices[c.key][p.key])}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            <Link href={join} className={`${cardButton} mt-6 w-full`}>
                                                Join today
                                                <ArrowRight aria-hidden="true" size={20} strokeWidth={1.75} />
                                            </Link>
                                        </article>
                                    </Reveal>
                                ))}
                            </div>

                            <div className="mb-6 mt-14 flex items-center gap-4">
                                <h3 className="shrink-0 text-2xl font-medium">Private training</h3>
                                <div className="h-px w-full bg-border" />
                                <span className="hidden shrink-0 text-sm text-muted sm:block">Your goals. Your pace.</span>
                            </div>

                            <div className="grid gap-5 md:grid-cols-2">
                                {privates.map((p, index) => (
                                    <Reveal key={p.key} delay={index * 80} threshold={0.1}>
                                        <article className="group reveal-card flex h-full flex-col rounded-lg border border-border bg-surface p-6 transition-all duration-300 hover:border-cream/50 hover:-translate-y-1 focus-within:border-cream/50 focus-within:-translate-y-1 lg:p-8">
                                            <h4 className="text-2xl font-medium">{p.name}</h4>
                                            <p className="mt-1 text-sm text-muted">{p.description} · One-on-one coaching</p>
                                            <div className="mt-6 grid grid-cols-2">
                                                <div className="border-r border-border pr-6">
                                                    <p className="text-sm text-muted">Visit 1x</p>
                                                    <p className="mt-2 text-xl font-semibold text-cream">{rupiah(data.prices[p.key].visit_1x)}</p>
                                                </div>
                                                <div className="pl-6">
                                                    <p className="text-sm text-muted">Visit 10x</p>
                                                    <p className="mt-2 text-xl font-semibold text-cream">{rupiah(data.prices[p.key].visit_10x)}</p>
                                                </div>
                                            </div>
                                            <Link href="/private-sessions/create" className={`${cardButton} mt-7 w-full`}>
                                                Book private session
                                                <ArrowRight aria-hidden="true" size={20} strokeWidth={1.75} />
                                            </Link>
                                        </article>
                                    </Reveal>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
