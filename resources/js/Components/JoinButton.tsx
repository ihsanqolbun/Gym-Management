import { Link, usePage } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import { useAuthModal } from '@/lib/authModal';
import { joinHref } from '@/lib/joinLink';
import type { PageProps } from '@/types';

export default function JoinButton({ className, children }: PropsWithChildren<{ className?: string }>) {
    const { auth } = usePage<PageProps>().props;
    const { openRegister } = useAuthModal();

    // guest: buka popup register
    if (!auth.user) {
        return (
            <button type="button" onClick={openRegister} className={className}>
                {children}
            </button>
        );
    }

    // member ke /memberships/create, staff ke /dashboard
    return (
        <Link href={joinHref(auth.user)} className={className}>
            {children}
        </Link>
    );
}