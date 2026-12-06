import AuthLayout from '@/Layouts/AuthLayout';
import { primary } from '@/Layouts/PublicLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEventHandler } from 'react';

const field =
    'mt-2 block w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-cream focus:border-cream focus:outline-none';
const label = 'block text-xs font-semibold uppercase tracking-[.18em] text-muted';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        date_of_birth: '',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    const err = (key: keyof typeof errors) =>
        errors[key] && <p className="mt-2 text-sm text-accent">{errors[key]}</p>;

    return (
        <AuthLayout>
            <Head title="Register" />

            <h1 className="text-3xl font-semibold">Join today</h1>
            <p className="mt-1 text-sm text-muted">Create your account to start training.</p>

            <form onSubmit={submit}>
                <div className="mt-6">
                    <label htmlFor="name" className={label}>Name</label>
                    <input id="name" name="name" autoComplete="name" className={field} value={data.name} onChange={(e) => setData('name', e.target.value)} autoFocus required />
                    {err('name')}
                </div>

                <div className="mt-5">
                    <label htmlFor="email" className={label}>Email</label>
                    <input id="email" type="email" name="email" autoComplete="username" className={field} value={data.email} onChange={(e) => setData('email', e.target.value)} required />
                    {err('email')}
                </div>

                <div className="mt-5">
                    <label htmlFor="date_of_birth" className={label}>Date of birth</label>
                    <input id="date_of_birth" type="date" name="date_of_birth" className={field} value={data.date_of_birth} onChange={(e) => setData('date_of_birth', e.target.value)} required />
                    {err('date_of_birth')}
                </div>

                <div className="mt-5">
                    <label htmlFor="password" className={label}>Password</label>
                    <input id="password" type="password" name="password" autoComplete="new-password" className={field} value={data.password} onChange={(e) => setData('password', e.target.value)} required />
                    {err('password')}
                </div>

                <div className="mt-5">
                    <label htmlFor="password_confirmation" className={label}>Confirm password</label>
                    <input id="password_confirmation" type="password" name="password_confirmation" autoComplete="new-password" className={field} value={data.password_confirmation} onChange={(e) => setData('password_confirmation', e.target.value)} required />
                    {err('password_confirmation')}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button type="submit" disabled={processing} className={`${primary} disabled:opacity-50`}>
                        {processing ? 'Creating...' : 'Create account'}
                    </button>
                    <Link href={route('login')} className="inline-flex min-h-11 items-center text-sm text-muted underline hover:text-cream">
                        Already registered?
                    </Link>
                </div>
            </form>
        </AuthLayout>
    );
}