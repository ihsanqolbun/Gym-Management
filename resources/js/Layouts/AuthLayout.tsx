import { Link } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';

export default function AuthLayout({ children }: PropsWithChildren) {
    return (
        <div className="public-site flex min-h-screen flex-col items-center justify-center px-5 py-10">
            <Link href="/" aria-label="Muay Thai Gym home" className="flex items-center gap-3">
                <span className="flex h-10 w-10 -skew-x-6 items-center justify-center bg-accent font-heading text-2xl font-bold italic text-white">
                    M<span className="-ml-1 text-lg">T</span>
                </span>
                <span className="font-heading text-xl font-semibold leading-[.95] tracking-tight">
                    MUAY THAI
                    <span className="mt-1 block text-[12px] tracking-[.4em]">GYM</span>
                </span>
            </Link>

            <div className="mt-8 w-full max-w-md rounded-lg border border-border bg-surface p-6 md:p-8">
                {children}
            </div>
        </div>
    );
}