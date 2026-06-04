/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  type: 'heart' | 'paw';
}

interface CursorTrail {
  id: number;
  x: number;
  y: number;
}

export const FloatingEffects: React.FC = () => {
  const [backgroundParticles, setBackgroundParticles] = useState<Particle[]>([]);
  const [cursorTrails, setCursorTrails] = useState<CursorTrail[]>([]);

  // 1. Spawns drifting background paw prints/hearts
  useEffect(() => {
    // Generate initial set
    const initialParticles: Particle[] = Array.from({ length: 15 }).map((_, idx) => ({
      id: idx,
      x: Math.random() * 100, // percentage x
      y: Math.random() * 100, // percentage y
      size: Math.random() * 20 + 12, // size range
      type: Math.random() > 0.5 ? 'heart' : 'paw',
    }));
    setBackgroundParticles(initialParticles);

    // Drifting interval: slowly float upwards and reset at bottom
    const timer = setInterval(() => {
      setBackgroundParticles((prev) =>
        prev.map((p) => {
          let nextY = p.y - 0.5;
          let nextX = p.x + (Math.sin(p.y / 10) * 0.1); // sway nicely
          if (nextY < -5) {
            nextY = 105; // cycle to bottom
            nextX = Math.random() * 100;
          }
          return { ...p, y: nextY, x: nextX };
        })
      );
    }, 50);

    return () => clearInterval(timer);
  }, []);

  // 2. Trailing tap/hover effects
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      // Limit number of trailing entities for maximum performance
      if (Math.random() > 0.25) return; 

      const newTrail: CursorTrail = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY,
      };

      setCursorTrails((prev) => [...prev.slice(-12), newTrail]); // keep last 12
    };

    const handleTouch = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const t = e.touches[0];
      const newTrail: CursorTrail = {
        id: Date.now() + Math.random(),
        x: t.clientX,
        y: t.clientY,
      };
      setCursorTrails((prev) => [...prev.slice(-12), newTrail]);
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchstart', handleTouch);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchstart', handleTouch);
    };
  }, []);

  // Clear cursor trails over time
  useEffect(() => {
    const timer = setInterval(() => {
      setCursorTrails((prev) => {
        if (prev.length === 0) return prev;
        // Fade older trails
        return prev.slice(1);
      });
    }, 200);

    return () => clearInterval(timer);
  }, [cursorTrails]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      
      {/* 1. Background slow rising floating atoms layer */}
      {backgroundParticles.map((p) => (
        <div
          key={p.id}
          className="absolute text-pink-200/25 transition-all ease-linear dark:text-rose-950/20"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
        >
          {p.type === 'heart' ? (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              {/* Cat paw print outline */}
              <path d="M12 14c-1.66 0-3 1.34-3 3v.5c0 .83.67 1.5 1.5 1.5h3c.83 0 1.5-.67 1.5-1.5v-.5c0-1.66-1.34-3-3-3z M7.5 11.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z M16.5 11.5c-.83 0-1.5 0.67-1.5 1.5s0.67 1.5 1.5 1.5 1.5-0.67 1.5-1.5-0.67-1.5-1.5-1.5z M9.5 7.5c-.55 0-1 0.45-1 1s0.45 1 1 1 1-0.45 1-1-0.45-1-1-1z M14.5 7.5c-.55 0-1 0.45-1 1s0.45 1 1 1 1-0.45 1-1-0.45-1-1-1zm1 1c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1z" />
            </svg>
          )}
        </div>
      ))}

      {/* 2. Interactive Cursor Trailing prints */}
      <AnimatePresence>
        {cursorTrails.map((trail) => (
          <motion.div
            key={trail.id}
            initial={{ opacity: 0.9, scale: 0.2 }}
            animate={{ opacity: [0.9, 0.6, 0], scale: [0.2, 0.8, 1.2], rotate: [0, 15, -15] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="fixed text-rose-300 pointer-events-none select-none z-50 transform -translate-x-1/2 -translate-y-1/2"
            style={{
              left: trail.x,
              top: trail.y,
            }}
          >
            {/* Small paw print cursor track */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 14c-1.3 0-2.4 1-2.4 2.4l.2.3c.1.3.4.5.7.5h3c.3 0 .6-.2.7-.5l.2-.3c0-1.4-1.1-2.4-2.4-2.4z M7 11c-.7 0-1.2.5-1.2 1.2s.5 1.2 1.2 1.2 1.2-.5 1.2-1.2S7.7 11 7 11z M17 11c-.7 0-1.2.5-1.2 1.2s.5 1.2 1.2 1.2 1.2-.5 1.2-1.2S17.7 11 17 11z M9.5 8c-.4 0-.8.4-.8.8s.4.8.8.8.8-.4.8-.8-.4-.8-.8-.8z M14.5 8c-.4 0-.8.4-.8.8s.4.8.8.8.8-.4.8-.8-.4-.8-.8-.8z" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>

    </div>
  );
};
