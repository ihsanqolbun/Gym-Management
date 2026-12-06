import AuthLayout from '@/Layouts/AuthLayout';
import { primary } from '@/Layouts/PublicLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEventHandler } from 'react';

const field =
    'mt-2 block w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-cream focus:border-cream focus:outline-none';
const label = 'block text-xs font-semibold uppercase tracking-[.18em] text-muted';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <AuthLayout>
            <Head title="Forgot Password" />

            <h1 className="text-3xl font-semibold">Forgot password</h1>
            <p className="mt-1 text-sm leading-6 text-muted">
                Enter your email address and we will send you a link to choose a new password.
            </p>

            {status && <p className="mt-4 text-sm font-medium text-success">{status}</p>}

            <form onSubmit={submit}>
                <div className="mt-6">
                    <label htmlFor="email" className={label}>Email</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        className={field}
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        autoFocus
                    />
                    {errors.email && <p className="mt-2 text-sm text-accent">{errors.email}</p>}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button type="submit" disabled={processing} className={`${primary} disabled:opacity-50`}>
                        {processing ? 'Sending...' : 'Email reset link'}
                    </button>
                    <Link
                        href={route('login')}
                        className="inline-flex min-h-11 items-center text-sm text-muted underline hover:text-cream"
                    >
                        Back to login
                    </Link>
                </div>
            </form>
        </AuthLayout>
    );
}