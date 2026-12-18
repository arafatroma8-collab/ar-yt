import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  AppView,
  BookId,
  BookmarkEntry,
  Chapter,
  ReaderSettings,
  ReadingProgress,
} from './types/novel';
import { NOVEL_ASSET_URL } from './data/sagaMetadata';
import { parseNovelCorpus } from './lib/novelParser';
import {
  loadBookmarks,
  loadReaderSettings,
  loadReadingProgress,
  saveBookmarks,
  saveReaderSettings,
  saveReadingProgress,
} from './lib/storage';
import { Navbar } from './components/Navbar';
import { ChronicleHome } from './components/ChronicleHome';
import { ReaderView } from './components/ReaderView';
import { ArchiveView } from './components/ArchiveView';
import { LoreAtlasView } from './components/LoreAtlasView';
import { BookmarksView } from './components/BookmarksView';
import { BlackMoonMark } from './components/CelestialEmblem';

export default function App() {
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [activeView, setActiveView] = useState<AppView>('chronicle');
  const [archiveVolume, setArchiveVolume] = useState<BookId | 'all'>('all');

  const [readerSettings, setReaderSettings] = useState<ReaderSettings>(() =>
    loadReaderSettings()
  );
  const [progress, setProgress] = useState<ReadingProgress>(() => loadReadingProgress());
  const [bookmarks, setBookmarks] = useState<BookmarkEntry[]>(() => loadBookmarks());
  const [activeChapterNum, setActiveChapterNum] = useState<number>(() =>
    loadReadingProgress().lastChapter
  );

  // Sync dark mode class on <html> when reader atmosphere is obsidian
  useEffect(() => {
    const root = document.documentElement;
    if (readerSettings.theme === 'obsidian') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [readerSettings.theme]);

  const loadCorpus = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(NOVEL_ASSET_URL);
      if (!response.ok) {
        throw new Error(`Unable to load manuscript archive (${response.status})`);
      }
      const rawText = await response.text();
      const parsed = parseNovelCorpus(rawText);
      if (parsed.length === 0) {
        throw new Error('Manuscript corpus returned zero readable chapters.');
      }
      setChapters(parsed);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load chronicle manuscript.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCorpus();
  }, [loadCorpus]);

  const totalWords = useMemo(
    () => chapters.reduce((acc, ch) => acc + ch.wordCount, 0),
    [chapters]
  );

  const bookmarkedNumbers = useMemo(
    () => new Set(bookmarks.map((b) => b.chapterNumber)),
    [bookmarks]
  );

  const completedNumbers = useMemo(
    () => new Set(progress.completedChapters),
    [progress.completedChapters]
  );

  const hasStarted = progress.lastChapter > 1 || progress.completedChapters.length > 0;

  const currentChapter = useMemo(() => {
    if (chapters.length === 0) return null;
    return (
      chapters.find((c) => c.number === activeChapterNum) ??
      chapters[0]
    );
  }, [chapters, activeChapterNum]);

  const handleOpenReader = useCallback(
    (chapterNum?: number) => {
      const target =
        typeof chapterNum === 'number' && chapterNum >= 1
          ? Math.min(chapterNum, Math.max(1, chapters.length))
          : progress.lastChapter;
      setActiveChapterNum(target);
      setActiveView('reader');
      setProgress((prev) => {
        const next: ReadingProgress = { ...prev, lastChapter: target };
        saveReadingProgress(next);
        return next;
      });
    },
    [chapters.length, progress.lastChapter]
  );

  const handleNavigate = useCallback((view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenArchiveVolume = useCallback((bookId?: BookId) => {
    setArchiveVolume(bookId ?? 'all');
    setActiveView('archive');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleUpdateSettings = useCallback((next: ReaderSettings) => {
    setReaderSettings(next);
    saveReaderSettings(next);
  }, []);

  const handleToggleBookmark = useCallback((chapter: Chapter) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.chapterNumber === chapter.number);
      const next = exists
        ? prev.filter((b) => b.chapterNumber !== chapter.number)
        : [
            {
              chapterNumber: chapter.number,
              chapterTitle: `অধ্যায় ${chapter.bengaliNumber}: ${chapter.title}`,
              savedAt: new Date().toISOString(),
              note: '',
            },
            ...prev,
          ];
      saveBookmarks(next);
      return next;
    });
  }, []);

  const handleRemoveBookmark = useCallback((chapterNumber: number) => {
    setBookmarks((prev) => {
      const next = prev.filter((b) => b.chapterNumber !== chapterNumber);
      saveBookmarks(next);
      return next;
    });
  }, []);

  const handleUpdateBookmarkNote = useCallback((chapterNumber: number, note: string) => {
    setBookmarks((prev) => {
      const next = prev.map((b) =>
        b.chapterNumber === chapterNumber ? { ...b, note } : b
      );
      saveBookmarks(next);
      return next;
    });
  }, []);

  const handleToggleCompleted = useCallback((chapterNum: number) => {
    setProgress((prev) => {
      const exists = prev.completedChapters.includes(chapterNum);
      const completedChapters = exists
        ? prev.completedChapters.filter((n) => n !== chapterNum)
        : [...prev.completedChapters, chapterNum];
      const next: ReadingProgress = { ...prev, completedChapters };
      saveReadingProgress(next);
      return next;
    });
  }, []);

  const handleScrollProgress = useCallback((chapterNum: number, ratio: number) => {
    setProgress((prev) => {
      const prevRatio = prev.scrollRatios[chapterNum] ?? 0;
      if (Math.abs(ratio - prevRatio) < 0.08 && ratio < 0.96) return prev;
      const completedChapters =
        ratio >= 0.96 && !prev.completedChapters.includes(chapterNum)
          ? [...prev.completedChapters, chapterNum]
          : prev.completedChapters;
      const next: ReadingProgress = {
        ...prev,
        lastChapter: chapterNum,
        completedChapters,
        scrollRatios: { ...prev.scrollRatios, [chapterNum]: ratio },
      };
      saveReadingProgress(next);
      return next;
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] dark:bg-[#0E0D0C] text-[#171513] dark:text-[#F4EFE6] transition-colors duration-200">
      <Navbar
        activeView={activeView}
        lastChapter={progress.lastChapter}
        hasStarted={hasStarted}
        onNavigate={handleNavigate}
        onOpenReader={handleOpenReader}
      />

      <main className="flex-1">
        {loading ? (
          <div className="max-w-3xl mx-auto px-5 py-32 text-center space-y-4">
            <BlackMoonMark className="w-8 h-8 mx-auto text-[#9A712D] dark:text-[#D4AF63]" />
            <p className="font-display text-2xl tracking-wide text-[#171513] dark:text-[#F4EFE6]">
              Unsealing the 2,020-Chapter Chronicle...
            </p>
            <p className="text-xs tracking-[0.18em] uppercase text-stone-500 dark:text-stone-400">
              Preparing Bengali Literary Manuscript
            </p>
          </div>
        ) : error ? (
          <div className="max-w-xl mx-auto px-5 py-28 text-center space-y-4">
            <h1 className="font-display text-3xl text-[#171513] dark:text-[#F4EFE6]">
              Archive Unavailable
            </h1>
            <p className="text-sm text-stone-600 dark:text-stone-400">{error}</p>
            <button
              type="button"
              onClick={() => void loadCorpus()}
              className="px-6 py-2.5 text-xs tracking-[0.16em] uppercase bg-[#171513] text-[#FBF9F5] dark:bg-[#D4AF63] dark:text-[#0E0D0C] cursor-pointer"
            >
              Retry Loading Manuscript
            </button>
          </div>
        ) : (
          <>
            {activeView === 'chronicle' && (
              <ChronicleHome
                chapters={chapters}
                totalWords={totalWords}
                lastChapter={progress.lastChapter}
                hasStarted={hasStarted}
                onOpenReader={handleOpenReader}
                onOpenArchiveVolume={handleOpenArchiveVolume}
                onOpenLore={() => handleNavigate('lore')}
              />
            )}

            {activeView === 'reader' && currentChapter && (
              <ReaderView
                chapters={chapters}
                currentChapter={currentChapter}
                settings={readerSettings}
                isBookmarked={bookmarkedNumbers.has(currentChapter.number)}
                isCompleted={completedNumbers.has(currentChapter.number)}
                onSelectChapter={handleOpenReader}
                onUpdateSettings={handleUpdateSettings}
                onToggleBookmark={handleToggleBookmark}
                onToggleCompleted={handleToggleCompleted}
                onScrollProgress={handleScrollProgress}
                onOpenArchive={() => handleOpenArchiveVolume()}
              />
            )}

            {activeView === 'archive' && (
              <ArchiveView
                key={archiveVolume}
                chapters={chapters}
                initialBookFilter={archiveVolume}
                bookmarkedNumbers={bookmarkedNumbers}
                completedNumbers={completedNumbers}
                onSelectChapter={handleOpenReader}
                onToggleBookmark={handleToggleBookmark}
              />
            )}

            {activeView === 'lore' && <LoreAtlasView onSelectChapter={handleOpenReader} />}

            {activeView === 'bookmarks' && (
              <BookmarksView
                chapters={chapters}
                bookmarks={bookmarks}
                progress={progress}
                onSelectChapter={handleOpenReader}
                onRemoveBookmark={handleRemoveBookmark}
                onUpdateNote={handleUpdateBookmarkNote}
                onOpenArchive={() => handleOpenArchiveVolume()}
              />
            )}
          </>
        )}
      </main>

      {/* Quiet Luxury Colophon Footer */}
      <footer className="border-t border-stone-200 dark:border-stone-800 py-10 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs tracking-[0.14em] uppercase text-stone-500 dark:text-stone-400">
          <div className="flex items-center gap-2.5">
            <BlackMoonMark className="w-4 h-4 text-[#9A712D] dark:text-[#D4AF63]" />
            <span>RAFSAN THE DEVIL · Collector’s Edition</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() =>
                handleUpdateSettings({
                  ...readerSettings,
                  theme: readerSettings.theme === 'obsidian' ? 'ivory' : 'obsidian',
                })
              }
              className="hover:text-[#9A712D] dark:hover:text-[#D4AF63] transition-colors cursor-pointer"
            >
              {readerSettings.theme === 'obsidian' ? 'Switch to Ivory Edition' : 'Switch to Obsidian Edition'}
            </button>
            <span className="tabular-nums">MMXX Chapters</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
