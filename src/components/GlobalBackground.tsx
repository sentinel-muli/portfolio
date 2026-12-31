import React, { useEffect, useState } from 'react';
import heroCyberBg from '../assets/images/hero_cyber_bg_1790175399231.jpg';
import serverGridBg from '../assets/images/server_grid_bg_1790175426206.jpg';

export const GlobalBackground: React.FC = () => {
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      // Use requestAnimationFrame for smooth 60fps tracking
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setMousePos({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none bg-[#070a12]">
      {/* 1. Primary Panoramic Cybersecurity Background Image - Enhanced Visibility */}
      <div className="absolute inset-0">
        <img
          src={heroCyberBg}
          alt="Cybersecurity infrastructure environment"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-30 mix-blend-screen filter contrast-125 brightness-95 scale-105 transition-transform duration-1000"
        />
        {/* Secondary blend layer in bottom half for seamless datacenter flow */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070a12]/70 via-[#070a12]/40 to-[#070a12]/85" />
      </div>

      {/* 2. Secondary Datacenter Environment Texture in Mid-to-Lower Viewports */}
      <div className="absolute inset-0 opacity-15 mix-blend-overlay">
        <img
          src={serverGridBg}
          alt="Server infrastructure background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-bottom"
        />
      </div>

      {/* 3. Interactive Cursor Spotlight */}
      {isClient && (
        <div
          className="absolute w-[650px] h-[650px] rounded-full pointer-events-none transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2 opacity-50 mix-blend-screen"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
            background:
              'radial-gradient(circle, rgba(14, 165, 233, 0.15) 0%, rgba(56, 189, 248, 0.04) 45%, transparent 70%)',
          }}
        />
      )}

      {/* 5. Ambient Cyber Glow Orbs at strategic points */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[400px] bg-sky-500/12 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-2/3 right-1/4 w-[600px] h-[500px] bg-cyan-600/10 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-[450px] h-[350px] bg-indigo-600/10 blur-[150px] rounded-full pointer-events-none" />

      {/* 6. Subtle Vignette Border to frame the viewport elegantly */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(5,8,16,0.75)_100%)] pointer-events-none" />
    </div>
  );
};
