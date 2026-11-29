import { Link, usePage } from '@inertiajs/react';
import {
    useEffect,
    useState,
    type PropsWithChildren,
    type ReactNode,
} from 'react';
import type { PageProps } from '@/types';

const primary =
    'inline-flex min-h-11 items-center justify-center gap-3 rounded-md bg-cream px-6 py-3 text-sm font-bold uppercase tracking-wide text-background transition hover:bg-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-background';
const secondary =
    'inline-flex min-h-11 items-center justify-center gap-3 rounded-md border border-cream px-6 py-3 text-sm font-bold uppercase tracking-wide text-cream transition hover:bg-white/10';

export { primary, secondary };

// Label nav -> URL. COACHES ke /team karena /coaches dipakai halaman admin.
const links: { label: string; href: string }[] = [
    { label: 'Home', href: '/' },
    { label: 'Membership', href: '/membership' },
    { label: 'Schedule', href: '/schedule' },
    { label: 'Coaches', href: '/team' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
];

function Logo() {
    return (
        <Link href="/" aria-label="Muay Thai Gym home" className="flex items-center gap-3">
            <span className="flex h-10 w-10 -skew-x-6 items-center justify-center bg-accent font-heading text-2xl font-bold italic text-white">
                M<span className="-ml-1 text-lg">T</span>
            </span>
            <span className="font-heading text-xl font-semibold leading-[.95] tracking-tight">
                MUAY THAI
                <span className="mt-1 block text-[12px] tracking-[.4em]">GYM</span>
            </span>
        </Link>
    );
}

export function Eyebrow({ children }: { children: ReactNode }) {
    return (
        <p className="mb-3 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[.22em]">
            <span className="h-1.5 w-1.5 bg-accent" />
            {children}
        </p>
    );
}

export default function PublicLayout({
    children,
    hasHero = false,
}: PropsWithChildren<{ hasHero?: boolean }>) {
    const { auth, ziggy } = usePage<PageProps & { ziggy?: { location: string } }>().props;
    const user = auth.user;
    const isStaff = user && user.role !== 'member';

    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [accountOpen, setAccountOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const path = usePage().url.split('?')[0];
    const solid = !hasHero || scrolled || mobileOpen;

    const accountItems = [
        { label: 'My Bookings', href: '/booking' },
        { label: 'My Membership', href: '/memberships' },
        { label: 'Private Sessions', href: '/private-sessions' },
        { label: 'Profile', href: '/profile' },
    ];

    return (
        <div className="public-site min-h-screen">
            <header
                className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-200 ${
                    solid
                        ? 'border-border bg-background shadow-lg shadow-black/20'
                        : 'border-transparent bg-transparent'
                }`}
            >
                <nav
                    aria-label="Main navigation"
                    className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 transition-[height] duration-200 md:px-10 ${
                        solid ? 'h-[72px]' : 'h-24'
                    }`}
                >
                    <Logo />

                    <div className="hidden items-center gap-5 xl:flex">
                        {links.map((l) => (
                            <Link
                                key={l.label}
                                href={l.href}
                                aria-current={path === l.href ? 'page' : undefined}
                                className={`inline-flex min-h-11 items-center border-b-2 font-heading text-sm font-medium uppercase tracking-widest transition hover:text-white ${
                                    path === l.href
                                        ? 'border-white text-white'
                                        : 'border-transparent text-cream/70'
                                }`}
                            >
                                {l.label}
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center gap-5">
                        <div className="hidden items-center gap-6 md:flex">
                            {!user && (
                                <>
                                    <Link
                                        href="/login"
                                        className="inline-flex min-h-11 items-center font-heading text-sm font-medium tracking-widest"
                                    >
                                        LOGIN
                                    </Link>
                                    <Link href="/register" className={primary}>
                                        Join today →
                                    </Link>
                                </>
                            )}

                            {isStaff && (
                                <Link href="/dashboard" className={primary}>
                                    Admin center →
                                </Link>
                            )}

                            {user && !isStaff && (
                                <div className="relative">
                                    <button
                                        onClick={() => setAccountOpen(!accountOpen)}
                                        aria-expanded={accountOpen}
                                        className={secondary}
                                    >
                                        My account ▾
                                    </button>
                                    {accountOpen && (
                                        <div className="absolute right-0 top-full mt-3 w-56 rounded-lg border border-border bg-surface p-2">
                                            {accountItems.map((i) => (
                                                <Link
                                                    key={i.label}
                                                    href={i.href}
                                                    className="block min-h-11 rounded px-4 py-3 text-left text-sm hover:bg-border"
                                                >
                                                    {i.label}
                                                </Link>
                                            ))}
                                            <Link
                                                href="/logout"
                                                method="post"
                                                as="button"
                                                className="block min-h-11 w-full rounded px-4 py-3 text-left text-sm hover:bg-border"
                                            >
                                                Log out
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        <button
                            className="flex h-11 w-11 items-center justify-center text-xl xl:hidden"
                            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={mobileOpen}
                            onClick={() => setMobileOpen(!mobileOpen)}
                        >
                            {mobileOpen ? '✕' : '☰'}
                        </button>
                    </div>
                </nav>

                {mobileOpen && (
                    <div className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-border bg-background px-5 py-5 xl:hidden">
                        {links.map((l) => (
                            <Link
                                key={l.label}
                                href={l.href}
                                aria-current={path === l.href ? 'page' : undefined}
                                className={`block min-h-11 border-b-2 py-3 font-heading text-lg uppercase tracking-wide ${
                                    path === l.href
                                        ? 'border-white text-white'
                                        : 'border-transparent text-cream/70'
                                }`}
                            >
                                {l.label}
                            </Link>
                        ))}
                        <div className="mt-3 flex flex-wrap gap-3 md:hidden">
                            {!user && (
                                <>
                                    <Link href="/login" className={secondary}>Login</Link>
                                    <Link href="/register" className={primary}>Join today</Link>
                                </>
                            )}
                            {isStaff && (
                                <Link href="/dashboard" className={primary}>Admin center</Link>
                            )}
                            {user && !isStaff && (
                                <>
                                    {accountItems.map((i) => (
                                        <Link key={i.label} href={i.href} className={secondary}>
                                            {i.label}
                                        </Link>
                                    ))}
                                    <Link href="/logout" method="post" as="button" className={secondary}>
                                        Log out
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </header>

            <main className={hasHero ? '' : 'min-h-[75dvh] pt-[72px]'}>{children}</main>

            <footer className="border-t border-border">
                <div className="mx-auto max-w-7xl px-5 py-9 md:px-10">
                    <div className="flex flex-wrap items-center justify-between gap-6">
                        <Logo />
                        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
                            {links.map((l) => (
                                <Link
                                    key={l.label}
                                    href={l.href}
                                    className="inline-flex min-h-11 items-center text-sm text-muted hover:text-cream"
                                >
                                    {l.label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                    <div className="mt-7 border-t border-border pt-6">
                        <p className="text-sm text-muted">
                            © {new Date().getFullYear()} Muay Thai Gym. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}