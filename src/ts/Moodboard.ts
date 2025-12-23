import type { ChatImage } from './Chat';

export interface MoodboardColorPalette {
  dominantColors: string[];
  primaryColors: string[];
  shades: string[];
  colorDistribution: Record<string, number>;
}

export interface MoodboardStyleSummary {
  dominantStyles: [string, number][];
  fabrics: [string, number][];
  patterns: [string, number][];
  occasions: [string, number][];
  totalItems: number;
}

export interface MoodboardTargetMarket {
  ageRange?: string;
  positioning?: string;
  demographics?: string[];
  lifestyle?: string;
}

export interface MoodboardImage {
  imageId: string;
  url: string | null;
  description?: string;
  thumbnailMediumUrl?: string;
  originalUrl?: string;
  width: number;
  height: number;
  positionX: number;
  positionY: number;
  fabric: string | null;
  pattern: string | null;
  primaryColor: string | null;
}

export interface MoodboardLayoutItem {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface MoodboardLayout {
  width: number;
  height: number;
  positions: MoodboardLayoutItem[];
}

export interface Moodboard {
  moodboardId: string;
  name: string;
  colorPalette: MoodboardColorPalette;
  styleSummary: MoodboardStyleSummary;
  targetMarket?: MoodboardTargetMarket;
  aestheticSummary: string;
  styleDirection?: string;
  moodKeywords?: string[];
  layout: MoodboardLayout;
  images: ChatImage[];
  totalImages: number;
  generatedAt: string;
  conversationId?: string | null;
  collectionId?: string | null;
}

export interface MoodboardRequest {
  referenceId: string;
  referenceType: 'CONVERSATION' | 'COLLECTION';
}
