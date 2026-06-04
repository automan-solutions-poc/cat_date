/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

// Cute CSS Animations injected specifically for illustrations
export const CatStyleAnimations: React.FC = () => {
  return (
    <style dangerouslySetInnerHTML={{ __html: `
      @keyframes cat-tail-wag {
        0%, 100% { transform: rotate(0deg); }
        50% { transform: rotate(15deg); }
      }
      @keyframes cat-ear-twitch {
        0%, 90%, 100% { transform: rotate(0deg); }
        93% { transform: rotate(-5deg); }
        96% { transform: rotate(5deg); }
      }
      @keyframes cat-purr-breathe {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02) translateY(-1px); }
      }
      @keyframes cat-paw-wave {
        0%, 100% { transform: translateY(0) rotate(0deg); }
        50% { transform: translateY(-4px) rotate(-8deg); }
      }
      @keyframes cat-walk {
        0% { transform: translateX(-120%) rotate(0deg); }
        25% { transform: translateX(-60%) translateY(-5px) rotate(2deg); }
        50% { transform: translateX(0px) translateY(0px) rotate(-1deg); }
        75% { transform: translateX(60%) translateY(-5px) rotate(2deg); }
        100% { transform: translateX(120%) rotate(0deg); }
      }
      @keyframes cat-legs {
        0%, 100% { transform: rotate(-8deg); }
        50% { transform: rotate(8deg); }
      }
      @keyframes floating-z {
        0% { transform: translate(0, 0) scale(0.6); opacity: 0; }
        50% { opacity: 0.8; }
        100% { transform: translate(15px, -30px) scale(1.2); opacity: 0; }
      }
      @keyframes cuddles-heart {
        0% { transform: translateY(0) scale(0.8); opacity: 0; }
        50% { opacity: 1; }
        100% { transform: translateY(-20px) scale(1.1); opacity: 0; }
      }
      .animate-tail { animation: cat-tail-wag 2s ease-in-out infinite; transform-origin: 30px 170px; }
      .animate-ear-left { animation: cat-ear-twitch 4s ease-in-out infinite; transform-origin: 65px 45px; }
      .animate-ear-right { animation: cat-ear-twitch 4s ease-in-out infinite; transform-origin: 135px 45px; }
      .animate-breathe { animation: cat-purr-breathe 2.5s ease-in-out infinite; transform-origin: center bottom; }
      .animate-paw-left { animation: cat-paw-wave 1.6s ease-in-out infinite; transform-origin: 75px 150px; }
      .animate-paw-right { animation: cat-paw-wave 1.6s ease-in-out infinite 0.8s; transform-origin: 125px 150px; }
      .cat-leg-front { animation: cat-legs 0.5s ease-in-out infinite; transform-origin: top center; }
      .cat-leg-back { animation: cat-legs 0.5s ease-in-out infinite 0.25s; transform-origin: top center; }
      .animate-z1 { animation: floating-z 3s ease-in-out infinite; }
      .animate-z2 { animation: floating-z 3s ease-in-out infinite 1.5s; }
      .animate-cuddles-heart { animation: cuddles-heart 2s ease-in-out infinite; }
    `}} />
  );
};

interface CatProps {
  className?: string;
  mood?: 'happy' | 'shy' | 'excited' | 'sleeping' | 'explorer' | 'cuddling';
}

