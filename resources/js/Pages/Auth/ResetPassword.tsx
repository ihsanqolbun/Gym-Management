import AuthLayout from '@/Layouts/AuthLayout';
import { primary } from '@/Layouts/PublicLayout';
import { Head, useForm } from '@inertiajs/react';
import type { FormEventHandler } from 'react';

const field =
    'mt-2 block w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-cream focus:border-cream focus:outline-none';
const label = 'block text-xs font-semibold uppercase tracking-[.18em] text-muted';

export default function ResetPassword({
    token,
    email,
}: {
    token: string;
    email: string;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token: token,
        email: email,
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('password.store'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    const err = (key: keyof typeof errors) =>
        errors[key] && <p className="mt-2 text-sm text-accent">{errors[key]}</p>;

    return (
        <AuthLayout>
            <Head title="Reset Password" />

            <h1 className="text-3xl font-semibold">Reset password</h1>
            <p className="mt-1 text-sm text-muted">Choose a new password for your account.</p>

            <form onSubmit={submit}>
                <div className="mt-6">
                    <label htmlFor="email" className={label}>Email</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        autoComplete="username"
                        className={field}
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    {err('email')}
                </div>

                <div className="mt-5">
                    <label htmlFor="password" className={label}>New password</label>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        autoComplete="new-password"
                        className={field}
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        autoFocus
                    />
                    {err('password')}
                </div>

                <div className="mt-5">
                    <label htmlFor="password_confirmation" className={label}>Confirm password</label>
                    <input
                        id="password_confirmation"
                        type="password"
                        name="password_confirmation"
                        autoComplete="new-password"
                        className={field}
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                    />
                    {err('password_confirmation')}
                </div>

                <div className="mt-6">
                    <button type="submit" disabled={processing} className={`${primary} disabled:opacity-50`}>
                        {processing ? 'Saving...' : 'Reset password'}
                    </button>
                </div>
            </form>
        </AuthLayout>
    );
}