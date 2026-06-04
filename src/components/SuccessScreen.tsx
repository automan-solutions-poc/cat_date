/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, ChevronRight, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import { DatePlannerState } from '../types';
import { ReactiveCatIllustration, CatStyleAnimations } from './CatIllustrations';
import {
  generateGoogleCalendarUrl,
  generateOutlookCalendarUrl,
  generateAppleCalendarDataUrl,
} from '../utils/calendar';
import { playMeow, playPurr } from '../utils/audio';

interface SuccessScreenProps {
  state: DatePlannerState;
  onReset: () => void;
  muteAudio: boolean;
}

export const SuccessScreen: React.FC<SuccessScreenProps> = ({ state, onReset, muteAudio }) => {
  
  // Continuous adorable purring and meowing on start
  useEffect(() => {
    // Purr first, then happy chirps!
    playPurr(muteAudio);
    const t1 = setTimeout(() => playMeow('excited', muteAudio), 700);
    const t2 = setTimeout(() => playMeow('happy', muteAudio), 2000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [muteAudio]);

  const googleUrl = generateGoogleCalendarUrl(state);
  const outlookUrl = generateOutlookCalendarUrl(state);
  const appleDataUrl = generateAppleCalendarDataUrl(state);

  return (
    <div className="flex flex-col items-center justify-center py-4 select-none w-full max-w-sm mx-auto text-center relative overflow-visible">
      <CatStyleAnimations />
      {/* Confetti Injection Keyframes */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes confetti-fall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(350px) rotate(360deg); opacity: 0; }
        }
        .confetti {
          position: absolute;
          width: 8px;
          height: 12px;
          border-radius: 3px;
          animation: confetti-fall 3.2s linear infinite;
        }
      `}} />

      {/* Confetti sprinkle layer */}
      {Array.from({ length: 32 }).map((_, i) => {
        const left = `${Math.floor(Math.random() * 95)}%`;
        const delay = `${(Math.random() * 3).toFixed(1)}s`;
        const sizeMultiplier = (Math.random() * 0.8 + 0.6).toFixed(1);
        const colors = ['#f43f5e', '#ec4899', '#f472b6', '#fbbf24', '#34d399', '#60a5fa', '#a78bfa'];
        const randomColor = colors[i % colors.length];

        return (
          <div
            key={i}
            className="confetti pointer-events-none"
            style={{
              left,
              top: '-10px',
              animationDelay: delay,
              backgroundColor: randomColor,
              transform: `scale(${sizeMultiplier})`,
              zIndex: 10,
            }}
          />
        );
      })}

      {/* Giant celebration check badge */}
      <motion.div
        initial={{ scale: 0.1, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', damping: 10 }}
        className="w-16 h-16 bg-gradient-to-r from-teal-400 to-green-400 text-white rounded-full flex items-center justify-center shadow-lg mb-4"
      >
        <CheckCircle2 className="w-9 h-9 animate-bounce" />
      </motion.div>

      {/* Main Sweet Greetings */}
      <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 px-4 leading-tight mb-2 animate-pulse">
        Yay, Aishwarya! It's officially a date! 🎉🐱💕
      </h2>
      
      <p className="text-sm font-semibold text-gray-600 px-6 max-w-xs leading-relaxed mb-4">
        Now I have something beautiful to look forward to with you!
      </p>

      {/* Mascot celebrations */}
      <div className="h-40 w-full flex items-center justify-center overflow-visible mb-4">
        <ReactiveCatIllustration mood="excited" className="w-52 h-52" />
      </div>

      {/* Add To Calendar Widget Card */}
      <div className="w-full bg-white/70 border border-pink-100 rounded-3xl p-5 shadow-lg relative overflow-hidden mb-6">
        <p className="text-xs font-extrabold text-rose-500 uppercase tracking-widest flex items-center justify-center gap-1.5 mb-4">
          <Calendar className="w-4 h-4 animate-bounce" /> Add this date to your calendar 📅
        </p>

        <div className="flex flex-col gap-2.5">
          {/* Google Calendar Link */}
          <a
            href={googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playMeow('cute', muteAudio)}
            className="flex items-center justify-between px-4 py-2.5 bg-[#4285F4] hover:bg-[#357ae8] text-white rounded-xl shadow-sm text-xs font-bold transition-all hover:scale-[1.02] cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <span className="text-lg">📅</span> Google Calendar
            </span>
            <ChevronRight className="w-4 h-4" />
          </a>

          {/* Apple Calendar Download */}
          <a
            href={appleDataUrl}
            download="purrfect-date.ics"
            onClick={() => playMeow('happy', muteAudio)}
            className="flex items-center justify-between px-4 py-2.5 bg-neutral-800 hover:bg-neutral-900 text-white rounded-xl shadow-sm text-xs font-bold transition-all hover:scale-[1.02] cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <span className="text-lg">🍏</span> Apple Calendar (iCal)
            </span>
            <ChevronRight className="w-4 h-4" />
          </a>

          {/* Outlook Calendar Link */}
          <a
            href={outlookUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playMeow('cute', muteAudio)}
            className="flex items-center justify-between px-4 py-2.5 bg-[#0078d4] hover:bg-[#006cc1] text-white rounded-xl shadow-sm text-xs font-bold transition-all hover:scale-[1.02] cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <span className="text-lg">📧</span> Outlook Calendar
            </span>
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Soft tiny reset/start new button */}
      <button
        onClick={() => {
          playMeow('double', muteAudio);
          onReset();
        }}
        className="text-[11px] font-bold text-gray-400 hover:text-pink-500 border border-transparent hover:border-pink-200 px-4 py-1.5 rounded-full transition-all cursor-pointer underline decoration-dotted"
        type="button"
      >
        Messed up? Reset & replan date 🐾
      </button>

    </div>
  );
};
