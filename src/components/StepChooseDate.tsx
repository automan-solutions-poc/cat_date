/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CalendarPicker } from './CalendarPicker';
import { ReactiveCatIllustration } from './CatIllustrations';
import { playMeow, playClick } from '../utils/audio';
import { Calendar } from 'lucide-react';

interface StepChooseDateProps {
  selectedDate: string;
  onSelectDate: (dateStr: string) => void;
  onNext: () => void;
  onBack: () => void;
  muteAudio: boolean;
}

export const StepChooseDate: React.FC<StepChooseDateProps> = ({
  selectedDate,
  onSelectDate,
  onNext,
  onBack,
  muteAudio,
}) => {
  const [hasAnimated, setHasAnimated] = useState(false);

  const handleDateSelection = (dateStr: string) => {
    onSelectDate(dateStr);
    playMeow('cute', muteAudio);
    setHasAnimated(true);
  };

  const formattedDateString = (dateStr: string): string => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    const dateObj = new Date(Number(year), Number(month) - 1, Number(day));
    return dateObj.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="flex flex-col items-center justify-center py-2 select-none w-full max-w-md mx-auto">
      
      {/* Step Title Header */}
      <div className="text-center mb-5">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white flex items-center justify-center gap-1.5 px-4">
          When should our purr-fect date happen? 😸
        </h2>
        <p className="text-xs text-gray-400 mt-1">Tap a lavender date bubble below</p>
      </div>

      {/* Reactive Mascot Area */}
      <div className="h-32 w-full flex items-center justify-center mb-2 overflow-visible">
        {selectedDate ? (
          <motion.div
            key="happy-mascot"
            initial={{ scale: 0.7, opacity: 0, rotate: -5 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: 'spring', damping: 10 }}
            className="flex flex-col items-center justify-center text-center"
          >
            <ReactiveCatIllustration mood="excited" className="w-28 h-28" />
            <span className="text-[11px] font-bold text-emerald-500 bg-emerald-50/70 border border-emerald-100 px-3 py-1 rounded-full shadow-sm animate-bounce mt-1">
              Purr-fect choice! ❤️
            </span>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center">
            <ReactiveCatIllustration mood="sleeping" className="w-28 h-28 opacity-85" />
            <span className="text-[11px] text-gray-400 italic">Mascot is catnapping... select a day to wake him!</span>
          </div>
        )}
      </div>

      {/* Calendar Grid View */}
      <div className="w-full px-2">
        <CalendarPicker
          selectedDate={selectedDate}
          onSelectDate={handleDateSelection}
          muteAudio={muteAudio}
        />
      </div>

      {/* Selection Summary bubble */}
      {selectedDate && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 w-full bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100/50 rounded-2xl flex items-center gap-3 shadow-inner"
        >
          <div className="p-3 bg-rose-400 text-white rounded-xl shadow-md">
            <Calendar className="w-5 h-5" />
          </div>
          <div className="text-left">
            <p className="text-[11px] uppercase tracking-wider font-bold text-rose-500">Selected Date</p>
            <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">{formattedDateString(selectedDate)}</p>
          </div>
        </motion.div>
      )}

      {/* Navigation Footer */}
      <div className="flex items-center justify-between w-full mt-8 gap-4 px-2">
        <button
          onClick={() => {
            playClick(muteAudio);
            onBack();
          }}
          className="px-5 py-2.5 rounded-full border border-pink-200 text-pink-500 hover:bg-pink-50 dark:hover:bg-rose-950/20 transition-all font-bold text-sm cursor-pointer"
          type="button"
        >
          Back 🐾
        </button>

        <button
          onClick={() => {
            playMeow('cute', muteAudio);
            onNext();
          }}
          disabled={!selectedDate}
          className={`flex-1 px-6 py-3 rounded-full text-white font-bold text-sm text-center shadow-md transition-all cursor-pointer ${
            selectedDate
              ? 'bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 hover:shadow-pink-200'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
          }`}
          type="button"
        >
          {selectedDate ? 'Next Step: Choose Time ⏰' : 'Please select a date 😸'}
        </button>
      </div>
    </div>
  );
};
