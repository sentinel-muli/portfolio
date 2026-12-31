import React from 'react';
import { motion, Variants } from 'framer-motion';
import { EASINGS, DURATIONS } from '../motion/motionTokens';
import { headerTitleVariants, headerUnderlineVariants } from '../motion/variants';
import ScrollFloat from './ScrollFloat';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  disableScrollFloat?: boolean;
}

const badgeVariants: Variants = {
  hidden: { opacity: 0, y: -10, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: DURATIONS.fast,
      ease: EASINGS.confident,
    },
  },
};

const subtitleVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.normal,
      delay: 0.12,
      ease: EASINGS.confident,
    },
  },
};

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  subtitle,
  align = 'left',
  className = '',
  disableScrollFloat = false,
}) => {
  const hasMargin = /\bmb-/.test(className);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={`${hasMargin ? '' : 'mb-10'} ${
        align === 'center' ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'
      } ${className}`}
    >
      {/* 1. Tactical Pill Badge with Pulsing Beacon */}
      {badge && (
        <div className={`mb-3 flex ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
          <motion.div
            variants={badgeVariants}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono tracking-wider uppercase bg-sky-950/70 border border-sky-500/30 text-sky-400 backdrop-blur-md shadow-sm"
          >
            {/* Small engineered beacon animation */}
            <motion.span
              animate={{
                scale: [1, 1.25, 1],
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]"
            />
            <span>{badge}</span>
          </motion.div>
        </div>
      )}

      {/* 2. Coordinated Title with Mask Overflow & Underline Draw */}
      <div className="overflow-visible py-1">
        <motion.h2
          variants={headerTitleVariants}
          className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white font-sans leading-tight"
        >
          {disableScrollFloat ? (
            title
          ) : (
            <ScrollFloat
              effect="float"
              splitBy="chars"
              direction="up"
              order="start"
              fromColor="currentColor"
              animationDuration={1}
              ease="back.inOut(2)"
              scrollStart="center bottom+=50%"
              scrollEnd="bottom bottom-=40%"
              stagger={0.03}
              distance={120}
              stretch={2.3}
              smoothing={0}
            >
              {title}
            </ScrollFloat>
          )}
        </motion.h2>

        {/* Crisp accent line that draws smoothly from left to right */}
        <motion.div
          variants={headerUnderlineVariants}
          className={`h-[2px] bg-gradient-to-r from-sky-400 via-cyan-400/70 to-transparent mt-2.5 origin-left rounded-full ${
            align === 'center' ? 'w-24 mx-auto origin-center' : 'w-20'
          }`}
        />
      </div>

      {/* 3. Subtitle with Delayed Entrance */}
      {subtitle && (
        <motion.p
          variants={subtitleVariants}
          className="mt-3.5 text-sm sm:text-base text-slate-300/90 leading-relaxed font-sans"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
};
