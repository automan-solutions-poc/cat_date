/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface StepWizardProgressProps {
  currentStep: number; // 1 to 4
  totalSteps: number;
}

export const StepWizardProgress: React.FC<StepWizardProgressProps> = ({
  currentStep,
  totalSteps = 4,
}) => {
  // Paw Print SVG component
  const PawIcon = ({ isActive, isCompleted }: { isActive: boolean; isCompleted: boolean }) => (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`transition-all duration-500 transform ${
        isActive
          ? 'text-rose-400 scale-125 z-10 drop-shadow-[0_0_8px_rgba(251,113,133,0.5)]'
          : isCompleted
          ? 'text-pink-300 scale-100'
          : 'text-pink-100 dark:text-pink-950/40 scale-95'
      }`}
    >
      {/* Cat Paw Print Claws & Pads */}
      {/* Big center pad */}
      <path d="M12 14c-1.66 0-3 1.34-3 3v.5c0 .83.67 1.5 1.5 1.5h3c.83 0 1.5-.67 1.5-1.5v-.5c0-1.66-1.34-3-3-3z" />
      {/* Outer small pads */}
      <circle cx="7.5" cy="13.5" r="1.5" />
      <circle cx="16.5" cy="13.5" r="1.5" />
      {/* Upper claws keys */}
      <circle cx="9.5" cy="9.5" r="1.8" />
      <circle cx="14.5" cy="9.5" r="1.8" />
    </svg>
  );

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-xs mx-auto mb-6 relative">
      <div className="flex items-center justify-between w-full relative">
        
        {/* Background track rail */}
        <div className="absolute top-[13px] left-3 right-3 h-1 bg-pink-100 dark:bg-pink-950/30 -z-10 rounded-full">
          {/* Animated active progress line */}
          <div
            className="h-full bg-gradient-to-r from-pink-300 to-rose-400 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
          />
        </div>

        {/* Steps loop */}
        {Array.from({ length: totalSteps }).map((_, index) => {
          const stepNum = index + 1;
          const isActive = currentStep === stepNum;
          const isCompleted = currentStep > stepNum;

          return (
            <div key={stepNum} className="flex flex-col items-center relative">
              <PawIcon isActive={isActive} isCompleted={isCompleted} />
              
              {/* Step Labels */}
              <span
                className={`text-[10px] font-bold mt-1 tracking-wider uppercase transition-colors duration-300 ${
                  isActive
                    ? 'text-rose-500 dark:text-rose-400 font-extrabold'
                    : 'text-gray-400 dark:text-gray-500'
                }`}
              >
                Step {stepNum}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
