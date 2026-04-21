/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface JournalEntry {
  id: string;
  date: string;
  content: string;
}

export type MoodType = 'very-good' | 'good' | 'neutral' | 'bad' | 'very-bad';

export interface MoodEntry {
  id: string;
  date: string;
  mood: MoodType;
  note?: string;
}

export const MOOD_CONFIG: Record<MoodType, { emoji: string; color: string; label: string; value: number }> = {
  'very-good': { emoji: '🤩', color: '#10b981', label: '非常好', value: 5 },
  'good': { emoji: '😊', color: '#34d399', label: '很好', value: 4 },
  'neutral': { emoji: '😐', color: '#fbbf24', label: '普通', value: 3 },
  'bad': { emoji: '😔', color: '#f87171', label: '不好', value: 2 },
  'very-bad': { emoji: '😫', color: '#ef4444', label: '極差', value: 1 },
};
