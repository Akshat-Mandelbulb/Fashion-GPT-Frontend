import type { ChatImage } from './Chat';

export interface MoodboardColorPalette {
  colorDistribution: Record<string, number>;
  dominantColors: string[];
  primaryColors: string[];
  shades: string[];
}

export interface MoodboardStyleSummary {
  dominantStyles: string[];
  fabrics: string[];
  occasions: string[];
  patterns: string[];
  totalItems: number;
}

export interface Moodboard {
  aesthetics: string;
  colorPalette: MoodboardColorPalette;
  createdAt: number;
  hash: string;
  moodboardId: string;
  name: string;
  referenceId: string;
  referenceType: 'CONVERSATION' | 'COLLECTION';
  styles: MoodboardStyleSummary;
  updatedAt: number;
}

export interface MoodboardRequest {
  referenceId: string;
  referenceType: 'CONVERSATION' | 'COLLECTION';
}

export interface MoodboardResponse {
  images: ChatImage[];
  moodboard: Moodboard;
}
