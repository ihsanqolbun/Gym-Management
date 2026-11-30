import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Camera, Clock, MapPin, MessageCircle, Play, type LucideIcon } from 'lucide-react';
import Reveal from '@/Components/Reveal';
import PublicLayout, { Eyebrow } from '@/Layouts/PublicLayout';

const socials: { label: string; href: string; icon: LucideIcon }[] = [
    { label: 'WhatsApp', href: '+62 895 404 444 444', icon: MessageCircle },
    { label: 'Instagram', href: 'htpps', icon: Camera },
    { label: 'YouTube', href: 'https', icon: Play },
];

export default function Contact() {
    return (
        <PublicLayout>
            <Head title="Contact" />
            <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
                <Eyebrow className="opacity-0 animate-fade-up">Find your corner</Eyebrow>
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl opacity-0 animate-fade-up">Contact</h1>
                <p className="mt-4 text-muted opacity-0 animate-fade-up">Come for the training. Stay for the community.</p>

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                    <Reveal>
                        <div className="reveal-card h-full rounded-lg border border-border bg-surface p-7 transition-colors duration-300 hover:border-cream/50 md:p-9">
                            <div className="flex items-center gap-2.5">
                                <MapPin aria-hidden="true" size={24} strokeWidth={1.75} className="text-cream" />
                                <h3 className="text-2xl">Visit the gym</h3>
                            </div>
                            <p className="mt-4 text-sm leading-7 text-muted">
                                Muay Thai Gym<br />
                                Jl. Training No. 01<br />
                                Your City, Indonesia<br />
                                <span className="text-xs">Address placeholder, location to be confirmed.</span>
                            </p>

                            <div className="mt-9 flex items-center gap-2.5">
                                <Clock aria-hidden="true" size={24} strokeWidth={1.75} className="text-cream" />
                                <h3 className="text-2xl">Opening hours</h3>
                            </div>
                            <p className="mt-3 text-sm leading-6 text-muted">
                                Opening hours will be announced soon. Check the class schedule for current session times.
                            </p>
                            <Link href="/schedule" className="group mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
                                View class schedule
                                <ArrowRight aria-hidden="true" size={16} strokeWidth={1.75} className="transition-transform group-hover:translate-x-0.5" />
                            </Link>

                            <div className="mt-6 flex flex-wrap gap-3">
                                {socials.map((s) => {
                                    const Icon = s.icon;
                                    return (
                                        <a
                                            key={s.label}
                                            href={s.href}
                                            className="reveal-card flex min-h-11 items-center gap-2 rounded-md border border-border px-4 py-2 text-sm transition-colors hover:border-cream hover:-translate-y-0.5"
                                        >
                                            <Icon aria-hidden={true} size={16} strokeWidth={1.75} />
                                            {s.label}
                                        </a>
                                    );
                                })}
                            </div>
                            <p className="mt-3 text-xs text-muted">Social links are placeholders until gym details are provided.</p>
                        </div>
                    </Reveal>

                    <Reveal delay={80}>
                        <div className="reveal-card flex h-full min-h-[360px] flex-col items-center justify-center rounded-lg border border-border bg-surface p-8 text-center transition-colors duration-300 hover:border-cream/50">
                            <h3 className="text-2xl">Meet us at the gym</h3>
                            <p className="mt-3 text-sm text-muted">
                                Map placeholder<br />Exact location coming soon.
                            </p>
                        </div>
                    </Reveal>
                </div>
            </section>
        </PublicLayout>
    );
}
