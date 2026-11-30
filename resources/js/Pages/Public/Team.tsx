import { Head } from '@inertiajs/react';
import CoachCard from '@/Components/CoachCard';
import Reveal from '@/Components/Reveal';
import { coaches } from '@/data/coaches';
import PublicLayout, { Eyebrow } from '@/Layouts/PublicLayout';

export default function Team() {
    return (
        <PublicLayout>
            <Head title="Coaches" />
            <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
                <Eyebrow className="opacity-0 animate-fade-up">In your corner</Eyebrow>
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl opacity-0 animate-fade-up">Coaches</h1>
                <p className="mt-4 max-w-xl text-sm leading-6 text-muted opacity-0 animate-fade-up">
                    Technique, discipline, and support. Meet the people helping you find your next level.
                </p>
                <Reveal delay={80}>
                    <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
                        {coaches.map((c) => (
                            <Reveal key={c.id} delay={coaches.indexOf(c) * 80} threshold={0.05}>
                                <CoachCard coach={c} />
                            </Reveal>
                        ))}
                    </div>
                </Reveal>
            </section>
        </PublicLayout>
    );
}