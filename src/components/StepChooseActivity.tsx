/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Trophy, ShoppingBag, TreePine, Heart } from 'lucide-react';
import { ActivityOption, DateActivity } from '../types';
import { ReactiveCatIllustration } from './CatIllustrations';
import { playMeow, playClick } from '../utils/audio';

interface StepChooseActivityProps {
  selectedActivity: DateActivity | null;
  onSelectActivity: (activity: DateActivity) => void;
  onNext: () => void;
  onBack: () => void;
  muteAudio: boolean;
}

export const StepChooseActivity: React.FC<StepChooseActivityProps> = ({
  selectedActivity,
  onSelectActivity,
  onNext,
  onBack,
  muteAudio,
}) => {
  const activities: ActivityOption[] = [
    {
      id: 'coffee',
      name: 'Coffee Date ☕',
      icon: '☕',
      color: 'from-amber-100 to-amber-200 text-amber-900 border-amber-200',
      reactionMessage: 'Meow! Café aromas and deep giggles? Yes! 😽',
    },
    {
      id: 'dinner',
      name: 'Dinner 🍝',
      icon: '🍝',
      color: 'from-orange-100 to-orange-200 text-orange-900 border-orange-200',
      reactionMessage: 'Yummy tummy treats and cute candlelit tables! 🍜',
    },
    {
      id: 'movie',
      name: 'Movie 🎬',
      icon: '🎬',
      color: 'from-purple-100 to-purple-200 text-purple-900 border-purple-200',
      reactionMessage: 'Dark room cozy whispering and sharing popcorn! 🍿🖤',
    },
    {
      id: 'walk',
      name: 'Walk 🌳',
      icon: '🌳',
      color: 'from-emerald-100 to-emerald-200 text-emerald-900 border-emerald-200',
      reactionMessage: 'Holding warm hands and looking at squirrels! 🌳🐿️',
    },
    {
      id: 'ice_cream',
      name: 'Ice Cream 🍦',
      icon: '🍦',
      color: 'from-pink-100 to-pink-200 text-pink-900 border-pink-200',
      reactionMessage: 'Sweet cold brainfreeze and lots of sprinkles! 🍨',
    },
    {
      id: 'surprise',
      name: 'Surprise Me 🎁',
      icon: '🎁',
      color: 'from-violet-100 to-violet-200 text-violet-900 border-violet-200',
      reactionMessage: 'Ooooo! A super secret mystery itinerary! 🕵️‍♂️🐾',
    },
  ];

  const handleCardClick = (activityId: DateActivity) => {
    playMeow('excited', muteAudio);
    onSelectActivity(activityId);
  };

  const currentActivity = activities.find((a) => a.id === selectedActivity);

  return (
    <div className="flex flex-col items-center justify-center py-2 select-none w-full max-w-md mx-auto">
      
      {/* Title */}
      <div className="text-center mb-5">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white flex items-center justify-center gap-1.5 px-4">
          How shall we play? 😻
        </h2>
        <p className="text-xs text-gray-400 mt-1 font-medium">Select our adventure anchor</p>
      </div>

      {/* Mascot feedback bubble */}
      <div className="h-32 w-full flex items-center justify-center mb-4 overflow-visible">
        {selectedActivity ? (
          <motion.div
            key={`mascot-activity-${selectedActivity}`}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center justify-center"
          >
            <ReactiveCatIllustration mood="excited" className="w-28 h-28" />
            <span className="text-[11px] font-bold text-rose-500 bg-rose-50 border border-thin border-rose-100 px-3.5 py-1 rounded-full shadow-sm mt-1 animate-pulse">
              {currentActivity?.reactionMessage}
            </span>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center">
            <ReactiveCatIllustration mood="shy" className="w-28 h-28" />
            <span className="text-[11px] text-gray-400 italic">"Waiting for your purr-fect activity idea!"</span>
          </div>
        )}
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-2 gap-3 w-full px-2">
        {activities.map((activity) => {
          const isSelected = selectedActivity === activity.id;

          return (
            <motion.button
              key={activity.id}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleCardClick(activity.id)}
              className={`p-5 rounded-2xl flex flex-col items-center text-center border-2 transition-all cursor-pointer relative overflow-hidden ${
                isSelected
                  ? 'bg-rose-400 border-rose-300 text-white shadow-md shadow-rose-200'
                  : `bg-gradient-to-br ${activity.color} hover:shadow-md hover:scale-101`
              }`}
              type="button"
            >
              {/* Feature Icon bubble */}
              <div className={`p-3 rounded-full mb-2 bg-white/70 shadow-sm text-2xl`}>
                {activity.icon}
              </div>

              <p className="font-extrabold text-sm tracking-tight">{activity.name}</p>
              
              {isSelected && (
                <div className="absolute top-1 right-2 text-white animate-pulse">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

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
            playMeow('happy', muteAudio);
            onNext();
          }}
          disabled={!selectedActivity}
          className={`flex-1 px-6 py-3 rounded-full text-white font-bold text-sm text-center shadow-md transition-all cursor-pointer ${
            selectedActivity
              ? 'bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
          }`}
          type="button"
        >
          {selectedActivity ? 'Next Step: Pick Location 📍' : 'Select an activity 😸'}
        </button>
      </div>
    </div>
  );
};
