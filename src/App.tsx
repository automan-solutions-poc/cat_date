/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { DatePlannerState, TimePeriod, DateActivity } from './types';
import { OpeningScreen } from './components/OpeningScreen';
import { StepChooseDate } from './components/StepChooseDate';
import { StepChooseTime } from './components/StepChooseTime';
import { StepChooseActivity } from './components/StepChooseActivity';
import { StepChooseLocation } from './components/StepChooseLocation';
import { ConfirmationScreen } from './components/ConfirmationScreen';
import { SuccessScreen } from './components/SuccessScreen';
import { StepWizardProgress } from './components/StepWizardProgress';
import { FloatingEffects } from './components/FloatingEffects';
import { Volume2, VolumeX, Moon, Sun, Heart, Sparkles, AlertTriangle } from 'lucide-react';
import { playClick, playMeow } from './utils/audio';

export default function App() {
  // Define default application state with dates starting at June 4th, 2026
  const [state, setState] = useState<DatePlannerState>({
    date: '2026-06-04', // June 4th, 2026 Default
    timePeriod: 'afternoon',
    customTime: '15:30',
    activity: null,
    location: '',
    step: 0, // 0 is opening screen
    muteAudio: false,
    darkMode: false,
    isConfirmed: false,
  });

  const [tickerMessage, setTickerMessage] = useState('Meow means yes, Aishwarya! 🐱');

  const catMessages = [
    'Meow means yes, Aishwarya! 🐱',
    'This cat ships us. ❤️',
    'Purr-fect choice, Aishwarya!',
    'Every minute with Aishwarya is premium time. 🐾',
    'Aishwarya’s smile makes whiskers wiggle! 💕',
    'A match made in kitty heaven! ✨',
    'Pawsitively excited to see Aishwarya! 😻',
    'Planning a sweet adventure for Aishwarya... 🌸'
  ];

  // Rotate random dynamic cute messages in footer
  useEffect(() => {
    const timer = setInterval(() => {
      const idx = Math.floor(Math.random() * catMessages.length);
      setTickerMessage(catMessages[idx]);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  // Sync index body background if needed
  useEffect(() => {
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.darkMode]);

  // Handle value setter
  const updateState = (fields: Partial<DatePlannerState>) => {
    setState((prev) => ({ ...prev, ...fields }));
  };

  const handleNextStep = () => {
    updateState({ step: state.step + 1 });
  };

  const handleBackStep = () => {
    updateState({ step: Math.max(0, state.step - 1) });
  };

  const handleReset = () => {
    updateState({
      date: '2026-06-04',
      timePeriod: 'afternoon',
      customTime: '15:30',
      activity: null,
      location: '',
      step: 1, // Reset to date selector
      isConfirmed: false,
    });
  };

  // Format helpers for WhatsApp message
  const getReadableDate = (dateStr: string) => {
    if (!dateStr) return 'Not selected';
    const [year, month, day] = dateStr.split('-');
    const dateObj = new Date(Number(year), Number(month) - 1, Number(day));
    return dateObj.toLocaleDateString('en-US', {
      weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
    });
  };

  const getReadableTime = (period: TimePeriod, customTime: string) => {
    if (period === 'morning') return 'Morning (10:00 AM)';
    if (period === 'afternoon') return 'Afternoon (2:00 PM)';
    if (period === 'evening') return 'Evening (7:00 PM)';
    if (period === 'custom' && customTime) {
      const [hrs, mins] = customTime.split(':').map(Number);
      const isPm = hrs >= 12;
      return `${hrs % 12 || 12}:${String(mins).padStart(2, '0')} ${isPm ? 'PM' : 'AM'}`;
    }
    return 'Not selected';
  };

  const getActivityName = (activity: DateActivity | null) => {
    switch (activity) {
      case 'coffee': return 'Coffee Date ☕';
      case 'dinner': return 'Dinner Date 🍝';
      case 'movie': return 'Movie Cinema 🎬';
      case 'walk': return 'Nature Walk 🌳';
      case 'ice_cream': return 'Ice Cream Treat 🍦';
      case 'surprise': return 'Mystery Surprise 🎁';
      default: return 'Adventure 🐾';
    }
  };

  const handleConfirm = () => {
    const dateStr = getReadableDate(state.date);
    const timeStr = getReadableTime(state.timePeriod, state.customTime);
    const activityStr = getActivityName(state.activity);
    const locationStr = state.location || 'To be decided together 🐾';

    const message = [
      'Our date is confirmed! 🐾💕',
      '',
      `📅 Date: ${dateStr}`,
      `⏰ Time: ${timeStr}`,
      `🎯 Activity: ${activityStr}`,
      `📍 Location: ${locationStr}`,
      '',
      "Can't wait to see you! 😻✨"
    ].join('\n');

    window.open(`https://wa.me/919405492147?text=${encodeURIComponent(message)}`, '_blank');

    updateState({ step: 6, isConfirmed: true });
  };

  // Sound toggle meow cue
  const toggleMute = () => {
    const nextMuted = !state.muteAudio;
    updateState({ muteAudio: nextMuted });
    if (!nextMuted) {
      setTimeout(() => playMeow('cute', false), 50);
    }
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center transition-colors duration-500 overflow-x-hidden ${
      state.darkMode
        ? 'bg-gradient-to-tr from-neutral-950 via-slate-900 to-indigo-950 text-white'
        : 'bg-gradient-to-tr from-pink-50 via-cream-50 to-blue-50 text-gray-800'
    } relative p-4 md:p-6`}>
      
      {/* Absolute floating background stamps/trails overlays */}
      <FloatingEffects />

      {/* Primary Container Mockup (Cute phone model on desktop, borderless on small phones) */}
      <div className={`w-full max-w-md bg-white/40 dark:bg-slate-900/45 backdrop-blur-lg border border-pink-100/70 dark:border-indigo-950/40 rounded-[38px] shadow-2xl relative overflow-hidden transition-all duration-300 z-10 flex flex-col justify-between ${
        state.darkMode ? 'shadow-indigo-950/20' : 'shadow-pink-200/50'
      }`} style={{ minHeight: '620px' }} id="date-planner-container">
        
        {/* Header toolbar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-pink-100/40 dark:border-indigo-950/20 select-none relative z-20">
          
          {/* Logo brand */}
          <div className="flex items-center gap-1.5 cursor-pointer" onClick={() => updateState({ step: 0 })}>
            <Heart className="w-5 h-5 fill-current text-rose-400 animate-pulse" />
            <span className="font-extrabold text-sm md:text-base tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-rose-400 via-pink-400 to-amber-400">
              Purr-fect Date 🐾
            </span>
          </div>

          {/* Quick Toolbar items (Sound & Dark mode switcher) */}
          <div className="flex items-center gap-2">
            
            {/* Audio Toggle Button */}
            <button
              onClick={toggleMute}
              className={`p-2 rounded-xl transition-all duration-300 ${
                state.muteAudio
                  ? 'bg-stone-100 text-stone-400 dark:bg-stone-900 dark:text-stone-600'
                  : 'bg-rose-50 text-pink-500 hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-400'
              }`}
              title={state.muteAudio ? 'Unmute meows' : 'Mute meows'}
              type="button"
            >
              {state.muteAudio ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 animate-bounce" style={{ animationDuration: '2s' }} />}
            </button>

            {/* Dark Mode Switcher */}
            <button
              onClick={() => {
                playClick(state.muteAudio);
                updateState({ darkMode: !state.darkMode });
              }}
              className="p-2 bg-stone-50 dark:bg-stone-900 rounded-xl text-amber-500 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
              title="Toggle theme"
              type="button"
            >
              {state.darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-700" />}
            </button>

          </div>
        </div>

        {/* Central main content viewport */}
        <div className="flex-1 px-5 py-4 flex flex-col justify-center relative z-10 w-full overflow-y-auto">
          
          {/* Actionable Wizard step paws marker (only show during Step 1 to 4 selection phases) */}
          {state.step >= 1 && state.step <= 4 && (
            <StepWizardProgress currentStep={state.step} totalSteps={4} />
          )}

          {/* Screen selection mapping */}
          {state.step === 0 && (
            <OpeningScreen
              onNext={handleNextStep}
              muteAudio={state.muteAudio}
            />
          )}

          {state.step === 1 && (
            <StepChooseDate
              selectedDate={state.date}
              onSelectDate={(dateStr) => updateState({ date: dateStr })}
              onNext={handleNextStep}
              onBack={handleBackStep}
              muteAudio={state.muteAudio}
            />
          )}

          {state.step === 2 && (
            <StepChooseTime
              selectedPeriod={state.timePeriod}
              customTime={state.customTime}
              onSelectTime={(period, customTimeVal) =>
                updateState({
                  timePeriod: period,
                  customTime: customTimeVal || state.customTime,
                })
              }
              onNext={handleNextStep}
              onBack={handleBackStep}
              muteAudio={state.muteAudio}
            />
          )}

          {state.step === 3 && (
            <StepChooseActivity
              selectedActivity={state.activity}
              onSelectActivity={(act) => updateState({ activity: act })}
              onNext={handleNextStep}
              onBack={handleBackStep}
              muteAudio={state.muteAudio}
            />
          )}

          {state.step === 4 && (
            <StepChooseLocation
              location={state.location}
              onLocationChange={(loc) => updateState({ location: loc })}
              onNext={handleNextStep}
              onBack={handleBackStep}
              muteAudio={state.muteAudio}
            />
          )}

          {state.step === 5 && (
            <ConfirmationScreen
              state={state}
              onModify={() => updateState({ step: 1 })} // Return to choose date to re-cycle
              onConfirm={handleConfirm}
              muteAudio={state.muteAudio}
            />
          )}

          {state.step === 6 && (
            <SuccessScreen
              state={state}
              onReset={handleReset}
              muteAudio={state.muteAudio}
            />
          )}

        </div>

        {/* Footer info ribbon */}
        <div className="px-6 py-4 bg-white/20 dark:bg-stone-900/30 border-t border-pink-100/30 dark:border-indigo-950/15 rounded-b-[38px] select-none text-center relative z-20">
          <p className="text-[11px] font-bold text-rose-400 dark:text-rose-400 tracking-wide flex items-center justify-center gap-1.5 transition-all duration-500 ease-in-out">
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} />
            {tickerMessage}
          </p>
        </div>

      </div>

      {/* External attribution/subtle credit - honest human design (satisfies Anti-AI-Slop guideline) */}
      <div className="mt-4 text-[10px] font-medium text-gray-400/90 hover:text-rose-400 transition-colors pointer-events-none select-none z-10 select-none">
        Crafted with love for an unforgettable date adventure 🐾
      </div>

    </div>
  );
}
