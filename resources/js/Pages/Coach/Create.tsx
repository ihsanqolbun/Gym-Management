import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import api from '@/lib/api';
import StaffLayout from '@/Layouts/StaffLayout'; // BARU
import { Eyebrow, primary, secondary } from '@/Layouts/PublicLayout';

const field =
    'mt-2 block w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-cream focus:border-cream focus:outline-none';
const label = 'block text-xs font-semibold uppercase tracking-[.18em] text-muted';

export default function Create() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [specialty, setSpecialty] = useState('');
    const [phone, setPhone] = useState('');
    const [errors, setErrors] = useState<Record<string, string[]>>({});
    const [formError, setFormError] = useState<string | null>(null); // BARU
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setIsSubmitting(true);
        setErrors({});
        setFormError(null);

        try {
            await api.post('/coaches', {
                name,
                email: email || null,
                specialty: specialty || null,
                phone: phone || null,
            });
            router.visit('/coaches');
        } catch (err: any) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors ?? {});
            } else {
                setFormError('Gagal menyimpan coach.'); // BERUBAH: bukan alert()
            }
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <StaffLayout>
            <Head title="Add Coach" />
            <div className="mx-auto max-w-2xl">
                <Eyebrow>Team</Eyebrow>
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Add Coach</h1>

                <form onSubmit={handleSubmit} className="mt-9 space-y-6 rounded-lg border border-border bg-surface p-6 md:p-8">
                    {formError && (
                        <p role="alert" className="rounded-md border border-accent/50 bg-background px-4 py-3 text-sm">
                            {formError}
                        </p>
                    )}

                    <div>
                        <label htmlFor="name" className={label}>Nama</label>
                        <input id="name" className={field} value={name} onChange={(e) => setName(e.target.value)} />
                        {errors.name && <p className="mt-2 text-sm text-accent">{errors.name[0]}</p>}
                    </div>
                    <div>
                        <label htmlFor="email" className={label}>Email</label>
                        <input id="email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} />
                        {errors.email && <p className="mt-2 text-sm text-accent">{errors.email[0]}</p>}
                    </div>
                    <div>
                        <label htmlFor="specialty" className={label}>Spesialisasi</label>
                        <input id="specialty" className={field} value={specialty} onChange={(e) => setSpecialty(e.target.value)} />
                        {errors.specialty && <p className="mt-2 text-sm text-accent">{errors.specialty[0]}</p>}
                    </div>
                    <div>
                        <label htmlFor="phone" className={label}>Telepon</label>
                        <input id="phone" className={field} value={phone} onChange={(e) => setPhone(e.target.value)} />
                        {errors.phone && <p className="mt-2 text-sm text-accent">{errors.phone[0]}</p>}
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                        <button type="submit" disabled={isSubmitting} className={`${primary} disabled:opacity-50`}>
                            {isSubmitting ? 'Menyimpan...' : 'Simpan'}
                        </button>
                        <Link href="/coaches" className={secondary}>Batal</Link>
                    </div>
                </form>
            </div>
        </StaffLayout>
    );
}