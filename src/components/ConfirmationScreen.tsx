/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Check, Edit3, Heart, Sparkles, Calendar, Clock, MapPin, Smile } from 'lucide-react';
import { DatePlannerState } from '../types';
import { ReactiveCatIllustration } from './CatIllustrations';
import { playMeow, playClick } from '../utils/audio';

interface ConfirmationScreenProps {
  state: DatePlannerState;
  onModify: () => void;
  onConfirm: () => void;
  muteAudio: boolean;
}

export const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({
  state,
  onModify,
  onConfirm,
  muteAudio,
}) => {
  // Format Date for premium display
  const getReadableDate = (dateStr: string) => {
    if (!dateStr) return 'Not selected yet';
    const [year, month, day] = dateStr.split('-');
    const dateObj = new Date(Number(year), Number(month) - 1, Number(day));
    return dateObj.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Format Time representation
  const getReadableTime = () => {
    if (state.timePeriod === 'morning') return 'Morning (10:00 AM) ☀️';
    if (state.timePeriod === 'afternoon') return 'Afternoon (2:00 PM) 🌸';
    if (state.timePeriod === 'evening') return 'Evening (7:00 PM) 🌙';
    if (state.timePeriod === 'custom' && state.customTime) {
      const [hrs, mins] = state.customTime.split(':').map(Number);
      const isPm = hrs >= 12;
      const displayHrs = hrs % 12 || 12;
      const displayMins = String(mins).padStart(2, '0');
      return `${displayHrs}:${displayMins} ${isPm ? 'PM' : 'AM'} ⏰`;
    }
    return 'Not selected yet';
  };

  // Format Activity String
  const getActivityName = () => {
    switch (state.activity) {
      case 'coffee': return 'Coffee Date ☕';
      case 'dinner': return 'Dinner Diner Date 🍝';
      case 'movie': return 'Cozy Movie Cinema 🎬';
      case 'walk': return 'Sweet Nature Walking 🌳';
      case 'ice_cream': return 'Cold Gelato Sweet Treat 🍦';
      case 'surprise': return 'Exciting Mystery Surprise 🎁';
      default: return 'Cute Adventure 🐾';
    }
  };

  const handleConfirmClick = () => {
    playMeow('excited', muteAudio);
    onConfirm();
  };

  const handleModifyClick = () => {
    playMeow('short', muteAudio);
    onModify();
  };

  return (
    <div className="flex flex-col items-center justify-center py-2 select-none w-full max-w-md mx-auto">
      
      {/* Title */}
      <div className="text-center mb-4">
        <motion.p
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-2xl md:text-3xl font-extrabold text-rose-500 flex items-center justify-center gap-1 px-4 leading-tight"
        >
          Looks like we have a date, Aishwarya! 💕
        </motion.p>
        <p className="text-xs text-gray-400 mt-1">Review our cute adventure certificate below</p>
      </div>

      {/* Cuddling cats mascot */}
      <div className="h-36 w-full flex items-center justify-center overflow-visible mb-4">
        <ReactiveCatIllustration mood="cuddling" className="w-48 h-48" />
      </div>

      {/* Certificate RSVP Card with glassmorphism */}
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', delay: 0.2 }}
        className="relative w-full bg-gradient-to-br from-white/90 to-pink-50/70 backdrop-blur-md border-2 border-dashed border-rose-200/80 rounded-3xl p-6 shadow-xl overflow-hidden"
      >
        {/* Adorable watermark background paw stamps */}
        <div className="absolute -bottom-8 -left-8 text-pink-200/20 rotate-45">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 14c-1.66 0-3 1.34-3 3v.5c0 .83.67 1.5 1.5 1.5h3c.83 0 1.5-.67 1.5-1.5v-.5c0-1.66-1.34-3-3-3z"/>
          </svg>
        </div>
        
        {/* Envelope stamp wax replica decoration */}
        <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-rose-400 border border-white shadow flex items-center justify-center transform rotate-12 scale-90">
          <Heart className="w-5 h-5 text-white fill-current animate-bounce" />
        </div>

        {/* Rows of choices */}
        <div className="flex flex-col gap-4 relative z-10 text-left">
          
          {/* Row 1: Date */}
          <div className="flex items-start gap-3 pb-3 border-b border-rose-100/60">
            <div className="p-2.5 bg-rose-100 text-rose-500 rounded-xl">
              <Calendar className="w-4.5 h-4.5" />
            </div>
            <div>
              <p className="text-[10px] tracking-wider uppercase font-extrabold text-rose-400">🐾 Chosen Date</p>
              <p className="text-sm font-bold text-gray-800 leading-tight mt-0.5">{getReadableDate(state.date)}</p>
            </div>
          </div>

          {/* Row 2: Time */}
          <div className="flex items-start gap-3 pb-3 border-b border-rose-100/60">
            <div className="p-2.5 bg-rose-100 text-rose-500 rounded-xl">
              <Clock className="w-4.5 h-4.5" />
            </div>
            <div>
              <p className="text-[10px] tracking-wider uppercase font-extrabold text-rose-400">🐾 Chosen Time</p>
              <p className="text-sm font-bold text-gray-800 leading-tight mt-0.5">{getReadableTime()}</p>
            </div>
          </div>

          {/* Row 3: Activity */}
          <div className="flex items-start gap-3 pb-3 border-b border-rose-100/60">
            <div className="p-2.5 bg-rose-100 text-rose-500 rounded-xl">
              <Smile className="w-4.5 h-4.5" />
            </div>
            <div>
              <p className="text-[10px] tracking-wider uppercase font-extrabold text-rose-400">🐾 Chosen Activity</p>
              <p className="text-sm font-bold text-gray-800 leading-tight mt-0.5">{getActivityName()}</p>
            </div>
          </div>

          {/* Row 4: Location */}
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-rose-100 text-rose-500 rounded-xl">
              <MapPin className="w-4.5 h-4.5" />
            </div>
            <div>
              <p className="text-[10px] tracking-wider uppercase font-extrabold text-rose-400">🐾 Rendezvous Location</p>
              <p className="text-sm font-bold text-gray-800 leading-snug mt-0.5">
                {state.location || 'To be selected together'}
              </p>
            </div>
          </div>

        </div>

      </motion.div>

      {/* Button controls */}
      <div className="flex flex-col w-full gap-3 mt-8 px-2">
        
        {/* Master Confirm Date Button */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleConfirmClick}
          className="w-full py-4 bg-gradient-to-r from-pink-400 via-rose-400 to-rose-500 hover:from-pink-500 hover:to-rose-600 text-white text-base font-extrabold rounded-2xl shadow-lg hover:shadow-rose-200 cursor-pointer flex items-center justify-center gap-2"
          type="button"
        >
          <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: '4s' }} />
          Confirm Date 😺
        </motion.button>

        {/* Modify changes button */}
        <button
          onClick={handleModifyClick}
          className="w-full py-3.5 bg-stone-50 hover:bg-stone-100 border border-pink-200 text-gray-700 font-bold text-sm rounded-2xl cursor-pointer flex items-center justify-center gap-2 transition-all"
          type="button"
        >
          <Edit3 className="w-4 h-4 text-pink-400 card-bounce" />
          Make Changes 🐾
        </button>

      </div>
    </div>
  );
};
