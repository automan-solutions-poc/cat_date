/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Sparkles, Navigation, Star } from 'lucide-react';
import { LocationSuggestion } from '../types';
import { ReactiveCatIllustration } from './CatIllustrations';
import { playMeow, playClick } from '../utils/audio';

interface StepChooseLocationProps {
  location: string;
  onLocationChange: (val: string) => void;
  onNext: () => void;
  onBack: () => void;
  muteAudio: boolean;
}

export const StepChooseLocation: React.FC<StepChooseLocationProps> = ({
  location,
  onLocationChange,
  onNext,
  onBack,
  muteAudio,
}) => {
  const suggestions: LocationSuggestion[] = [
    {
      name: 'The Whiskers Corner Cafe ☕😸',
      address: 'Cute cat café with matcha lattes & kitty snuggles',
      emoji: '🐾',
    },
    {
      name: 'Secret Sunset Hilltop 🌸🌅',
      address: 'Panoramic views and warm lavender skies',
      emoji: '✨',
    },
    {
      name: 'Cozy Riverside Boardwalk 🌳🍂',
      address: 'Cool autumn breezes, tall trees, holding warm hands',
      emoji: '🍁',
    },
    {
      name: 'Sweet Gelato Haven 🍦💖',
      address: 'Gourmet cones with lots of colorful sprinkles',
      emoji: '🍓',
    },
    {
      name: 'Skyline Fairy-Light Park 🎬✨',
      address: 'Surrounded by twinkly light lanterns & soft blankets',
      emoji: '💫',
    },
  ];

  const handleSuggestionClick = (name: string) => {
    playMeow('cute', muteAudio);
    onLocationChange(name);
  };

  return (
    <div className="flex flex-col items-center justify-center py-2 select-none w-full max-w-md mx-auto">
      
      {/* Title */}
      <div className="text-center mb-4">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white flex items-center justify-center gap-1.5 px-4">
          Where shall our adventure begin? 📍
        </h2>
        <p className="text-xs text-gray-400 mt-1 font-medium">Type any spot or tap a suggested cat-favorite below</p>
      </div>

      {/* Reactive Mascot Area */}
      <div className="h-32 w-full flex items-center justify-center mb-4 overflow-visible">
        {location ? (
          <motion.div
            key="explorer-cat-active"
            initial={{ scale: 0.8, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            className="flex flex-col items-center justify-center"
          >
            <ReactiveCatIllustration mood="explorer" className="w-28 h-28" />
            <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full shadow-sm mt-1 flex items-center gap-1">
              <Navigation className="w-3 h-3 animate-pulse text-emerald-500" />
              Adventure locked! Let's navigate! 🗺️
            </span>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center">
            <ReactiveCatIllustration mood="shy" className="w-28 h-28" />
            <span className="text-[11px] text-gray-400 italic">"Gazing at the map, waiting for our target! 🗺️"</span>
          </div>
        )}
      </div>

      {/* Custom Input Field with MapPin icon wrapper */}
      <div className="w-full px-2 mb-5">
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-rose-400">
            <MapPin className="w-5 h-5 animate-bounce" style={{ animationDuration: '3s' }} />
          </div>
          <input
            type="text"
            placeholder="Type meeting spot... (e.g. Grandma's bakery, Central park)"
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 bg-white/80 border border-pink-200 outline-none text-gray-800 rounded-2xl font-bold text-sm tracking-wide focus:ring-2 focus:ring-rose-300 focus:bg-white focus:border-rose-400 transition-all shadow-sm placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Suggestions Slider List */}
      <div className="w-full px-2 flex flex-col gap-2.5">
        <p className="text-[10px] uppercase font-bold tracking-wider text-rose-500 text-left px-1">Suggested Spots</p>
        
        <div className="flex flex-col gap-2 max-h-52 overflow-y-auto pr-1">
          {suggestions.map((sug, idx) => {
            const isMatched = location === sug.name;

            return (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.01, x: 2 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => handleSuggestionClick(sug.name)}
                className={`p-3 text-left rounded-xl border flex items-start gap-2.5 cursor-pointer transition-all ${
                  isMatched
                    ? 'bg-rose-400 border-rose-300 text-white shadow-md'
                    : 'bg-white/70 hover:bg-rose-50/50 border-pink-100 text-gray-800'
                }`}
                type="button"
              >
                {/* Custom circular bullet */}
                <div className={`p-2 rounded-lg text-sm shrink-0 flex items-center justify-center ${
                  isMatched ? 'bg-rose-500 text-white' : 'bg-pink-100 text-pink-600'
                }`}>
                  <span aria-hidden="true">{sug.emoji}</span>
                </div>

                <div className="min-w-0">
                  <p className="font-extrabold text-[13px] leading-tight flex items-center gap-1">
                    {sug.name}
                    {isMatched && <Star className="w-3 h-3 fill-current text-yellow-300 animate-spin" />}
                  </p>
                  <p className={`text-[11px] mt-0.5 truncate ${isMatched ? 'text-rose-100' : 'text-gray-400'}`}>
                    {sug.address}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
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
            playMeow('double', muteAudio);
            onNext();
          }}
          disabled={!location.trim()}
          className={`flex-1 px-6 py-3 rounded-full text-white font-bold text-sm text-center shadow-md transition-all cursor-pointer ${
            location.trim()
              ? 'bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 shadow-rose-100'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
          }`}
          type="button"
        >
          {location.trim() ? 'See Planner Summary ✨' : 'Enter a sweet location 😸'}
        </button>
      </div>
    </div>
  );
};
