import AppLayout from '@/Layouts/AppLayout';
import { Eyebrow } from '@/Layouts/PublicLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({
    mustVerifyEmail,
    status,
}: {
    mustVerifyEmail: boolean;
    status?: string;
}) {
    return (
        <AppLayout>
            <Head title="Profile" />

            <div className="mx-auto max-w-2xl">
                <Eyebrow>Account</Eyebrow>
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Profile</h1>

                <div className="mt-9 space-y-6">
                    <div className="rounded-lg border border-border bg-surface p-6 md:p-8">
                        <UpdateProfileInformationForm mustVerifyEmail={mustVerifyEmail} status={status} />
                    </div>

                    <div className="rounded-lg border border-border bg-surface p-6 md:p-8">
                        <UpdatePasswordForm />
                    </div>

                    <div className="rounded-lg border border-border bg-surface p-6 md:p-8">
                        <DeleteUserForm />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}