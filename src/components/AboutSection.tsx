import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { AnimatedContent } from './AnimatedContent';
import { OPERATOR_PROFILE } from '../data/portfolioData';
import { MapPin, Terminal, Music, ArrowRight, User, Compass, BarChart3 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 md:py-28 border-t border-slate-800/60 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Section Header */}
        <AnimatedContent
          distance={100}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={0}
          stagger={0.08}
          threshold={0.1}
          className="mb-8"
        >
          <SectionHeader badge="About" title="About Me" />
        </AnimatedContent>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Operational Background & Details */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <AnimatedContent
              distance={100}
              direction="vertical"
              duration={0.8}
              ease="power3.out"
              blur={0}
              stagger={0.08}
              threshold={0.1}
              className="space-y-4"
            >
              {/* Column Sub-Header */}
              <div className="flex items-center gap-2 mb-4 pb-2.5 border-b border-slate-800">
                <User className="w-4 h-4 text-sky-400" />
                <h3 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
                  Professional Background
                </h3>
              </div>
              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
                <p>
                  I enjoy understanding how things work and building things that work well. In
                  technology, I specialise in data science, DevOps, cybersecurity and software
                  development, and I also work with machine learning and blockchain technologies.
                </p>
                <p>
                  Beyond code, I have a strong interest in finance and business, especially
                  investment banking, stocks and shares, real estate and accounting.
                </p>
                <p>I'm also a musician, and the piano is my instrument.</p>
                <p>
                  These interests meet in my work. I'm now turning my attention to tools that bring
                  technology and investing together.
                </p>
              </div>
            </AnimatedContent>

            {/* Location Card */}
            <AnimatedContent
              distance={100}
              direction="vertical"
              duration={0.8}
              ease="power3.out"
              blur={0}
              stagger={0.08}
              threshold={0.1}
              className="grid grid-cols-1 gap-3 pt-2"
            >
              <div className="p-4 rounded-xl bg-slate-900/85 backdrop-blur-md border border-slate-800/90 flex items-center gap-3.5 shadow-md hover:border-sky-500/40 hover:bg-slate-900 transition-all duration-200">
                <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-500/25 flex items-center justify-center text-sky-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block font-mono">Location</span>
                  <span className="text-sm font-semibold text-white">
                    {OPERATOR_PROFILE.location}
                  </span>
                </div>
              </div>
            </AnimatedContent>

            <div className="pt-2">
              <a
                href="#skills"
                className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-400 hover:text-sky-300 transition-colors group"
              >
                <span>Inspect Technical Capabilities Matrix</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column: Core Engineering Philosophy & Invariants */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
            {/* Column Sub-Header */}
            <div className="flex items-center justify-between mb-1 pb-2.5 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-sky-400" />
                <h3 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
                  Focus Areas
                </h3>
              </div>
              <span className="text-[10px] font-mono text-sky-400 px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/20 font-semibold">
                Interests
              </span>
            </div>

            <AnimatedContent
              distance={100}
              direction="vertical"
              duration={0.8}
              ease="power3.out"
              blur={0}
              stagger={0.08}
              threshold={0.1}
              className="space-y-4"
            >
              <div className="p-5 rounded-xl bg-slate-900/85 backdrop-blur-md border border-slate-800 hover:border-sky-500/50 hover:bg-slate-900/95 transition-all duration-300 space-y-2 hover:-translate-y-1 shadow-lg hover:shadow-sky-500/10 group">
                <div className="flex items-center gap-2.5 text-sky-400 font-mono text-xs font-semibold uppercase tracking-wider">
                  <div className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/25 flex items-center justify-center group-hover:bg-sky-500/25 transition-colors">
                    <Terminal className="w-3.5 h-3.5 text-sky-400" />
                  </div>
                  <span>1. Technology</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-9">
                  Data science, DevOps, cybersecurity and software development, along with machine
                  learning and blockchain technologies.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-900/85 backdrop-blur-md border border-slate-800 hover:border-sky-500/50 hover:bg-slate-900/95 transition-all duration-300 space-y-2 hover:-translate-y-1 shadow-lg hover:shadow-sky-500/10 group">
                <div className="flex items-center gap-2.5 text-sky-400 font-mono text-xs font-semibold uppercase tracking-wider">
                  <div className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/25 flex items-center justify-center group-hover:bg-sky-500/25 transition-colors">
                    <BarChart3 className="w-3.5 h-3.5 text-sky-400" />
                  </div>
                  <span>2. Finance & Business</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-9">
                  Investment banking, stocks and shares, real estate, accounting, portfolio
                  management, business and entrepreneurship.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-900/85 backdrop-blur-md border border-slate-800 hover:border-sky-500/50 hover:bg-slate-900/95 transition-all duration-300 space-y-2 hover:-translate-y-1 shadow-lg hover:shadow-sky-500/10 group">
                <div className="flex items-center gap-2.5 text-sky-400 font-mono text-xs font-semibold uppercase tracking-wider">
                  <div className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/25 flex items-center justify-center group-hover:bg-sky-500/25 transition-colors">
                    <Music className="w-3.5 h-3.5 text-sky-400" />
                  </div>
                  <span>3. Music</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-9">
                  I'm also a musician, and the piano is my instrument.
                </p>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
