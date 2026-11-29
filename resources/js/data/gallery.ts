export type GalleryPhoto = {
    src: string;
    caption: string;
    position: string;
};

const unsplash = (id: string) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`;

export const galleryPhotos: GalleryPhoto[] = [
    { src: '/images/muay-thai-hero.png', caption: 'Inside the ring', position: '70% center' },
    { src: unsplash('photo-1549719386-74dfcbf7dbed'), caption: 'Put in the work', position: 'center' },
    { src: unsplash('photo-1517438322307-e67111335449'), caption: 'Built through discipline', position: 'center' },
    { src: unsplash('photo-1517836357463-d25dfeac3438'), caption: 'Stronger every session', position: 'center' },
    { src: unsplash('photo-1534438327276-14e5300c3a48'), caption: 'Your training ground', position: 'center' },
    { src: unsplash('photo-1599058917212-d750089bc07e'), caption: 'Find your focus', position: 'center' },
    { src: unsplash('photo-1518611012118-696072aa579a'), caption: 'Progress in motion', position: 'center' },
    { src: unsplash('photo-1571019613454-1cb2f99b2d8b'), caption: 'One more round', position: 'center' },
];