import { primary } from '@/Layouts/PublicLayout';
import type { PageProps } from '@/types';
import { Transition } from '@headlessui/react';
import { Link, useForm, usePage } from '@inertiajs/react';
import type { FormEventHandler } from 'react';

const field =
    'mt-2 block w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-cream focus:border-cream focus:outline-none';
const label = 'block text-xs font-semibold uppercase tracking-[.18em] text-muted';

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = '',
}: {
    mustVerifyEmail: boolean;
    status?: string;
    className?: string;
}) {
    const user = usePage<PageProps>().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } = useForm({
        name: user.name,
        email: user.email,
        // dari server berupa ISO datetime, <input type="date"> butuh YYYY-MM-DD
        date_of_birth: user.date_of_birth ? user.date_of_birth.slice(0, 10) : '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        patch(route('profile.update'));
    };

    const err = (key: keyof typeof errors) =>
        errors[key] && <p className="mt-2 text-sm text-accent">{errors[key]}</p>;

    return (
        <section className={className}>
            <header>
                <h2 className="text-2xl font-medium">Profile information</h2>
                <p className="mt-1 text-sm text-muted">
                    Update your name, email address, and date of birth.
                </p>
            </header>

            <form onSubmit={submit} className="mt-6 space-y-6">
                <div>
                    <label htmlFor="name" className={label}>Name</label>
                    <input id="name" className={field} value={data.name} onChange={(e) => setData('name', e.target.value)} required autoComplete="name" />
                    {err('name')}
                </div>

                <div>
                    <label htmlFor="email" className={label}>Email</label>
                    <input id="email" type="email" className={field} value={data.email} onChange={(e) => setData('email', e.target.value)} required autoComplete="username" />
                    {err('email')}
                </div>

                <div>
                    <label htmlFor="date_of_birth" className={label}>Date of birth</label>
                    <input id="date_of_birth" type="date" className={field} value={data.date_of_birth} onChange={(e) => setData('date_of_birth', e.target.value)} required={user.role === 'member'} />
                    <p className="mt-2 text-xs text-muted">Used to work out your membership category. Changing it does not affect memberships you already bought.</p>
                    {err('date_of_birth')}
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div>
                        <p className="text-sm">
                            Your email address is unverified.{' '}
                            <Link
                                href={route('verification.send')}
                                method="post"
                                as="button"
                                className="text-sm text-muted underline hover:text-cream"
                            >
                                Click here to re-send the verification email.
                            </Link>
                        </p>

                        {status === 'verification-link-sent' && (
                            <p className="mt-2 text-sm font-medium text-success">
                                A new verification link has been sent to your email address.
                            </p>
                        )}
                    </div>
                )}

                <div className="flex items-center gap-4">
                    <button type="submit" disabled={processing} className={`${primary} disabled:opacity-50`}>
                        {processing ? 'Saving...' : 'Save'}
                    </button>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-sm text-muted">Saved.</p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}