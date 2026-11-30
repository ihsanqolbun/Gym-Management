import type { StaticCoach } from '@/data/coaches';

export default function CoachCard({ coach }: { coach: StaticCoach }) {
    return (
        <article className="group overflow-hidden rounded-lg border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-cream/50">
            <div className="relative aspect-square overflow-hidden bg-border">
                {coach.photo ? (
                    <img src={coach.photo} alt={coach.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                ) : (
                    <svg
                        role="img"
                        aria-label={`Silhouette placeholder for ${coach.name}`}
                        viewBox="0 0 400 400"
                        className="h-full w-full text-muted"
                    >
                        <circle cx="200" cy="144" r="64" fill="currentColor" opacity=".45" />
                        <path d="M65 400v-52c0-78 60-126 135-126s135 48 135 126v52Z" fill="currentColor" opacity=".45" />
                    </svg>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent transition-colors duration-300 group-hover:via-background/40" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                    <h3 className="font-heading text-3xl font-semibold transition-transform duration-300 sm:translate-y-1 sm:group-hover:translate-y-0">
                        {coach.name}
                    </h3>
                    <p className="mt-2 text-sm text-cream transition-transform duration-300 sm:translate-y-1 sm:group-hover:translate-y-0">
                        {coach.specialty}
                    </p>
                </div>
            </div>
        </article>
    );
}