import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

export interface AnimatedContentProps {
  children: React.ReactNode;
  distance?: number;
  direction?: 'vertical' | 'horizontal';
  reverse?: boolean;
  duration?: number;
  ease?: string;
  blur?: number;
  stagger?: number;
  threshold?: number;
  delay?: number;
  scale?: number;
  animateOpacity?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedContent: React.FC<AnimatedContentProps> = ({
  children,
  distance = 100,
  direction = 'vertical',
  reverse = false,
  duration = 0.8,
  ease = 'power3.out',
  blur = 0,
  stagger = 0.08,
  threshold = 0.1,
  delay = 0,
  scale = 1,
  animateOpacity = true,
  className = '',
  style = {},
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Detect reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const childrenElements = Array.from(el.children) as HTMLElement[];
    if (childrenElements.length === 0) return;

    const xVal = direction === 'horizontal' ? (reverse ? -distance : distance) : 0;
    const yVal = direction === 'vertical' ? (reverse ? -distance : distance) : 0;

    // Set initial positions before animation starts
    gsap.set(childrenElements, {
      x: xVal,
      y: yVal,
      opacity: animateOpacity ? 0 : 1,
      filter: blur > 0 ? `blur(${blur}px)` : 'none',
      scale: scale !== 1 ? scale : 1,
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(childrenElements, {
              x: 0,
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
              scale: 1,
              duration,
              ease,
              stagger,
              delay,
              overwrite: 'auto',
            });
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      gsap.killTweensOf(childrenElements);
    };
  }, [
    distance,
    direction,
    reverse,
    duration,
    ease,
    blur,
    stagger,
    threshold,
    delay,
    scale,
    animateOpacity,
  ]);

  return (
    <div ref={containerRef} className={className} style={style}>
      {children}
    </div>
  );
};

export default AnimatedContent;
