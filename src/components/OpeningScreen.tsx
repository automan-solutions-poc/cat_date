/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart } from 'lucide-react';
import { WalkingCatIllustration } from './CatIllustrations';
import { playMeow, playClick } from '../utils/audio';

interface OpeningScreenProps {
  onNext: () => void;
  muteAudio: boolean;
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({ onNext, muteAudio }) => {
  const [showInvitation, setShowInvitation] = useState(false);
  const [showWalkCat, setShowWalkCat] = useState(false);
  const [showAdventureText, setShowAdventureText] = useState(false);

  // Staggered reveal of text and cat
  useEffect(() => {
    const t1 = setTimeout(() => setShowInvitation(true), 1200);
    const t2 = setTimeout(() => setShowWalkCat(true), 2400);
    const t3 = setTimeout(() => {
      setShowAdventureText(true);
      // Play a cute welcome chime/meow when the final button is about to stand out
      playMeow('cute', muteAudio);
    }, 4200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [muteAudio]);

  const handleStart = () => {
    playMeow('happy', muteAudio);
    onNext();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] py-6 text-center select-none">
      
      {/* Step 1: Hey greeting */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="mb-4"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-100/60 dark:bg-rose-950/20 text-rose-600 dark:text-rose-300 rounded-full font-bold text-sm border border-rose-200/50">
          Welcome! <Heart className="w-4 h-4 fill-current text-rose-500 animate-pulse" />
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-800 dark:text-white mt-3">
          Hey Aishwarya <span className="text-rose-400">🐱💕</span>
        </h1>
      </motion.div>

      {/* Step 2: Wonder invitation text */}
      {showInvitation && (
        <motion.p
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-base md:text-lg text-gray-600 dark:text-gray-300 font-medium max-w-sm px-4 leading-relaxed mb-6"
        >
          I was wondering if you'd like to spend some time together...
        </motion.p>
      )}

      {/* Step 3: Walking Cat Container */}
      <div className="h-44 w-full flex items-center justify-center overflow-hidden my-4 relative">
        {showWalkCat && (
          <motion.div
            initial={{ x: '-120%', opacity: 0 }}
            animate={{ x: '0%', opacity: 1 }}
            transition={{ duration: 2.2, type: 'spring', stiffness: 35 }}
            className="w-48 h-48 flex items-center justify-center"
          >
            <WalkingCatIllustration />
          </motion.div>
        )}
      </div>

      {/* Step 4: Adventure text & start button */}
      {showAdventureText && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mt-2 z-10"
        >
          <p className="text-xl md:text-2xl font-bold text-rose-500 dark:text-rose-400 flex items-center gap-2 mb-6">
            <Sparkles className="w-5 h-5 animate-bounce text-amber-400" />
            Let's plan our little adventure ✨
          </p>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleStart}
            onMouseEnter={() => playClick(muteAudio)}
            className="relative px-8 py-4 bg-gradient-to-r from-pink-400 to-rose-500 hover:from-pink-500 hover:to-rose-600 text-white font-extrabold text-lg rounded-full shadow-lg hover:shadow-rose-300/40 cursor-pointer select-none border border-transparent transition-all overflow-hidden group flex items-center gap-2"
          >
            {/* Soft inner glow on hover */}
            <div className="absolute inset-0 w-full h-full bg-white/20 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            Let's Go 🐾
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};
