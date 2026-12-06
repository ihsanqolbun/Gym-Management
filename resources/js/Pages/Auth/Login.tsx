import AuthLayout from '@/Layouts/AuthLayout';
import { primary } from '@/Layouts/PublicLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEventHandler } from 'react';

const field =
    'mt-2 block w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-cream focus:border-cream focus:outline-none';
const label = 'block text-xs font-semibold uppercase tracking-[.18em] text-muted';

export default function Login({
    status,
    canResetPassword,
}: {
    status?: string;
    canResetPassword: boolean;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <AuthLayout>
            <Head title="Log in" />

            <h1 className="text-3xl font-semibold">Log in</h1>
            <p className="mt-1 text-sm text-muted">Welcome back. Sign in to manage your training.</p>

            {status && <p className="mt-4 text-sm font-medium text-success">{status}</p>}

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
                        autoFocus
                    />
                    {errors.email && <p className="mt-2 text-sm text-accent">{errors.email}</p>}
                </div>

                <div className="mt-5">
                    <label htmlFor="password" className={label}>Password</label>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        autoComplete="current-password"
                        className={field}
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                    />
                    {errors.password && <p className="mt-2 text-sm text-accent">{errors.password}</p>}
                </div>

                <label className="mt-5 flex min-h-11 items-center gap-3 text-sm text-muted">
                    <input
                        type="checkbox"
                        name="remember"
                        checked={data.remember}
                        onChange={(e) => setData('remember', e.target.checked)}
                    />
                    Remember me
                </label>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button type="submit" disabled={processing} className={`${primary} disabled:opacity-50`}>
                        {processing ? 'Logging in...' : 'Log in'}
                    </button>
                    {canResetPassword && (
                        <Link
                            href={route('password.request')}
                            className="inline-flex min-h-11 items-center text-sm text-muted underline hover:text-cream"
                        >
                            Forgot password?
                        </Link>
                    )}
                </div>

                <p className="mt-6 text-sm text-muted">
                    No account yet?{' '}
                    <Link href={route('register')} className="text-cream underline">
                        Join today
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
}