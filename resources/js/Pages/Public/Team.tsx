import { Head } from '@inertiajs/react';
import CoachCard from '@/Components/CoachCard';
import { coaches } from '@/data/coaches';
import PublicLayout, { Eyebrow } from '@/Layouts/PublicLayout';

export default function Team() {
    return (
        <PublicLayout>
            <Head title="Coaches" />
            <section className="mx-auto max-w-7xl px-5 py-14 md:px-10">
                <Eyebrow>In your corner</Eyebrow>
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Coaches</h1>
                <p className="mt-4 max-w-xl text-sm leading-6 text-muted">
                    Technique, discipline, and support. Meet the people helping you find your next level.
                </p>
                <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
                    {coaches.map((c) => (
                        <CoachCard key={c.id} coach={c} />
                    ))}
                </div>
            </section>
        </PublicLayout>
    );
}