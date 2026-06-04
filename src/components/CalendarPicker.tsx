/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { playClick } from '../utils/audio';

interface CalendarPickerProps {
  selectedDate: string; // YYYY-MM-DD
  onSelectDate: (dateStr: string) => void;
  muteAudio: boolean;
}

export const CalendarPicker: React.FC<CalendarPickerProps> = ({
  selectedDate,
  onSelectDate,
  muteAudio,
}) => {
  // Parse initial state date or default to current date "2026-06-04"
  const today = new Date(2026, 5, 4); // June 4th, 2026
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [currentMonth, setCurrentMonth] = useState<number>(5); // June (0-indexed is 5)

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  // Helper: Get first day of month (0 = Sunday, 1 = Monday...)
  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  // Helper: Get number of days in month
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const firstDayIndex = getFirstDayOfMonth(currentYear, currentMonth);
  const daysCount = getDaysInMonth(currentYear, currentMonth);

  // Generate calendar cells (padding + active days)
  const calendarCells: (number | null)[] = [];
  for (let i = 0; i < firstDayIndex; i++) {
    calendarCells.push(null);
  }
  for (let d = 1; d <= daysCount; d++) {
    calendarCells.push(d);
  }

  // Prev / Next month handlers
  const handlePrevMonth = () => {
    playClick(muteAudio);
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    playClick(muteAudio);
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  // Format date helper: YYYY-MM-DD representing selected date
  const formatDateString = (year: number, month: number, day: number) => {
    const mm = String(month + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${year}-${mm}-${dd}`;
  };

  // Check if date cell is in the past compared to June 4, 2026
  const isPastDate = (day: number) => {
    const cellDate = new Date(currentYear, currentMonth, day);
    // Strip time for clean comparison
    const cmpToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return cellDate < cmpToday;
  };

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-3xl p-5 border border-pink-100 shadow-xl max-w-sm mx-auto relative overflow-hidden transition-all duration-300">
      
      {/* Background paw watermark */}
      <div className="absolute -top-10 -right-10 text-pink-100/35 pointer-events-none select-none rotate-12">
        <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 14c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm-4.5-2c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm9 0c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm-11-4c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1zm13 0c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1z" />
        </svg>
      </div>

      {/* Header controls */}
      <div className="flex items-center justify-between mb-4 relative z-10">
        <button
          onClick={handlePrevMonth}
          className="p-2 rounded-full text-pink-500 hover:bg-pink-50 transition-colors active:scale-90"
          type="button"
          aria-label="Previous Month"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <h3 className="font-semibold text-gray-800 flex items-center gap-1.5 text-base md:text-lg">
          <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span>{monthNames[currentMonth]} {currentYear}</span>
        </h3>

        <button
          onClick={handleNextMonth}
          className="p-2 rounded-full text-pink-500 hover:bg-pink-50 transition-colors active:scale-90"
          type="button"
          aria-label="Next Month"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Week days labels */}
      <div className="grid grid-cols-7 gap-1 text-center mb-2">
        {daysOfWeek.map((day, idx) => (
          <span
            key={idx}
            className={`text-xs font-bold uppercase tracking-wider ${
              idx === 0 || idx === 6 ? 'text-pink-400' : 'text-gray-400'
            }`}
          >
            {day}
          </span>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-y-2 gap-x-1 text-center">
        {calendarCells.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }

          const cellDateStr = formatDateString(currentYear, currentMonth, day);
          const isSelected = selectedDate === cellDateStr;
          const isPast = isPastDate(day);

          return (
            <button
              key={`day-${day}`}
              onClick={() => {
                if (!isPast) {
                  onSelectDate(cellDateStr);
                }
              }}
              disabled={isPast}
              type="button"
              className={`relative aspect-square rounded-full flex flex-col items-center justify-center text-sm font-medium transition-all duration-300 ${
                isPast
                  ? 'text-gray-300 cursor-not-allowed line-through hover:bg-transparent'
                  : isSelected
                  ? 'bg-rose-400 text-white shadow-md shadow-pink-200 font-bold scale-105'
                  : 'text-gray-700 hover:bg-pink-50 hover:text-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-300'
              }`}
            >
              {/* Cute Cat Ear badges directly on top of the selected day! */}
              {isSelected && (
                <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 flex justify-between w-6 pointer-events-none">
                  {/* Left Ear */}
                  <svg width="8" height="8" viewBox="0 0 10 10" className="text-rose-400 fill-current overflow-visible">
                    <polygon points="0,10 5,0 10,10" />
                    <polygon points="2,10 5,4 8,10" className="text-pink-100 fill-current" />
                  </svg>
                  {/* Right Ear */}
                  <svg width="8" height="8" viewBox="0 0 10 10" className="text-rose-400 fill-current overflow-visible">
                    <polygon points="0,10 5,0 10,10" />
                    <polygon points="2,10 5,4 8,10" className="text-pink-100 fill-current" />
                  </svg>
                </div>
              )}

              <span>{day}</span>

              {/* Tiny dot index for today's physical date */}
              {day === 4 && currentMonth === 5 && currentYear === 2026 && !isSelected && (
                <span className="absolute bottom-1 w-1 h-1 rounded-full bg-rose-400 animate-ping" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-dashed border-pink-100 text-[11px] text-gray-500 text-center flex items-center justify-center gap-1">
        <span className="inline-block w-2.5 h-2.5 bg-rose-400 rounded-full flex items-center justify-center">
          <span className="w-1 h-1 bg-white rounded-full" />
        </span>
        Select an upcoming day for our sweet adventure!
      </div>
    </div>
  );
};
