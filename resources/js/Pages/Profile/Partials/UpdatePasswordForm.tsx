import { primary } from '@/Layouts/PublicLayout';
import { Transition } from '@headlessui/react';
import { useForm } from '@inertiajs/react';
import { useRef, type FormEventHandler } from 'react';

const field =
    'mt-2 block w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-cream focus:border-cream focus:outline-none';
const label = 'block text-xs font-semibold uppercase tracking-[.18em] text-muted';

export default function UpdatePasswordForm({ className = '' }: { className?: string }) {
    const passwordInput = useRef<HTMLInputElement>(null);
    const currentPasswordInput = useRef<HTMLInputElement>(null);

    const { data, setData, errors, put, reset, processing, recentlySuccessful } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword: FormEventHandler = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current?.focus();
                }

                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current?.focus();
                }
            },
        });
    };

    const err = (key: keyof typeof errors) =>
        errors[key] && <p className="mt-2 text-sm text-accent">{errors[key]}</p>;

    return (
        <section className={className}>
            <header>
                <h2 className="text-2xl font-medium">Update password</h2>
                <p className="mt-1 text-sm text-muted">
                    Use a long, random password to keep your account secure.
                </p>
            </header>

            <form onSubmit={updatePassword} className="mt-6 space-y-6">
                <div>
                    <label htmlFor="current_password" className={label}>Current password</label>
                    <input
                        id="current_password"
                        ref={currentPasswordInput}
                        type="password"
                        className={field}
                        value={data.current_password}
                        onChange={(e) => setData('current_password', e.target.value)}
                        autoComplete="current-password"
                    />
                    {err('current_password')}
                </div>

                <div>
                    <label htmlFor="password" className={label}>New password</label>
                    <input
                        id="password"
                        ref={passwordInput}
                        type="password"
                        className={field}
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        autoComplete="new-password"
                    />
                    {err('password')}
                </div>

                <div>
                    <label htmlFor="password_confirmation" className={label}>Confirm password</label>
                    <input
                        id="password_confirmation"
                        type="password"
                        className={field}
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        autoComplete="new-password"
                    />
                    {err('password_confirmation')}
                </div>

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