import { usePage } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';
import StaffLayout from '@/Layouts/StaffLayout';
import type { PageProps } from '@/types';

// Pilih layout dari role: staff pakai sidebar, member (dan lainnya) pakai layout publik.
// Role dibaca dari props Inertia, jadi nggak ada request tambahan dan nggak ada kedip loading.
export default function AppLayout({ children }: PropsWithChildren) {
    const { auth } = usePage<PageProps>().props;
    const isStaff = !!auth.user && auth.user.role !== 'member';

    return isStaff ? (
        <StaffLayout>{children}</StaffLayout>
    ) : (
        <PublicLayout>
            <section className="mx-auto max-w-5xl px-5 py-14 md:px-10">{children}</section>
        </PublicLayout>
    );
}