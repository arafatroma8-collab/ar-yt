import type { BookmarkEntry, ReaderSettings, ReadingProgress } from '../types/novel';

const SETTINGS_KEY = 'rafsan_reader_settings_v1';
const PROGRESS_KEY = 'rafsan_reading_progress_v1';
const BOOKMARKS_KEY = 'rafsan_bookmarks_v1';

export const DEFAULT_READER_SETTINGS: ReaderSettings = {
  theme: 'ivory',
  fontSize: 19,
  lineHeight: 'comfortable',
};

export const DEFAULT_PROGRESS: ReadingProgress = {
  lastChapter: 1,
  completedChapters: [],
  scrollRatios: {},
};

export function loadReaderSettings(): ReaderSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_READER_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<ReaderSettings>;
    return {
      theme:
        parsed.theme === 'ivory' || parsed.theme === 'parchment' || parsed.theme === 'obsidian'
          ? parsed.theme
          : 'ivory',
      fontSize:
        typeof parsed.fontSize === 'number' && parsed.fontSize >= 15 && parsed.fontSize <= 26
          ? parsed.fontSize
          : 19,
      lineHeight: parsed.lineHeight === 'expansive' ? 'expansive' : 'comfortable',
    };
  } catch {
    return DEFAULT_READER_SETTINGS;
  }
}

export function saveReaderSettings(settings: ReaderSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage quota failures
  }
}

export function loadReadingProgress(): ReadingProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ReadingProgress>;
    return {
      lastChapter:
        typeof parsed.lastChapter === 'number' && parsed.lastChapter >= 1
          ? parsed.lastChapter
          : 1,
      completedChapters: Array.isArray(parsed.completedChapters)
        ? parsed.completedChapters.filter((n): n is number => typeof n === 'number')
        : [],
      scrollRatios:
        parsed.scrollRatios && typeof parsed.scrollRatios === 'object'
          ? parsed.scrollRatios
          : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveReadingProgress(progress: ReadingProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore
  }
}

export function loadBookmarks(): BookmarkEntry[] {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is BookmarkEntry =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.chapterNumber === 'number' &&
        typeof item.chapterTitle === 'string'
    );
  } catch {
    return [];
  }
}

export function saveBookmarks(entries: BookmarkEntry[]): void {
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(entries));
  } catch {
    // ignore
  }
}
