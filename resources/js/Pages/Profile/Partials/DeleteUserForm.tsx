import Modal from '@/Components/Modal';
import { secondary } from '@/Layouts/PublicLayout';
import { useForm } from '@inertiajs/react';
import { useRef, useState, type FormEventHandler } from 'react';

const field =
    'mt-2 block w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-cream focus:border-cream focus:outline-none';

export default function DeleteUserForm({ className = '' }: { className?: string }) {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
    const passwordInput = useRef<HTMLInputElement>(null);

    const { data, setData, delete: destroy, processing, reset, errors, clearErrors } = useForm({
        password: '',
    });

    const deleteUser: FormEventHandler = (e) => {
        e.preventDefault();

        destroy(route('profile.destroy'), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current?.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);
        clearErrors();
        reset();
    };

    return (
        <section className={`space-y-6 ${className}`}>
            <header>
                <h2 className="text-2xl font-medium">Delete account</h2>
                <p className="mt-1 text-sm text-muted">
                    Once your account is deleted, all of its resources and data will be permanently
                    deleted. Download anything you want to keep before deleting it.
                </p>
            </header>

            <button type="button" className={secondary} onClick={() => setConfirmingUserDeletion(true)}>
                Delete account
            </button>

            <Modal show={confirmingUserDeletion} onClose={closeModal} maxWidth="md">
                <form onSubmit={deleteUser} className="p-6 text-cream">
                    <h2 className="text-lg font-medium">Are you sure you want to delete your account?</h2>
                    <p className="mt-2 text-sm text-muted">
                        This is permanent. Enter your password to confirm.
                    </p>

                    <div className="mt-6">
                        <label htmlFor="delete_password" className="sr-only">Password</label>
                        <input
                            id="delete_password"
                            type="password"
                            name="password"
                            ref={passwordInput}
                            className={field}
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="Password"
                            autoFocus
                        />
                        {errors.password && <p className="mt-2 text-sm text-accent">{errors.password}</p>}
                    </div>

                    <div className="mt-6 flex justify-end gap-3">
                        <button
                            type="button"
                            className="rounded-md border border-cream px-4 py-2 text-sm text-cream"
                            onClick={closeModal}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                        >
                            Delete account
                        </button>
                    </div>
                </form>
            </Modal>
        </section>
    );
}