// 1. Walking Cat for Welcome Screen list
export const WalkingCatIllustration: React.FC<{ className?: string }> = ({ className = 'w-48 h-48' }) => {
  return (
    <div className={`relative ${className} overflow-hidden flex items-center justify-center p-3`}>
      <CatStyleAnimations />
      {/* Container walking sideways */}
      <svg
        viewBox="0 0 240 180"
        className="w-full h-full drop-shadow-md"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Cat body/head combo styled walking right */}
        <g className="animate-breathe">
          {/* Tail */}
          <path
            d="M50 110 C20 110, 15 60, 25 40 C30 30, 42 35, 38 50 C32 65, 35 100, 55 105 Z"
            fill="#E784A2"
            className="animate-tail"
          />

          {/* Body */}
          <rect x="50" y="80" width="110" height="60" rx="30" fill="#fcf6ec" />
          {/* Paw Back Left */}
          <rect x="65" y="135" width="14" height="25" rx="7" fill="#ebd6bf" className="cat-leg-back" />
          {/* Paw Back Right */}
          <rect x="130" y="135" width="14" height="25" rx="7" fill="#ebd6bf" className="cat-leg-back" />
          {/* Paw Front Left */}
          <rect x="80" y="137" width="14" height="25" rx="7" fill="#f3e5d8" className="cat-leg-front" />
          {/* Paw Front Right */}
          <rect x="115" y="137" width="14" height="25" rx="7" fill="#f3e5d8" className="cat-leg-front" />

          {/* Head */}
          <circle cx="160" cy="80" r="35" fill="#fcf6ec" />
          
          {/* Ears */}
          <path d="M135 60 L130 25 L150 50 Z" fill="#ebd6bf" className="animate-ear-left" />
          <path d="M185 60 L190 25 L170 50 Z" fill="#ebd6bf" className="animate-ear-right" />
          {/* Inner Ears */}
          <path d="M138 56 L134 32 L146 48 Z" fill="#fca5a5" />
          <path d="M182 56 L186 32 L174 48 Z" fill="#fca5a5" />

          {/* Eyes (Happy winking eyes) */}
          <path d="M152 75 Q158 81 164 75" stroke="#4b5563" strokeWidth="3" strokeLinecap="round" />
          <path d="M172 75 Q178 81 184 75" stroke="#4b5563" strokeWidth="3" strokeLinecap="round" />
          
          {/* Cute Nose + Mouth */}
          <path d="M168 81 L170 83 L172 81" stroke="#fb7185" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M165 87 Q168 90 170 87" stroke="#4b5563" strokeWidth="2" strokeLinecap="round" />
          <path d="M170 87 Q172 90 175 87" stroke="#4b5563" strokeWidth="2" strokeLinecap="round" />

          {/* Rosy cheeks */}
          <circle cx="148" cy="84" r="5" fill="#fca5a5" opacity="0.6" />
          <circle cx="188" cy="84" r="5" fill="#fca5a5" opacity="0.6" />

          {/* Whisker lines */}
          <line x1="192" y1="80" x2="204" y2="78" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="192" y1="84" x2="206" y2="85" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="128" y1="80" x2="116" y2="78" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="128" y1="84" x2="114" y2="85" stroke="#cbd5e1" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
};

