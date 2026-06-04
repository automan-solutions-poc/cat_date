/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Sun, Sunrise, Sunset, Sparkles } from 'lucide-react';
import { QuickTimeOption, TimePeriod } from '../types';
import { ReactiveCatIllustration } from './CatIllustrations';
import { playMeow, playClick } from '../utils/audio';

interface StepChooseTimeProps {
  selectedPeriod: TimePeriod;
  customTime: string; // HH:MM
  onSelectTime: (period: TimePeriod, customTimeVal?: string) => void;
  onNext: () => void;
  onBack: () => void;
  muteAudio: boolean;
}

export const StepChooseTime: React.FC<StepChooseTimeProps> = ({
  selectedPeriod,
  customTime,
  onSelectTime,
  onNext,
  onBack,
  muteAudio,
}) => {
  const timePresets: QuickTimeOption[] = [
    {
      id: 'morning',
      name: 'Morning',
      icon: '☀️',
      timeRange: '10:00 AM onwards',
      reactionMessage: 'Yay, matching coffee energy! 😸',
    },
    {
      id: 'afternoon',
      name: 'Afternoon',
      icon: '🌸',
      timeRange: '2:00 PM onwards',
      reactionMessage: 'A beautiful sunlit walk! ❤️',
    },
    {
      id: 'evening',
      name: 'Evening',
      icon: '🌙',
      timeRange: '7:00 PM onwards',
      reactionMessage: 'Romantic and starry! ✨',
    },
    {
      id: 'custom',
      name: 'Custom Time',
      icon: '⏰',
      timeRange: 'Pick your exact hour',
      reactionMessage: 'Ooh! Your custom prime-time! 💕',
    },
  ];

  const handlePeriodClick = (preset: QuickTimeOption) => {
    // Play a friendly meow on choice
    playMeow('cute', muteAudio);
    if (preset.id === 'custom') {
      onSelectTime('custom', customTime || '16:30');
    } else {
      onSelectTime(preset.id);
    }
  };

  const handleCustomTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSelectTime('custom', e.target.value);
  };

  // Human friendly output generator
  const getSelectedText = () => {
    if (selectedPeriod === 'morning') return 'Morning (10:00 AM) ☀️';
    if (selectedPeriod === 'afternoon') return 'Afternoon (2:00 PM) 🌸';
    if (selectedPeriod === 'evening') return 'Evening (7:00 PM) 🌙';
    if (selectedPeriod === 'custom' && customTime) {
      const [hrs, mins] = customTime.split(':').map(Number);
      const isPm = hrs >= 12;
      const displayHrs = hrs % 12 || 12;
      const displayMins = String(mins).padStart(2, '0');
      return `Custom: ${displayHrs}:${displayMins} ${isPm ? 'PM' : 'AM'} ⏰`;
    }
    return '';
  };

  const currentPreset = timePresets.find((p) => p.id === selectedPeriod);

  return (
    <div className="flex flex-col items-center justify-center py-2 select-none w-full max-w-md mx-auto">
      
      {/* Step Title Header */}
      <div className="text-center mb-5">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white flex items-center justify-center gap-1.5 px-4">
          What time should I be excited? ⏰
        </h2>
        <p className="text-xs text-gray-400 mt-1">Choose a time slot or select custom</p>
      </div>

      {/* Reactive Mascot Area */}
      <div className="h-32 w-full flex items-center justify-center mb-4 overflow-visible">
        {selectedPeriod ? (
          <motion.div
            key={`mascot-excited-${selectedPeriod}`}
            initial={{ scale: 0.8, opacity: 0, rotate: 5 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            className="flex flex-col items-center justify-center"
          >
            <ReactiveCatIllustration mood="happy" className="w-28 h-28" />
            <span className="text-[11px] font-bold text-pink-500 bg-pink-50 border border-pink-100 px-3 py-1 rounded-full shadow-sm mt-1 flex items-center gap-1 animate-pulse">
              <Sparkles className="w-3" /> {currentPreset?.reactionMessage || 'Fabulous choice!'}
            </span>
          </motion.div>
        ) : (
          <ReactiveCatIllustration mood="sleeping" className="w-28 h-28 opacity-80" />
        )}
      </div>

      {/* Choice Grid */}
      <div className="grid grid-cols-2 gap-3 w-full px-2">
        {timePresets.map((preset) => {
          const isSelected = selectedPeriod === preset.id;

          return (
            <motion.button
              key={preset.id}
              whileHover={{ scale: 1.03, translateY: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handlePeriodClick(preset)}
              className={`p-4 rounded-2xl flex flex-col items-center justify-center text-center border transition-all cursor-pointer relative overflow-hidden shadow-sm ${
                isSelected
                  ? 'bg-rose-400 border-rose-300 text-white shadow-md shadow-pink-100 dark:shadow-none'
                  : 'bg-white/70 backdrop-blur-md border-pink-100 text-gray-700 hover:border-pink-300 dark:bg-white/80'
              }`}
              type="button"
            >
              {/* Massive icon */}
              <span className="text-2xl mb-1.5">{preset.icon}</span>
              <p className="font-bold text-sm">{preset.name}</p>
              <p className={`text-[10px] mt-0.5 ${isSelected ? 'text-rose-100' : 'text-gray-400'}`}>
                {preset.timeRange}
              </p>

              {/* Selection indicator border */}
              {isSelected && (
                <div className="absolute top-0 right-0 w-8 h-8 flex items-center justify-center bg-rose-500/30 rounded-bl-2xl">
                  <span className="text-[9px] font-bold text-white">✨</span>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Slide-out Custom Clock Picker */}
      <AnimatePresence>
        {selectedPeriod === 'custom' && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: 15 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: 15 }}
            className="w-full mt-4 px-2 overflow-hidden"
          >
            <div className="bg-white/80 border border-pink-100 rounded-2xl p-4 flex flex-col items-center shadow-inner">
              <label htmlFor="custom-time-picker" className="text-xs font-bold text-rose-500 mb-2 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Select Custom Hour
              </label>
              <input
                id="custom-time-picker"
                type="time"
                value={customTime}
                onChange={handleCustomTimeChange}
                className="px-4 py-2 bg-pink-50 border border-pink-200 text-gray-800 rounded-full font-bold text-base focus:ring-2 focus:ring-pink-300 focus:outline-none shadow-sm cursor-pointer"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Selected Result Display bubble */}
      {selectedPeriod && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 p-4 w-full bg-rose-50/50 border border-rose-100/50 rounded-2xl flex items-center gap-3 shadow-inner"
        >
          <div className="p-3 bg-pink-400 text-white rounded-xl shadow-md">
            <Clock className="w-5 h-5 animate-spin" style={{ animationDuration: '4s' }} />
          </div>
          <div className="text-left">
            <p className="text-[11px] uppercase tracking-wider font-bold text-rose-500">Selected Hour</p>
            <p className="text-sm font-semibold text-gray-800">{getSelectedText()}</p>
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
          className="px-5 py-2.5 rounded-full border border-pink-200 text-pink-500 hover:bg-pink-50 transition-all font-bold text-sm cursor-pointer"
          type="button"
        >
          Back 🐾
        </button>

        <button
          onClick={() => {
            playMeow('double', muteAudio);
            onNext();
          }}
          disabled={!selectedPeriod}
          className={`flex-1 px-6 py-3 rounded-full text-white font-bold text-sm text-center shadow-md transition-all cursor-pointer ${
            selectedPeriod
              ? 'bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
          }`}
          type="button"
        >
          {selectedPeriod ? 'Next Step: Choose Activity ☕' : 'Pick a sweet time ⏰'}
        </button>
      </div>
    </div>
  );
};
