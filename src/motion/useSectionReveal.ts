import { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';

interface UseSectionRevealOptions {
  once?: boolean;
  amount?: number | 'some' | 'all';
  margin?: string;
}

export function useSectionReveal(options: UseSectionRevealOptions = {}) {
  const { once = true, amount = 0.15, margin = '-60px' } = options;
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount, margin: margin as any });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return {
    ref,
    isInView,
    prefersReducedMotion,
  };
}
