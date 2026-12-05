import { Link, useForm } from '@inertiajs/react'; 
import type { FormEventHandler } from 'react';
import Modal from '@/Components/Modal';
import { primary } from '@/Layouts/PublicLayout';

const field =
    'mt-2 block w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-cream focus:border-cream focus:outline-none';
const label = 'block text-xs font-semibold uppercase tracking-[.18em] text-muted';

interface Props {
    show: boolean;
    onClose: () => void;
}

export default function LoginModal({ show, onClose }: Props) {
    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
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

    function close() {
        clearErrors();
        onClose();
    }

    return (
        <Modal show={show} onClose={close} maxWidth="md">
            <form onSubmit={submit} className="p-6 md:p-8">
                <h2 className="text-2xl font-medium">Log in</h2>
                <p className="mt-1 text-sm text-muted">Welcome back. Sign in to manage your training.</p>

                <div className="mt-6">
                    <label htmlFor="login_email" className={label}>Email</label>
                    <input
                        id="login_email"
                        type="email"
                        autoComplete="username"
                        className={field}
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        autoFocus
                    />
                    {errors.email && <p className="mt-2 text-sm text-accent">{errors.email}</p>}
                </div>

                <div className="mt-5">
                    <label htmlFor="login_password" className={label}>Password</label>
                    <input
                        id="login_password"
                        type="password"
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
                        checked={data.remember}
                        onChange={(e) => setData('remember', e.target.checked)}
                    />
                    Remember me
                </label>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button type="submit" disabled={processing} className={`${primary} disabled:opacity-50`}>
                        {processing ? 'Logging in...' : 'Log in'}
                    </button>
                    <button
                        type="button"
                        onClick={close}
                        className="inline-flex min-h-11 items-center justify-center rounded-md border border-cream px-6 py-3 text-sm font-bold uppercase tracking-wide text-cream"
                    >
                        Cancel
                    </button>
                    <Link
                        href={route('password.request')}
                        className="inline-flex min-h-11 items-center text-sm text-muted underline hover:text-cream"
                    >
                        Forgot password?
                    </Link>
                </div>
            </form>
        </Modal>
    );
}