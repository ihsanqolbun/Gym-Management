import { Head } from '@inertiajs/react';
import { Clock, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import Reveal from '@/Components/Reveal';
import PublicLayout, { Eyebrow, secondary } from '@/Layouts/PublicLayout';
import { DAY_LABEL, DAY_ORDER, LEVEL_LABEL } from '@/lib/publicLabels';
import type { PublicClassSchedule } from '@/types';

type LoadState = 'loading' | 'ready' | 'error';

const levelStyle: Record<string, string> = {
    beginner: 'border-success/35 text-[#72d698]',
    intermediate: 'border-warning/35 text-[#e9b94e]',
    advanced: 'border-accent/50 text-[#ff827b]',
};

function ClassCard({ c }: { c: PublicClassSchedule }) {
    return (
        <article className="reveal-card flex h-full flex-col rounded-lg border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cream/50">
            <div className="mb-4 flex items-center justify-between gap-2">
                <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${levelStyle[c.level]}`}>
                    {LEVEL_LABEL[c.level]}
                </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted">
                <Clock aria-hidden="true" size={16} strokeWidth={1.75} />
                <span className="text-cream">{c.start_time} – {c.end_time}</span>
            </div>
            <h4 className="mb-6 mt-3 text-2xl font-medium">{c.class_name}</h4>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-sm text-muted">
                <span className="flex items-center gap-2">
                    <MapPin aria-hidden="true" size={16} strokeWidth={1.75} />
                    {c.location ?? '-'}
                </span>
                {c.coach_name && <span>Coach: {c.coach_name}</span>}
            </div>
        </article>
    );
}

export default function Schedule() {
    const [items, setItems] = useState<PublicClassSchedule[]>([]);
    const [state, setState] = useState<LoadState>('loading');
    const [day, setDay] = useState('all');
    const [level, setLevel] = useState('all');

    const load = () => {
        setState('loading');
        api
            .get<{ data: PublicClassSchedule[] }>('/public/class-schedules')
            .then((r) => {
                setItems(r.data.data);
                setState('ready');
            })
            .catch(() => setState('error'));
    };

    useEffect(load, []);

    const filtered = items.filter(
        (c) => (day === 'all' || c.day_of_week === day) && (level === 'all' || c.level === level),
    );
    const visibleDays = DAY_ORDER.filter((d) => day === 'all' || d === day);
    const filterBtn = (active: boolean) =>
        `reveal-card min-h-11 rounded-md border px-4 text-sm transition-colors ${
            active ? 'border-cream bg-cream text-background' : 'border-border text-muted hover:text-cream hover:-translate-y-0.5'
        }`;

    return (
        <PublicLayout>
            <Head title="Schedule" />
            <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
                <Eyebrow className="opacity-0 animate-fade-up">Show up. Put in the work.</Eyebrow>
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl opacity-0 animate-fade-up">Class schedule</h1>

                <div role="group" aria-label="Filter by day" className="my-8 flex flex-wrap gap-2 border-b border-border pb-4">
                    <button className={filterBtn(day === 'all')} onClick={() => setDay('all')}>All week</button>
                    {DAY_ORDER.map((d) => (
                        <button key={d} className={filterBtn(day === d)} onClick={() => setDay(d)}>
                            {DAY_LABEL[d]}
                        </button>
                    ))}
                </div>

                <div role="group" aria-label="Filter by level" className="mb-8 flex flex-wrap items-center gap-2">
                    <span className="mr-2 text-sm text-muted">Training level</span>
                    {['all', 'beginner', 'intermediate', 'advanced'].map((l) => (
                        <button key={l} className={filterBtn(level === l)} onClick={() => setLevel(l)}>
                            {l === 'all' ? 'All' : LEVEL_LABEL[l]}
                        </button>
                    ))}
                </div>

                {state === 'loading' && (
                    <div role="status" className="grid gap-5 md:grid-cols-3">
                        {[1, 2, 3].map((n) => (
                            <div key={n} className="h-40 skeleton-shimmer rounded-lg border border-border bg-surface" />
                        ))}
                    </div>
                )}

{state === 'error' && (
                    <div role="status" className="rounded-lg border border-border bg-surface p-12 text-center">
                        <h3 className="text-2xl">Unable to load classes</h3>
                        <p className="mt-3 text-sm text-muted">Something went wrong. Please try again.</p>
                        <button className={`${secondary} mt-6 group active:scale-[0.98] transition-transform`} onClick={load}>
                            <span className="group-hover:text-black">Retry</span>
                        </button>
                    </div>
                )}

                {state === 'ready' && filtered.length === 0 && (
                    <div role="status" className="rounded-lg border border-border bg-surface p-12 text-center">
                        <h3 className="text-2xl">No classes scheduled yet</h3>
                        <p className="mt-3 text-sm text-muted">Check back soon or get in touch with our team.</p>
                    </div>
                )}

                {state === 'ready' && filtered.length > 0 && (
                    <div className="space-y-9">
                        {visibleDays.map((d) => {
                            const dayClasses = filtered.filter((c) => c.day_of_week === d);
                            if (dayClasses.length === 0) {
                                return (
                                    <div key={d} className="flex items-center gap-4 py-2.5 text-sm text-muted">
                                        <span>{DAY_LABEL[d]}</span>
                                        <span>No classes</span>
                                        <div className="h-px flex-1 bg-border" />
                                    </div>
                                );
                            }
                            return (
                                <section key={d} aria-label={`${DAY_LABEL[d]} classes`}>
                                    <div className="mb-4 flex items-center gap-4">
                                        <h3 className="text-xl">{DAY_LABEL[d]}</h3>
                                        <span className="text-sm text-muted">
                                            {dayClasses.length} {dayClasses.length === 1 ? 'class' : 'classes'}
                                        </span>
                                        <div className="h-px flex-1 bg-border" />
                                    </div>
                                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                                        {dayClasses.map((c, i) => (
                                            <Reveal key={c.id} delay={i * 80} threshold={0.05}>
                                                <ClassCard c={c} />
                                            </Reveal>
                                        ))}
                                    </div>
                                </section>
                            );
                        })}
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}