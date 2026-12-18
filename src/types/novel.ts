export type AppView = 'chronicle' | 'reader' | 'archive' | 'lore' | 'bookmarks';

export type ReaderTheme = 'ivory' | 'parchment' | 'obsidian';

export interface Chapter {
  number: number;
  bengaliNumber: string;
  title: string;
  subHeading?: string;
  arcTitle?: string;
  bookId: BookId;
  paragraphs: string[];
  wordCount: number;
  readMinutes: number;
}

export type BookId = 'book-1' | 'book-2' | 'book-3' | 'book-4';

export interface BookVolume {
  id: BookId;
  roman: string;
  titleEn: string;
  titleBn: string;
  rangeStart: number;
  rangeEnd: number;
  eraSubtitle: string;
  synopsis: string;
}

export interface BookmarkEntry {
  chapterNumber: number;
  chapterTitle: string;
  savedAt: string;
  note: string;
}

export interface ReaderSettings {
  theme: ReaderTheme;
  fontSize: number; // px, e.g. 17..24
  lineHeight: 'comfortable' | 'expansive';
}

export interface ReadingProgress {
  lastChapter: number;
  completedChapters: number[];
  scrollRatios: Record<number, number>;
}
