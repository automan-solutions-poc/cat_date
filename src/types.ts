/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type DateActivity = 'coffee' | 'dinner' | 'movie' | 'walk' | 'ice_cream' | 'surprise';

export type TimePeriod = 'morning' | 'afternoon' | 'evening' | 'custom';

export interface DatePlannerState {
  date: string; // YYYY-MM-DD format
  timePeriod: TimePeriod;
  customTime: string; // HH:MM style
  activity: DateActivity | null;
  location: string;
  step: number;
  muteAudio: boolean;
  darkMode: boolean;
  isConfirmed: boolean;
}

export interface ActivityOption {
  id: DateActivity;
  name: string;
  icon: string;
  color: string;
  reactionMessage: string;
}

export interface QuickTimeOption {
  id: TimePeriod;
  name: string;
  icon: string;
  timeRange: string;
  reactionMessage: string;
}

export interface LocationSuggestion {
  name: string;
  address: string;
  emoji: string;
}
