'use client';

import { useEffect, useRef, useState } from 'react';

export default function Reveal({
    children,
    delay = 0,
    threshold = 0.1,
    once = true,
}: {
    children: React.ReactNode;
    delay?: number;
    threshold?: number;
    once?: boolean;
}) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setIsVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        if (once) observer.unobserve(entry.target);
                    } else if (!once) {
                        setIsVisible(false);
                    }
                });
            },
            { threshold, rootMargin: '0px 0px -50px 0px' },
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [threshold, once]);

    return (
        <div
            ref={ref}
            className={`reveal transition-all duration-500 ease-out ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}
