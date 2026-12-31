import React, { useRef, useEffect, useMemo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export interface ScrollFloatProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  effect?: 'float' | 'fade' | 'zoom';
  splitBy?: 'chars' | 'words';
  direction?: 'up' | 'down' | 'left' | 'right';
  order?: 'start' | 'end' | 'center' | 'random';
  fromColor?: string;
  animationDuration?: number;
  ease?: string;
  scrollStart?: string;
  scrollEnd?: string;
  stagger?: number;
  distance?: number;
  stretch?: number;
  smoothing?: number;
  className?: string;
  containerClassName?: string;
}

const extractText = (node: React.ReactNode): string => {
  if (typeof node === 'string') return node;
  if (typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractText).join('');
  if (React.isValidElement(node) && node.props && (node.props as any).children) {
    return extractText((node.props as any).children);
  }
  return '';
};

export const ScrollFloat: React.FC<ScrollFloatProps> = ({
  children,
  effect = 'float',
  splitBy = 'chars',
  direction = 'up',
  order = 'start',
  fromColor = 'currentColor',
  animationDuration = 1,
  ease = 'back.inOut(2)',
  scrollStart = 'center bottom+=50%',
  scrollEnd = 'bottom bottom-=40%',
  stagger = 0.03,
  distance = 120,
  stretch = 2.3,
  smoothing = 0,
  className = '',
  containerClassName = '',
  style = {},
  ...props
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);

  const textContent = useMemo(() => {
    return extractText(children);
  }, [children]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const el = containerRef.current;
    if (!el) return;

    const items = el.querySelectorAll('.scroll-float-item');
    if (!items.length) return;

    let staggerConfig: any = stagger;
    if (order === 'end') {
      staggerConfig = { each: stagger, from: 'end' };
    } else if (order === 'center') {
      staggerConfig = { each: stagger, from: 'center' };
    } else if (order === 'random') {
      staggerConfig = { each: stagger, from: 'random' };
    } else {
      staggerConfig = { each: stagger, from: 'start' };
    }

    const ctx = gsap.context(() => {
      const fromVars: gsap.TweenVars = {
        duration: animationDuration,
        ease: ease,
        opacity: 0,
        stagger: staggerConfig,
        scrollTrigger: {
          trigger: el,
          start: scrollStart,
          end: scrollEnd,
          scrub: smoothing > 0 ? smoothing : true,
        },
      };

      if (direction === 'up') fromVars.y = distance;
      else if (direction === 'down') fromVars.y = -distance;
      else if (direction === 'left') fromVars.x = distance;
      else if (direction === 'right') fromVars.x = -distance;

      if (stretch && stretch !== 1) {
        if (direction === 'left' || direction === 'right') {
          fromVars.scaleX = stretch;
        } else {
          fromVars.scaleY = stretch;
        }
      }

      if (fromColor && fromColor !== 'currentColor') {
        fromVars.color = fromColor;
      }

      gsap.from(items, fromVars);
    }, containerRef);

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, [
    animationDuration,
    direction,
    distance,
    ease,
    fromColor,
    order,
    scrollEnd,
    scrollStart,
    smoothing,
    stagger,
    stretch,
    textContent,
  ]);

  const words = useMemo(() => {
    if (!textContent) return [];
    return textContent.split(' ');
  }, [textContent]);

  if (!textContent) {
    return (
      <span
        ref={containerRef}
        className={`scroll-float-container inline-block ${containerClassName} ${className}`}
        style={style}
        {...props}
      >
        <span className="scroll-float-item inline-block will-change-transform transform-gpu">
          {children}
        </span>
      </span>
    );
  }

  return (
    <span
      ref={containerRef}
      className={`scroll-float-container inline-block ${containerClassName} ${className}`}
      style={style}
      {...props}
    >
      {splitBy === 'words'
        ? words.map((word, wordIdx) => (
            <span key={wordIdx} className="inline-block whitespace-nowrap">
              <span className="scroll-float-item inline-block will-change-transform transform-gpu">
                {word}
              </span>
              {wordIdx < words.length - 1 && <span className="inline-block">&nbsp;</span>}
            </span>
          ))
        : words.map((word, wordIdx) => (
            <span key={wordIdx} className="inline-block whitespace-nowrap">
              {word.split('').map((char, charIdx) => (
                <span
                  key={charIdx}
                  className="scroll-float-item inline-block will-change-transform transform-gpu"
                >
                  {char}
                </span>
              ))}
              {wordIdx < words.length - 1 && <span className="inline-block">&nbsp;</span>}
            </span>
          ))}
    </span>
  );
};

export default ScrollFloat;
