import React, { useState, useEffect } from 'react';
import { Shield, Menu, X, ArrowUpRight, Maximize2, Minimize2 } from 'lucide-react';
import { useFullscreen } from '../hooks/useFullscreen';

interface NavbarProps {
  currentRoomId?: string;
  onSelectRoom?: (roomId: string) => void;
  onOpenContact?: () => void;
}

const TOUR_ROOM_LINKS = [
  { name: 'Home', roomId: 'home', href: '#hero' },
  { name: 'About', roomId: 'about', href: '#about' },
  { name: 'Projects', roomId: 'apps', href: '#projects' },
  { name: 'Capabilities', roomId: 'capabilities', href: '#skills' },
  { name: 'Contact', roomId: 'contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoomId = 'home', onSelectRoom }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isFullscreen, toggleFullscreen } = useFullscreen();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, roomId: string, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (onSelectRoom) {
      onSelectRoom(roomId);
    } else {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070a12]/95 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/40 py-0'
          : 'bg-[#070a12]/80 backdrop-blur-md border-b border-slate-800/50 py-1'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo / Identity */}
          <button
            onClick={(e) => handleLinkClick(e, 'home', '#hero')}
            className="flex items-center gap-3 group cursor-pointer text-left focus:outline-none"
          >
            <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 group-hover:border-sky-400/60 transition-colors">
              <Shield className="w-4 h-4 text-sky-400" />
            </div>
            <div>
              <span className="text-base font-semibold tracking-tight text-white group-hover:text-sky-300 transition-colors">
                Joshua Muli
              </span>
              <span className="hidden sm:block text-[11px] font-mono text-slate-400 leading-none">
                Software Developer & Data Enthusiast
              </span>
            </div>
          </button>

          {/* Desktop Nav Links (Rooms in the Cinematic Tour) */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/80 px-3 py-1.5 rounded-full border border-slate-800/80 backdrop-blur-md">
            {TOUR_ROOM_LINKS.map((link) => {
              const isActive = currentRoomId === link.roomId;
              return (
                <button
                  key={link.roomId}
                  onClick={(e) => handleLinkClick(e, link.roomId, link.href)}
                  className={`group relative px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer rounded-full ${
                    isActive
                      ? 'text-sky-300 font-semibold bg-sky-950/60'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  <span>{link.name}</span>
                  {/* Subtle Underline Indicator */}
                  <span
                    className={`absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-sky-400 transition-all duration-300 rounded-full origin-center ${
                      isActive
                        ? 'scale-x-100 opacity-100'
                        : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-70'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Action Area (Fullscreen Mode & Contact Button) */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Fullscreen Mode Toggle */}
            <button
              onClick={toggleFullscreen}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono font-medium text-slate-300 bg-slate-900/90 border border-slate-800 hover:border-sky-400/60 hover:text-white transition-all cursor-pointer shadow-sm hover:shadow-sky-500/10"
              title={isFullscreen ? 'Exit Fullscreen (F)' : 'Launch Fullscreen Theater Mode (F)'}
              aria-label="Toggle Fullscreen"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5 text-sky-400" />
                  <span className="hidden xl:inline">Exit Fullscreen</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5 text-sky-400" />
                  <span className="hidden xl:inline">Fullscreen</span>
                </>
              )}
            </button>

            <button
              onClick={(e) => handleLinkClick(e, 'contact', '#contact')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-sky-700 hover:bg-sky-600 hover:-translate-y-0.5 transition-all duration-200 shadow-sm hover:shadow-sky-500/20 cursor-pointer"
            >
              Get in Touch
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleFullscreen}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              title="Toggle Fullscreen"
              aria-label="Toggle Fullscreen"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4 text-sky-400" />
              ) : (
                <Maximize2 className="w-4 h-4 text-sky-400" />
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-800 bg-[#070a12]/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2">
          <div className="flex items-center justify-between px-3 py-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400">
              CINEMATIC TOUR ROOMS
            </span>
            <button
              onClick={toggleFullscreen}
              className="flex items-center gap-1 text-[10px] font-mono text-slate-300 hover:text-sky-400"
            >
              {isFullscreen ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
              <span>{isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}</span>
            </button>
          </div>
          {TOUR_ROOM_LINKS.map((link) => {
            const isActive = currentRoomId === link.roomId;
            return (
              <button
                key={link.roomId}
                onClick={(e) => handleLinkClick(e, link.roomId, link.href)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors text-left ${
                  isActive
                    ? 'bg-sky-950/70 text-sky-300 font-semibold border border-sky-500/30'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <span>{link.name}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
