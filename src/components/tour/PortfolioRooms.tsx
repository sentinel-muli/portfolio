import React, { useState, useEffect, useCallback, useRef } from 'react';
import { CurtainTransition } from './CurtainTransition';
import { ChevronLeft, ChevronRight, Compass } from 'lucide-react';

export interface RoomDefinition {
  id: string;
  index: number;
  label: string;
  tagline: string;
  component: React.ReactNode;
}

interface PortfolioRoomsProps {
  rooms: RoomDefinition[];
  currentRoomId: string;
  onRoomChange: (roomId: string) => void;
}

export const PortfolioRooms: React.FC<PortfolioRoomsProps> = ({
  rooms,
  currentRoomId,
  onRoomChange,
}) => {
  const [activeRoomId, setActiveRoomId] = useState<string>(currentRoomId);
  const [pendingRoomId, setPendingRoomId] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const roomHeadingRef = useRef<HTMLDivElement>(null);

  // Sync external currentRoomId changes
  useEffect(() => {
    if (currentRoomId !== activeRoomId && !isTransitioning) {
      triggerRoomTransition(currentRoomId);
    }
  }, [currentRoomId]);

  const currentIndex = rooms.findIndex((r) => r.id === activeRoomId);
  const activeRoom = rooms[currentIndex] || rooms[0];
  const pendingIndex = pendingRoomId
    ? rooms.findIndex((r) => r.id === pendingRoomId)
    : currentIndex;
  const targetRoom = rooms[pendingIndex] || activeRoom;

  const triggerRoomTransition = useCallback(
    (targetId: string) => {
      if (targetId === activeRoomId || isTransitioning) return;
      setPendingRoomId(targetId);
      setIsTransitioning(true);
    },
    [activeRoomId, isTransitioning]
  );

  const handleNextRoom = useCallback(() => {
    if (isTransitioning) return;
    const nextIdx = (currentIndex + 1) % rooms.length;
    triggerRoomTransition(rooms[nextIdx].id);
  }, [currentIndex, rooms, isTransitioning, triggerRoomTransition]);

  const handlePrevRoom = useCallback(() => {
    if (isTransitioning) return;
    const prevIdx = (currentIndex - 1 + rooms.length) % rooms.length;
    triggerRoomTransition(rooms[prevIdx].id);
  }, [currentIndex, rooms, isTransitioning, triggerRoomTransition]);

  // Keyboard navigation for cinematic tour
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in form inputs
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement).tagName)) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        handleNextRoom();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrevRoom();
      } else if (e.key >= '1' && e.key <= String(rooms.length)) {
        const roomNum = parseInt(e.key, 10) - 1;
        if (rooms[roomNum]) {
          triggerRoomTransition(rooms[roomNum].id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNextRoom, handlePrevRoom, rooms, triggerRoomTransition]);

  // Curtain mid-point reached: swap content while curtains are fully closed!
  const handleMidpointReached = () => {
    if (pendingRoomId) {
      setActiveRoomId(pendingRoomId);
      onRoomChange(pendingRoomId);
      window.scrollTo({ top: 0, behavior: 'instant' });
      // Accessibility focus management
      setTimeout(() => {
        roomHeadingRef.current?.focus();
      }, 50);
    }
  };

  const handleTransitionComplete = () => {
    setIsTransitioning(false);
    setPendingRoomId(null);
  };

  return (
    <div className="relative w-full min-h-screen">
      {/* Invisible focus anchor for screen-readers & keyboard users */}
      <div ref={roomHeadingRef} tabIndex={-1} className="sr-only" aria-live="polite">
        Now touring room {activeRoom.index + 1}: {activeRoom.label}
      </div>

      {/* Main Room View wrapped in 5-Second Cinema Curtain Transition */}
      <CurtainTransition
        isTransitioning={isTransitioning}
        onMidpointReached={handleMidpointReached}
        onTransitionComplete={handleTransitionComplete}
        roomTitle={targetRoom.label}
        roomIndex={targetRoom.index}
        totalRooms={rooms.length}
      >
        <div key={activeRoom.id} className="w-full min-h-screen">
          {activeRoom.component}
        </div>
      </CurtainTransition>

      {/* Persistent Tour Control Bar (HUD) at bottom of screen */}
      <aside
        aria-label="Cinematic Tour Controller"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-3xl pointer-events-auto"
      >
        <div className="flex items-center justify-between gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-2xl bg-slate-950/90 border border-slate-800/90 backdrop-blur-xl shadow-2xl text-xs font-mono">
          {/* Previous Room Button */}
          <button
            onClick={handlePrevRoom}
            disabled={isTransitioning}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-sky-400/60 text-slate-300 hover:text-white transition-all cursor-pointer disabled:opacity-50"
            title="Previous Room (← key)"
            aria-label="Go to previous tour room"
          >
            <ChevronLeft className="w-4 h-4 text-sky-400" />
            <span className="hidden sm:inline">Prev</span>
          </button>

          {/* Room Telemetry, Scrubber Dots & Title */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0">
              <Compass className="w-3.5 h-3.5 text-sky-400" />
              <span className="text-[11px] text-slate-400">
                SCENE <strong className="text-sky-400 font-bold">0{currentIndex + 1}</strong>/0
                {rooms.length}:
              </span>
            </div>

            {/* Room Title */}
            <span className="text-white font-medium truncate hidden md:inline max-w-[200px] lg:max-w-[280px]">
              {activeRoom.label}
            </span>

            {/* Direct Room Dots */}
            <div className="flex items-center gap-1.5 shrink-0">
              {rooms.map((room) => {
                const isCurrent = room.id === activeRoomId;
                return (
                  <button
                    key={room.id}
                    onClick={() => triggerRoomTransition(room.id)}
                    disabled={isTransitioning}
                    className={`transition-all duration-300 rounded-full cursor-pointer h-2 ${
                      isCurrent
                        ? 'w-5 sm:w-6 bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.9)]'
                        : 'w-2 bg-slate-700 hover:bg-slate-400'
                    }`}
                    title={`Tour Scene 0${room.index + 1}: ${room.label}`}
                    aria-label={`Jump to ${room.label}`}
                  />
                );
              })}
            </div>
          </div>

          {/* Next Room Button */}
          <button
            onClick={handleNextRoom}
            disabled={isTransitioning}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-sky-600/25 border border-sky-500/40 hover:bg-sky-600 text-sky-300 hover:text-white transition-all cursor-pointer disabled:opacity-50"
            title="Next Room (→ key)"
            aria-label="Go to next tour room"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-4 h-4 text-sky-300" />
          </button>
        </div>
      </aside>
    </div>
  );
};
