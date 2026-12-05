import { useForm } from '@inertiajs/react';
import type { FormEventHandler } from 'react';
import Modal from '@/Components/Modal';
import { primary } from '@/Layouts/PublicLayout';

const field =
    'mt-2 block w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-cream focus:border-cream focus:outline-none';
const label = 'block text-xs font-semibold uppercase tracking-[.18em] text-muted';

interface Props {
    show: boolean;
    onClose: () => void;
    onSwitchToLogin: () => void;
}

export default function RegisterModal({ show, onClose, onSwitchToLogin }: Props) {
    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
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

    function close() {
        clearErrors();
        onClose();
    }

    const err = (key: keyof typeof errors) =>
        errors[key] && <p className="mt-2 text-sm text-accent">{errors[key]}</p>;

    return (
        <Modal show={show} onClose={close} maxWidth="md">
            <form onSubmit={submit} className="p-6 md:p-8">
                <h2 className="text-2xl font-medium">Join today</h2>
                <p className="mt-1 text-sm text-muted">Create your account to start training.</p>

                <div className="mt-6">
                    <label htmlFor="reg_name" className={label}>Name</label>
                    <input id="reg_name" autoComplete="name" className={field} value={data.name} onChange={(e) => setData('name', e.target.value)} autoFocus />
                    {err('name')}
                </div>

                <div className="mt-5">
                    <label htmlFor="reg_email" className={label}>Email</label>
                    <input id="reg_email" type="email" autoComplete="username" className={field} value={data.email} onChange={(e) => setData('email', e.target.value)} />
                    {err('email')}
                </div>

                <div className="mt-5">
                    <label htmlFor="reg_dob" className={label}>Date of birth</label>
                    <input id="reg_dob" type="date" className={field} value={data.date_of_birth} onChange={(e) => setData('date_of_birth', e.target.value)} />
                    {err('date_of_birth')}
                </div>

                <div className="mt-5">
                    <label htmlFor="reg_password" className={label}>Password</label>
                    <input id="reg_password" type="password" autoComplete="new-password" className={field} value={data.password} onChange={(e) => setData('password', e.target.value)} />
                    {err('password')}
                </div>

                <div className="mt-5">
                    <label htmlFor="reg_password_confirmation" className={label}>Confirm password</label>
                    <input id="reg_password_confirmation" type="password" autoComplete="new-password" className={field} value={data.password_confirmation} onChange={(e) => setData('password_confirmation', e.target.value)} />
                    {err('password_confirmation')}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button type="submit" disabled={processing} className={`${primary} disabled:opacity-50`}>
                        {processing ? 'Creating...' : 'Create account'}
                    </button>
                    <button
                        type="button"
                        onClick={close}
                        className="inline-flex min-h-11 items-center justify-center rounded-md border border-cream px-6 py-3 text-sm font-bold uppercase tracking-wide text-cream"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={onSwitchToLogin}
                        className="inline-flex min-h-11 items-center text-sm text-muted underline hover:text-cream"
                    >
                        Already registered?
                    </button>
                </div>
            </form>
        </Modal>
    );
}