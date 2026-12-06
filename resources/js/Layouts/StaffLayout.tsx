import { Link, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    CalendarDays,
    ClipboardList,
    CreditCard,
    Dumbbell,
    LayoutDashboard,
    LogOut,
    Menu,
    UserCircle,
    Users,
    X,
} from 'lucide-react';
import { useState, type PropsWithChildren } from 'react';
import type { PageProps } from '@/types';

type NavItem = {
    label: string;
    href: string;
    icon: typeof LayoutDashboard;
    roles?: string[]; // kalau kosong = semua staff boleh lihat
};

const navItems: NavItem[] = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Coaches', href: '/coaches', icon: Users },
    // owner kena 403 di route ini, jadi linknya disembunyikan
    { label: 'Class Schedules', href: '/class-schedules', icon: CalendarDays, roles: ['developer', 'admin'] },
    { label: 'Memberships', href: '/memberships', icon: CreditCard },
    { label: 'Private Sessions', href: '/private-sessions', icon: Dumbbell },
    { label: 'Bookings', href: '/booking', icon: ClipboardList },
];

export default function StaffLayout({ children }: PropsWithChildren) {
    const { auth } = usePage<PageProps>().props;
    const user = auth.user;
    const path = usePage().url.split('?')[0];
    const [open, setOpen] = useState(false);

    // aktif kalau path sama persis atau halaman turunannya (/coaches/create dst.)
    const isActive = (href: string) => path === href || path.startsWith(`${href}/`);

    const items = navItems.filter((i) => !i.roles || i.roles.includes(user.role));

    const sidebar = (
        <div className="flex h-full flex-col">
            <div className="border-b border-border px-6 py-5">
                <Link href="/dashboard" className="font-heading text-xl font-semibold tracking-tight">
                    MUAY THAI <span className="text-accent">GYM</span>
                </Link>
                <p className="mt-1 text-xs uppercase tracking-[.2em] text-muted">Staff panel</p>
            </div>

            <nav aria-label="Staff navigation" className="flex-1 space-y-1 px-3 py-4">
                {items.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.href);
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            aria-current={active ? 'page' : undefined}
                            onClick={() => setOpen(false)}
                            className={`flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors ${
                                active ? 'bg-border text-white' : 'text-cream/70 hover:bg-border/60 hover:text-white'
                            }`}
                        >
                            <Icon aria-hidden="true" size={18} strokeWidth={1.75} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="space-y-1 border-t border-border px-3 py-4">
            <Link
                href="/profile"
                onClick={() => setOpen(false)}
                aria-current={isActive('/profile') ? 'page' : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-md px-3 text-sm transition-colors ${
                    isActive('/profile') ? 'bg-border text-white' : 'text-cream/70 hover:bg-border/60 hover:text-white'
                }`}
            >
                <UserCircle aria-hidden="true" size={18} strokeWidth={1.75} />
                Profile
            </Link>
                <Link
                    href="/"
                    className="flex min-h-11 items-center gap-3 rounded-md px-3 text-sm text-cream/70 hover:bg-border/60 hover:text-white"
                >
                    <ArrowLeft aria-hidden="true" size={18} strokeWidth={1.75} />
                    Back to website
                </Link>
                <Link
                    href="/logout"
                    method="post"
                    as="button"
                    className="flex min-h-11 w-full items-center gap-3 rounded-md px-3 text-left text-sm text-cream/70 hover:bg-border/60 hover:text-white"
                >
                    <LogOut aria-hidden="true" size={18} strokeWidth={1.75} />
                    Log out
                </Link>
                <div className="px-3 pt-3 text-xs text-muted">
                    <p className="truncate text-cream">{user.name}</p>
                    <p className="uppercase tracking-widest">{user.role}</p>
                </div>
            </div>
        </div>
    );

    return (
        <div className="public-site min-h-screen">
            {/* sidebar desktop: tetap di kiri */}
            <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-border bg-surface lg:block">
                {sidebar}
            </aside>

            {/* topbar mobile */}
            <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background px-4 lg:hidden">
                <span className="font-heading text-lg font-semibold">
                    MUAY THAI <span className="text-accent">GYM</span>
                </span>
                <button
                    type="button"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                    className="flex h-11 w-11 items-center justify-center"
                >
                    {open ? <X aria-hidden="true" size={24} /> : <Menu aria-hidden="true" size={24} />}
                </button>
            </header>

            {/* sidebar mobile: muncul di atas konten saat dibuka */}
            {open && (
                <div className="fixed inset-x-0 bottom-0 top-14 z-20 overflow-y-auto bg-surface lg:hidden">
                    {sidebar}
                </div>
            )}

            <main className="px-5 py-8 md:px-10 lg:ml-64">{children}</main>
        </div>
    );
}