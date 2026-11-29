import { Head, Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import CoachCard from '@/Components/CoachCard';
import { coaches } from '@/data/coaches';
import PublicLayout, { Eyebrow, primary, secondary } from '@/Layouts/PublicLayout';
import { DAY_LABEL, DAY_ORDER, LEVEL_LABEL } from '@/lib/publicLabels';
import type { PublicClassSchedule } from '@/types';

export default function Welcome() {
    const [schedules, setSchedules] = useState<PublicClassSchedule[]>([]);

    useEffect(() => {
        api
            .get<{ data: PublicClassSchedule[] }>('/public/class-schedules')
            .then((r) => setSchedules(r.data.data))
            .catch(() => setSchedules([]));
    }, []);

    // 3 kelas pertama berdasarkan urutan hari lalu jam
    const teaser = [...schedules]
        .sort(
            (a, b) =>
                DAY_ORDER.indexOf(a.day_of_week) - DAY_ORDER.indexOf(b.day_of_week) ||
                a.start_time.localeCompare(b.start_time),
        )
        .slice(0, 3);

    return (
        <PublicLayout hasHero>
            <Head title="Train. Evolve. Fight." />

            <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24">
                <img
                    src="/images/muay-thai-hero.png"
                    alt="Muay Thai athletes practicing kicks in a dark boxing ring"
                    className="absolute inset-0 -z-30 h-full w-full object-cover object-[62%_center] md:object-center"
                />
                <div className="absolute inset-0 -z-20 bg-gradient-to-r from-black/90 via-black/45 to-black/10" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-transparent to-black/20" />

                <div className="mx-auto w-full max-w-7xl px-5 pb-28 pt-14 md:px-10">
                    <Eyebrow>More than a gym. A fighter’s mindset.</Eyebrow>
                    <h1 className="mt-7 text-[76px] font-bold leading-[.99] tracking-[-.045em] sm:text-8xl lg:text-[112px]">
                        TRAIN.<br />EVOLVE.<br />
                        <span className="text-accent">FIGHT.</span>
                    </h1>
                    <p className="mt-7 max-w-[23.5rem] text-base leading-7 text-cream/85">
                        Muay Thai training for every level. Push your limits and grow stronger every day.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link className={primary} href="/register">Join today →</Link>
                        <Link className={secondary} href="/membership">View membership</Link>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
                <Eyebrow>Find your rhythm</Eyebrow>
                <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">Your next move</h2>

                <div className="mt-9 grid gap-5 md:grid-cols-3">
                    <article className="flex flex-col rounded-lg border border-border bg-surface p-6 lg:p-8">
                        <span className="text-sm text-muted">01 / SHOW UP</span>
                        <h3 className="mt-4 text-3xl">Class schedule</h3>
                        <div className="my-6 space-y-4">
                            {teaser.length === 0 && (
                                <p className="text-sm text-muted">No classes scheduled yet</p>
                            )}
                            {teaser.map((c) => (
                                <div className="flex justify-between gap-3 border-b border-border pb-3 text-sm" key={c.id}>
                                    <div>
                                        {c.class_name}
                                        <span className="mt-1 block text-muted">
                                            {DAY_LABEL[c.day_of_week]} · {LEVEL_LABEL[c.level]}
                                        </span>
                                    </div>
                                    <span className="shrink-0 text-muted">{c.start_time}</span>
                                </div>
                            ))}
                        </div>
                        <Link className="mt-auto flex min-h-11 items-center justify-between text-sm font-semibold" href="/schedule">
                            See full schedule <span aria-hidden="true">→</span>
                        </Link>
                    </article>

                    <article className="flex flex-col rounded-lg border border-border bg-surface p-6 lg:p-8">
                        <span className="text-sm text-muted">02 / COMMIT TO YOU</span>
                        <h3 className="mt-4 text-3xl">Membership</h3>
                        <p className="mt-6 text-sm text-muted">Flexible plans. Serious progress.</p>
                        <p className="mt-4 text-sm">
                            from <strong className="block font-heading text-5xl font-medium">Rp 15.000</strong>
                            <span className="mt-2 block text-muted">per visit</span>
                        </p>
                        <Link className="mt-auto flex min-h-11 items-center justify-between pt-8 text-sm font-semibold" href="/membership">
                            Explore membership <span aria-hidden="true">→</span>
                        </Link>
                    </article>

                    <article className="flex flex-col rounded-lg border border-border bg-surface p-6 lg:p-8">
                        <span className="text-sm text-muted">03 / STEP INTO THE RING</span>
                        <h3 className="mt-4 text-3xl">Join</h3>
                        <p className="mt-6 text-sm leading-6 text-muted">
                            Every fighter starts somewhere. Your first session is the beginning of something stronger.
                        </p>
                        <p className="my-6 text-sm text-muted">
                            One-time registration
                            <strong className="mt-2 block text-2xl text-cream">Rp 75.000</strong>
                        </p>
                        <Link href="/register" className={`${primary} mt-auto`}>Join today →</Link>
                    </article>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-5 pb-20 md:px-10 md:pb-24">
                <div className="flex flex-wrap items-end justify-between gap-5">
                    <div>
                        <Eyebrow>In your corner</Eyebrow>
                        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Meet the Coaches</h2>
                    </div>
                    <Link href="/team" className="inline-flex min-h-11 items-center gap-4 text-sm font-semibold">
                        See all coaches <span aria-hidden="true">→</span>
                    </Link>
                </div>
                <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
                    {coaches.map((c) => (
                        <CoachCard key={c.id} coach={c} />
                    ))}
                </div>
            </section>

            <section className="border-y border-border bg-surface">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 py-16 md:flex-row md:items-center md:px-10">
                    <div>
                        <Eyebrow>Your first round starts here</Eyebrow>
                        <h2 className="text-4xl font-semibold md:text-5xl">
                            Walk in with a goal.<br />
                            <span className="text-muted">Walk out stronger.</span>
                        </h2>
                    </div>
                    <Link href="/register" className={`${primary} self-start md:self-center`}>
                        Let’s get to work →
                    </Link>
                </div>
            </section>
        </PublicLayout>
    );
}