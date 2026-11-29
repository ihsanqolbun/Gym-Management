import { Head, Link } from '@inertiajs/react';
import PublicLayout, { Eyebrow } from '@/Layouts/PublicLayout';


const socials = [
    { label: 'WhatsApp', href: '+62 895 404 444 444' },
    { label: 'Instagram', href: 'htpps' },
    { label: 'YouTube', href: 'https' },
];

export default function Contact() {
    return (
        <PublicLayout>
            <Head title="Contact" />
            <section className="mx-auto max-w-7xl px-5 py-14 md:px-10">
                <Eyebrow>Find your corner</Eyebrow>
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Contact</h1>
                <p className="mt-4 text-muted">Come for the training. Stay for the community.</p>

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                    <div className="rounded-lg border border-border bg-surface p-7 md:p-9">
                        <h3 className="text-2xl">Visit the gym</h3>
                        <p className="mt-6 text-sm leading-7 text-muted">
                            Muay Thai Gym<br />
                            Jl. Training No. 01<br />
                            Your City, Indonesia<br />
                            <span className="text-xs">Address placeholder, location to be confirmed.</span>
                        </p>

                        <h3 className="mt-9 text-2xl">Opening hours</h3>
                        <p className="mt-3 text-sm leading-6 text-muted">
                            Opening hours will be announced soon. Check the class schedule for current session times.
                        </p>
                        <Link href="/schedule" className="mt-3 inline-flex min-h-11 items-center gap-3 text-sm font-semibold">
                            View class schedule →
                        </Link>

                        <div className="mt-6 flex flex-wrap gap-3">
                            {socials.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    className="flex min-h-11 items-center rounded-md border border-border px-4 py-2 text-sm hover:border-cream"
                                >
                                    {s.label}
                                </a>
                            ))}
                        </div>
                        <p className="mt-3 text-xs text-muted">Social links are placeholders until gym details are provided.</p>
                    </div>

                    <div className="flex min-h-[360px] flex-col items-center justify-center rounded-lg border border-border bg-surface p-8 text-center">
                        <h3 className="text-2xl">Meet us at the gym</h3>
                        <p className="mt-3 text-sm text-muted">
                            Map placeholder<br />Exact location coming soon.
                        </p>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}