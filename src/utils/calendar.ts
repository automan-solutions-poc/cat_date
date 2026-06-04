/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DatePlannerState } from '../types';

// Helper: Map Activity types to text summaries
export function getActivityTitle(state: DatePlannerState): string {
  const catEmojis = ['🐱', '😸', '🐾', '💕', '✨'];
  const rIdx = (str: string) => str.charCodeAt(0) % catEmojis.length;
  
  if (!state.activity) return 'Our Purr-fect Cute Date! 🐾';
  const emoji = catEmojis[rIdx(state.activity)];

  switch (state.activity) {
    case 'coffee': return `Purr-fect Coffee Date ${emoji}☕`;
    case 'dinner': return `Yummy Cat Bistro Dinner ${emoji}🍝`;
    case 'movie': return `Cozy Cinema Snuggle ${emoji}🎬`;
    case 'walk': return `Whisker Scenic Nature Walk ${emoji}🌳`;
    case 'ice_cream': return `Sweet Gelato & Whisker Treats ${emoji}🍦`;
    case 'surprise': return `Mystery Surprise Cat Adventure ${emoji}🎁`;
    default: return 'Our Purr-fect Date! 🐾';
  }
}

// Helper: Map Time State to HH:MM format
export function getTimeString(state: DatePlannerState): string {
  if (state.timePeriod === 'morning') return '10:00';
  if (state.timePeriod === 'afternoon') return '14:00';
  if (state.timePeriod === 'evening') return '19:00';
  return state.customTime || '12:00';
}

// Helper: Formatter for calendar timestamps (YYYYMMDDTHHMMSS)
function formatToCalString(dateStr: string, timeStr: string, addHours = 0): string {
  // dateStr is 'YYYY-MM-DD'
  // timeStr is 'HH:MM'
  const cleanDate = dateStr.replace(/-/g, ''); // 'YYYYMMDD'
  const [hrs, mins] = timeStr.split(':').map(Number);
  
  let finalHrs = hrs + addHours;
  let finalMins = mins;
  if (finalHrs >= 24) {
    finalHrs = finalHrs % 24;
  }
  
  const paddedHrs = String(finalHrs).padStart(2, '0');
  const paddedMins = String(finalMins).padStart(2, '0');
  
  return `${cleanDate}T${paddedHrs}${paddedMins}00`;
}

// 1. Google Calendar Link Builder
export function generateGoogleCalendarUrl(state: DatePlannerState): string {
  const title = encodeURIComponent(getActivityTitle(state));
  const timeStr = getTimeString(state);
  const start = formatToCalString(state.date, timeStr, 0);
  const end = formatToCalString(state.date, timeStr, 2); // default 2 hours duration
  
  const loc = encodeURIComponent(state.location || 'Cozy Cat Rendezvous Spot');
  const details = encodeURIComponent(
    `🐾 Purr-fect Date scheduled via our Applet!\n\n` +
    `• Date: ${state.date}\n` +
    `• Time: ${state.timePeriod.toUpperCase()} (${timeStr})\n` +
    `• Activity: ${state.activity ? state.activity.toUpperCase() : 'Surprise'}\n` +
    `• Meeting Spot: ${state.location || 'To be decided'}\n\n` +
    `Meow! I can't wait to see you there! 🐱💕`
  );

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}&location=${loc}`;
}

// 2. Outlook Calendar Link Builder
export function generateOutlookCalendarUrl(state: DatePlannerState): string {
  const title = encodeURIComponent(getActivityTitle(state));
  const timeStr = getTimeString(state);
  // Outlook link format accepts ISO-like timestamps with a semicolon or hyphens or simple dates
  const start = `${state.date}T${timeStr}:00`;
  const end = `${state.date}T${String(Number(timeStr.split(':')[0]) + 2).padStart(2, '0')}:${timeStr.split(':')[1]}:00`;
  
  const loc = encodeURIComponent(state.location || 'Cozy Cat Rendezvous Spot');
  const details = encodeURIComponent(
    `Our Purr-fect Date is booked! 🐾\n\n` +
    `• Activity: ${state.activity || 'Mystery Adventure'}\n` +
    `• Location: ${state.location || 'To be decided'}\n\n` +
    `See you soon! 🐱`
  );

  return `https://outlook.live.com/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent&subject=${title}&startdt=${start}&enddt=${end}&body=${details}&location=${loc}`;
}

// 3. Apple/ICS Data-URI builder (downloads file dynamically)
export function generateAppleCalendarDataUrl(state: DatePlannerState): string {
  const title = getActivityTitle(state);
  const timeStr = getTimeString(state);
  
  const start = formatToCalString(state.date, timeStr, 0);
  const end = formatToCalString(state.date, timeStr, 2);
  
  const loc = state.location || 'Cozy Cat Rendezvous Spot';
  const desc = `Our date is confirmed! 🐾 Date: ${state.date}, Time: ${state.timePeriod} (${timeStr}), Activity: ${state.activity}. See you of purr-fectly cute time! 💕`;

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Purr-fect Date Planner//NONSGML v1.0//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `DTSTAMP:${start}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${desc}`,
    `LOCATION:${loc}`,
    'BEGIN:VALARM',
    'TRIGGER:-PT30M',
    'ACTION:DISPLAY',
    'DESCRIPTION:Reminder: Your Purr-fect Date starts in 30 minutes! 🐾',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ];

  const icsContent = icsLines.join('\r\n');
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(icsContent)}`;
}