// 2. Playful reactive cat for steps
export const ReactiveCatIllustration: React.FC<CatProps> = ({ className = 'w-48 h-48', mood = 'happy' }) => {
  return (
    <div className={`relative ${className} flex items-center justify-center`}>
      <CatStyleAnimations />
      
      {/* 2a. SLEEPING CAT */}
      {mood === 'sleeping' && (
        <div className="relative w-full h-full flex flex-col items-center justify-center">
          {/* Rising Snoores */}
          <span className="absolute text-pink-400 font-bold text-sm animate-z1 top-8 right-12 select-none">zZ</span>
          <span className="absolute text-pink-300 font-bold text-xs animate-z2 top-14 right-6 select-none">zZ</span>
          
          <svg viewBox="0 0 200 160" className="w-full h-full drop-shadow-sm" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g className="animate-breathe">
              {/* Coiled body and tail */}
              <ellipse cx="100" cy="110" rx="65" ry="32" fill="#fff" />
              <ellipse cx="100" cy="110" rx="55" ry="25" fill="#fdfbf9" />
              
              {/* Sleeping Head tucked in */}
              <circle cx="130" cy="95" r="28" fill="#fff" />
              
              {/* Tiny Ears */}
              <path d="M110 75 Q115 65 125 73" stroke="#fecdd3" strokeWidth="4" strokeLinecap="round" fill="#fff" />
              <path d="M140 73 Q148 65 152 75" stroke="#fecdd3" strokeWidth="4" strokeLinecap="round" fill="#fff" />

              {/* Closed cute eyes */}
              <path d="M118 96 Q122 101 126 96" stroke="#fb7185" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M136 96 Q140 101 144 96" stroke="#fb7185" strokeWidth="2.5" strokeLinecap="round" />

              {/* Cheeks */}
              <circle cx="114" cy="100" r="3" fill="#fca5a5" opacity="0.6" />
              <circle cx="146" cy="100" r="3" fill="#fca5a5" opacity="0.6" />

              {/* Nose/mouth */}
              <path d="M131 100 Q130 102 129 101" stroke="#fca5a5" strokeWidth="2" strokeLinecap="round" />
              
              {/* Sleepy tail wrapped around bottom */}
              <path d="M48 112 C40 115, 50 142, 90 142 C125 142, 140 135, 142 125" stroke="#ebd6bf" strokeWidth="10" strokeLinecap="round" fill="none" />
            </g>
          </svg>
        </div>
      )}

      {/* 2b. HAPPY/CELEBRATION CAT */}
      {mood === 'happy' && (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g className="animate-breathe">
            {/* Tail */}
            <path d="M165 140 C190 140, 195 90, 185 75 C180 68, 170 72, 174 80 C180 92, 175 125, 155 128" stroke="#E784A2" strokeWidth="8" strokeLinecap="round" fill="none" className="animate-tail" />
            
            {/* Feet */}
            <rect x="68" y="152" width="15" height="20" rx="7.5" fill="#f3e5d8" />
            <rect x="117" y="152" width="15" height="20" rx="7.5" fill="#f3e5d8" />

            {/* Base Body */}
            <path d="M60 160 C50 100, 150 100, 140 160 Z" fill="#fff" />
            <path d="M70 160 C63 115, 137 115, 130 160 Z" fill="#faf5f0" />

            {/* Head */}
            <ellipse cx="100" cy="90" rx="42" ry="35" fill="#fff" />
            
            {/* Cute Ears with wiggle */}
            <g className="animate-ear-left">
              <path d="M65 70 Q55 35 78 58 Z" fill="#fff" />
              <path d="M68 67 Q61 44 75 59 Z" fill="#fca5a5" />
            </g>
            <g className="animate-ear-right">
              <path d="M135 70 Q145 35 122 58 Z" fill="#fff" />
              <path d="M132 67 Q139 44 125 59 Z" fill="#fca5a5" />
            </g>

            {/* Contented eyes curve */}
            <path d="M80 88 Q86 82 92 88" stroke="#4b5563" strokeWidth="3" strokeLinecap="round" />
            <path d="M108 88 Q114 82 120 88" stroke="#4b5563" strokeWidth="3" strokeLinecap="round" />

            {/* Cute Nose and blushing spots */}
            <polygon points="98,95 102,95 100,98" fill="#fb7185" />
            <path d="M96 100 Q100 103 104 100" stroke="#4b5563" strokeWidth="2" strokeLinecap="round" />
            <path d="M104 100 Q108 103 112 100" stroke="#4b5563" strokeWidth="2" strokeLinecap="round" />
            <circle cx="76" cy="96" r="6" fill="#fca5a5" opacity="0.65" />
            <circle cx="124" cy="96" r="6" fill="#fca5a5" opacity="0.65" />

            {/* Cute waving paws! */}
            <g className="animate-paw-left">
              <rect x="52" y="110" width="16" height="28" rx="8" fill="#fff" transform="rotate(-30 52 110)" />
              <circle cx="53" cy="113" r="3" fill="#fca5a5" />
            </g>
            <g className="animate-paw-right">
              <rect x="132" y="110" width="16" height="28" rx="8" fill="#fff" transform="rotate(30 132 110)" />
              <circle cx="147" cy="113" r="3" fill="#fca5a5" />
            </g>
          </g>
        </svg>
      )}

      {/* 2c. SHY BLUSHING CAT */}
      {mood === 'shy' && (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g className="animate-breathe">
            {/* Cozy body */}
            <path d="M60 160 C50 110, 150 110, 140 160 Z" fill="#fef08a" opacity="0.2" />
            <path d="M60 160 C50 110, 150 110, 140 160 Z" fill="#fff" />
            <path d="M72 160 C65 125, 135 125, 128 160 Z" fill="#faf5f0" />

            {/* Head */}
            <circle cx="100" cy="92" r="38" fill="#fff" />

            {/* Big blushing spheres */}
            <circle cx="75" cy="100" r="10" fill="#fca5a5" opacity="0.8" className="animate-pulse" />
            <circle cx="125" cy="100" r="10" fill="#fca5a5" opacity="0.8" className="animate-pulse" />

            {/* Ears */}
            <path d="M66 69 Q58 35 78 57 Z" fill="#fff" />
            <path d="M134 69 Q142 35 122 57 Z" fill="#fff" />

            {/* Shy/surprised circular cute eyes */}
            <circle cx="85" cy="85" r="4" fill="#1f2937" />
            <circle cx="115" cy="85" r="4" fill="#1f2937" />
            {/* Blimmers in eyes */}
            <circle cx="83.5" cy="83.5" r="1.5" fill="#fff" />
            <circle cx="113.5" cy="113.5" r="1.5" fill="#fff" />

            {/* Covered paws looking peaky */}
            <g className="animate-breathe">
              <rect x="76" y="104" width="22" height="15" rx="7.5" fill="#fff" stroke="#ebd6bf" strokeWidth="1.5" />
              <rect x="102" y="104" width="22" height="15" rx="7.5" fill="#fff" stroke="#ebd6bf" strokeWidth="1.5" />
            </g>

            {/* Cute mouth hiding */}
            <path d="M96 95 Q100 92 104 95" stroke="#fb7185" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </svg>
      )}

      {/* 2d. EXCITED / LET'S GO CAT */}
      {mood === 'excited' && (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g className="animate-breathe">
            {/* Happy paws raise up */}
            <path d="M60 160 C50 100, 150 100, 140 160 Z" fill="#fff" />
            <ellipse cx="100" cy="85" rx="42" ry="34" fill="#fff" />
            
            {/* Stars spark around */}
            <path d="M40 50 L42 42 L50 40 L42 38 L40 30 L38 38 L30 40 L38 42 Z" fill="#fde047" className="animate-bounce" />
            <path d="M160 60 L162 52 L170 50 L162 48 L160 40 L158 48 L150 50 L158 52 Z" fill="#fde047" className="animate-bounce" />

            {/* Sharp excited cat ears */}
            <path d="M66 65 L50 30 L80 50 Z" fill="#fff" />
            <path d="M134 65 L150 30 L120 50 Z" fill="#fff" />
            <path d="M69 62 L57 38 L76 50 Z" fill="#fca5a5" />
            <path d="M131 62 L143 38 L124 50 Z" fill="#fca5a5" />

            {/* Sparkly hyper eyes (stars or big circles) */}
            <circle cx="84" cy="80" r="7" fill="#4b5563" />
            <circle cx="116" cy="80" r="7" fill="#4b5563" />
            {/* Dual sparkling highlights */}
            <circle cx="82" cy="78" r="2.5" fill="#fff" />
            <circle cx="86" cy="82" r="1.2" fill="#fff" />
            <circle cx="114" cy="78" r="2.5" fill="#fff" />
            <circle cx="118" cy="82" r="1.2" fill="#fff" />

            {/* Excited big open mouth */}
            <path d="M94 92 C94 104, 106 104, 106 92 Z" fill="#fb7185" />
            {/* Teeth cute point */}
            <path d="M96 92 L100 95 L104 92" fill="#fff" />

            {/* Double paws throwing upwards */}
            <ellipse cx="70" cy="115" rx="12" ry="12" fill="#fff" stroke="#cbd5e1" strokeWidth="1" />
            <ellipse cx="130" cy="115" rx="12" ry="12" fill="#fff" stroke="#cbd5e1" strokeWidth="1" />
            <path d="M64 114 Q70 108 76 114" stroke="#fb7185" strokeWidth="2" />
            <path d="M124 114 Q130 108 136 114" stroke="#fb7185" strokeWidth="2" />
          </g>
        </svg>
      )}

      {/* 2e. EXPLORER CAT WITH CAP (Location / Adventure Step) */}
      {mood === 'explorer' && (
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Compass / Pins around */}
          <g className="animate-breathe">
            <path d="M60 160 C50 100, 150 100, 140 160 Z" fill="#fff" />
            <ellipse cx="100" cy="90" rx="42" ry="34" fill="#fff" />
            
            {/* Cute Yellow/Green Explore Cap */}
            <path d="M68 70 C68 55, 132 55, 132 70" fill="#a7f3d0" />
            <ellipse cx="100" cy="58" rx="8" ry="4" fill="#059669" />
            {/* Visor of cap */}
            <path d="M62 70 C62 76, 138 76, 138 70" fill="#34d399" />

            {/* Ears popping from cap side */}
            <path d="M62 60 L50 40 L69 52 Z" fill="#fff" />
            <path d="M138 60 L150 40 L131 52 Z" fill="#fff" />

            {/* Cat face with spy glass look */}
            <path d="M80 88 A6 6 0 0 1 92 88" stroke="#4b5563" strokeWidth="3" strokeLinecap="round" />
            <path d="M108 88 A6 6 0 0 1 120 88" stroke="#4b5563" strokeWidth="3" strokeLinecap="round" />
            
            {/* Whiskers */}
            <line x1="140" y1="94" x2="152" y2="92" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="140" y1="99" x2="153" y2="100" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="60" y1="94" x2="48" y2="92" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="60" y1="99" x2="47" y2="100" stroke="#cbd5e1" strokeWidth="2" />

            {/* Rosy cheeks */}
            <circle cx="76" cy="94" r="5" fill="#fca5a5" opacity="0.6" />
            <circle cx="124" cy="94" r="5" fill="#fca5a5" opacity="0.6" />

            {/* Nose + smiley mouth */}
            <polygon points="98,96 102,96 100,98" fill="#fb7185" />
            <path d="M96 102 Q100 105 104 102" stroke="#4b5563" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </g>
        </svg>
      )}

      {/* 2f. TWO CUDDLING CATS for confirmation */}
      {mood === 'cuddling' && (
        <div className="relative w-full h-full flex flex-col items-center justify-center">
          {/* Floating animated hearts */}
          <span className="absolute animate-cuddles-heart text-red-400 text-lg top-4 left-10 select-none">❤️</span>
          <span className="absolute animate-cuddles-heart text-pink-400 text-md top-8 right-12 select-none" style={{ animationDelay: '0.8s' }}>💖</span>
          <span className="absolute animate-cuddles-heart text-red-300 text-xs bottom-16 left-6 select-none" style={{ animationDelay: '1.4s' }}>💕</span>
          
          <svg viewBox="0 0 240 180" className="w-full h-full drop-shadow-sm" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Left Cat (Pinkish Cream) */}
            <g className="animate-breathe" style={{ animationDelay: '0.2s' }}>
              <path d="M50 140 C42 100, 110 100, 102 140 Z" fill="#ffe4e6" />
              <circle cx="76" cy="95" r="28" fill="#ffe4e6" />
              {/* Ears */}
              <path d="M54 75 Q48 50 63 66 Z" fill="#ffe4e6" />
              <path d="M98 75 Q104 50 89 66 Z" fill="#ffe4e6" />
              {/* Sleeping eye */}
              <path d="M64 96 Q70 100 74 95" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" />
              <path d="M82 96 Q86 100 90 95" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" />
              <circle cx="76" cy="102" r="2" fill="#fb7185" />
            </g>

            {/* Right Cat (Pure White, leaning in) */}
            <g className="animate-breathe">
              <path d="M120 140 C110 95, 182 95, 172 140 Z" fill="#fff" />
              {/* Leaning head */}
              <circle cx="140" cy="90" r="28" fill="#fff" />
              {/* Ears */}
              <path d="M118 70 Q112 45 127 61 Z" fill="#fff" />
              <path d="M162 70 Q168 45 153 61 Z" fill="#fff" />
              {/* Smiling closed eye */}
              <path d="M128 92 Q132 87 136 92" stroke="#4b5563" strokeWidth="2" strokeLinecap="round" />
              <path d="M146 92 Q150 87 154 92" stroke="#4b5563" strokeWidth="2" strokeLinecap="round" />
              {/* Blush */}
              <circle cx="128" cy="96" r="3" fill="#fca5a5" opacity="0.8" />
              <circle cx="154" cy="96" r="3" fill="#fca5a5" opacity="0.8" />
              {/* Nose */}
              <polygon points="139,95 141,95 140,97" fill="#fb7185" />
            </g>

            {/* Cuddles joined tail */}
            <path d="M90 140 C100 162, 120 162, 130 140" stroke="#fecdd3" strokeWidth="8" strokeLinecap="round" fill="none" />
          </svg>
        </div>
      )}
    </div>
  );
};
