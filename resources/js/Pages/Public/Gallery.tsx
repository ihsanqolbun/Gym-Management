import { Head } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { galleryPhotos as photos, type GalleryPhoto } from '@/data/gallery';
import PublicLayout, { Eyebrow } from '@/Layouts/PublicLayout';

const FALLBACK = '/images/muay-thai-hero.png';

function Photo({ photo, expanded = false }: { photo: GalleryPhoto; expanded?: boolean }) {
    return (
        <img
            src={photo.src}
            alt={photo.caption}
            style={{ objectPosition: photo.position }}
            onError={(e) => {
                if (!e.currentTarget.src.endsWith(FALLBACK)) e.currentTarget.src = FALLBACK;
            }}
            className={
                expanded
                    ? 'mx-auto max-h-[70dvh] w-full object-contain'
                    : 'h-full w-full object-cover transition-transform duration-200 group-hover:scale-105'
            }
        />
    );
}

export default function Gallery() {
    const [selected, setSelected] = useState<number | null>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    const trigger = useRef<HTMLElement | null>(null);
    const isOpen = selected !== null;

    useEffect(() => {
        if (!isOpen) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        dialog.current?.showModal();
        return () => {
            dialog.current?.close();
            document.body.style.overflow = prevOverflow;
            trigger.current?.focus();
        };
    }, [isOpen]);

    const move = (offset: number) =>
        setSelected((cur) => (cur === null ? null : (cur + offset + photos.length) % photos.length));

    const control =
        'flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-background text-2xl text-cream transition hover:border-cream';

    return (
        <PublicLayout>
            <Head title="Gallery" />
            <section className="mx-auto max-w-7xl px-5 py-14 md:px-10">
                <Eyebrow>Life on the mat</Eyebrow>
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Gallery</h1>
                <p className="mt-4 text-sm leading-6 text-muted">A glimpse of the work. A feel for the community.</p>
                <p className="mt-2 text-sm text-muted">Illustrative training photos, placeholders, not photos of our gym.</p>

                <div className="mt-10 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
                    {photos.map((photo, index) => (
                        <button
                            key={photo.caption}
                            aria-label={`Open photo ${index + 1}: ${photo.caption}`}
                            onClick={(e) => {
                                trigger.current = e.currentTarget;
                                setSelected(index);
                            }}
                            className="group relative aspect-square overflow-hidden rounded-lg border border-border bg-surface"
                        >
                            <Photo photo={photo} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                            <span className="absolute inset-x-0 bottom-0 p-4 text-left text-sm font-medium text-white">
                                {photo.caption}
                            </span>
                        </button>
                    ))}
                </div>

                <dialog
                    ref={dialog}
                    aria-label="Gallery photo viewer"
                    onCancel={() => setSelected(null)}
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setSelected(null);
                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
                        if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
                    }}
                    className="fixed inset-0 m-auto max-h-[95dvh] w-[calc(100%-1.5rem)] max-w-5xl overflow-y-auto rounded-lg border border-border bg-background p-4 text-cream backdrop:bg-black/90 md:p-6"
                >
                    <div className="mb-4 flex items-center justify-between">
                        <span className="text-sm text-muted">GALLERY / PLACEHOLDER PHOTOS</span>
                        <button autoFocus className={control} aria-label="Close photo viewer" onClick={() => setSelected(null)}>
                            <span aria-hidden="true">×</span>
                        </button>
                    </div>
                    {selected !== null && (
                        <>
                            <Photo key={selected} photo={photos[selected]} expanded />
                            <div className="mt-5 flex items-center justify-between gap-4">
                                <button className={control} aria-label="Previous photo" onClick={() => move(-1)}>
                                    <span aria-hidden="true">←</span>
                                </button>
                                <div className="text-center" aria-live="polite">
                                    <p className="text-sm font-medium">{photos[selected].caption}</p>
                                    <p className="mt-1 text-sm text-muted">{selected + 1} / {photos.length}</p>
                                </div>
                                <button className={control} aria-label="Next photo" onClick={() => move(1)}>
                                    <span aria-hidden="true">→</span>
                                </button>
                            </div>
                        </>
                    )}
                </dialog>
            </section>
        </PublicLayout>
    );
}