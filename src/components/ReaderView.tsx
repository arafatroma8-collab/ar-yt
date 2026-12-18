import React, { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
} from 'lucide-react';
import type { Chapter, ReaderSettings, ReaderTheme } from '../types/novel';
import { BOOK_VOLUMES } from '../data/sagaMetadata';
import { toLatinNumber } from '../lib/novelParser';
import { ChapterOrnament } from './CelestialEmblem';

interface ReaderViewProps {
  chapters: Chapter[];
  currentChapter: Chapter;
  settings: ReaderSettings;
  isBookmarked: boolean;
  isCompleted: boolean;
  onSelectChapter: (chapterNum: number) => void;
  onUpdateSettings: (next: ReaderSettings) => void;
  onToggleBookmark: (chapter: Chapter) => void;
  onToggleCompleted: (chapterNum: number) => void;
  onScrollProgress: (chapterNum: number, ratio: number) => void;
  onOpenArchive: () => void;
}

const THEME_STYLES: Record<
  ReaderTheme,
  {
    wrapper: string;
    toolbar: string;
    prose: string;
    muted: string;
    divider: string;
  }
> = {
  ivory: {
    wrapper: 'bg-[#FBF9F5] text-[#171513]',
    toolbar: 'bg-[#F4F0E7]/95 border-stone-200 text-stone-700',
    prose: 'text-[#1F1C18]',
    muted: 'text-stone-500',
    divider: 'border-stone-200',
  },
  parchment: {
    wrapper: 'bg-[#F2EAE0] text-[#241D17]',
    toolbar: 'bg-[#EAE0D2]/95 border-[#D8CBB8] text-[#4B3F33]',
    prose: 'text-[#29211A]',
    muted: 'text-[#6D5F50]',
    divider: 'border-[#D8CBB8]',
  },
  obsidian: {
    wrapper: 'bg-[#0E0D0C] text-[#F4EFE6]',
    toolbar: 'bg-[#151412]/95 border-stone-800 text-stone-300',
    prose: 'text-[#E7E1D6]',
    muted: 'text-stone-400',
    divider: 'border-stone-800',
  },
};

export const ReaderView: React.FC<ReaderViewProps> = ({
  chapters,
  currentChapter,
  settings,
  isBookmarked,
  isCompleted,
  onSelectChapter,
  onUpdateSettings,
  onToggleBookmark,
  onToggleCompleted,
  onScrollProgress,
  onOpenArchive,
}) => {
  const [jumpInput, setJumpInput] = useState(String(currentChapter.number));
  const [scrollPercent, setScrollPercent] = useState(0);
  const articleRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setJumpInput(String(currentChapter.number));
    window.scrollTo({ top: 0, behavior: 'auto' });
    setScrollPercent(0);
  }, [currentChapter.number]);

  // Track vertical reading progress smoothly
  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
      setScrollPercent(Math.round(ratio * 100));
      onScrollProgress(currentChapter.number, ratio);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentChapter.number, onScrollProgress]);

  // Keyboard navigation between chapters
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft' && currentChapter.number > 1) {
        onSelectChapter(currentChapter.number - 1);
      } else if (e.key === 'ArrowRight' && currentChapter.number < chapters.length) {
        onSelectChapter(currentChapter.number + 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentChapter.number, chapters.length, onSelectChapter]);

  const palette = THEME_STYLES[settings.theme];
  const volume = BOOK_VOLUMES.find((v) => v.id === currentChapter.bookId);
  const hasPrev = currentChapter.number > 1;
  const hasNext = currentChapter.number < chapters.length;
  const prevChap = hasPrev ? chapters.find((c) => c.number === currentChapter.number - 1) : null;
  const nextChap = hasNext ? chapters.find((c) => c.number === currentChapter.number + 1) : null;

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = toLatinNumber(jumpInput.trim());
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= chapters.length) {
      onSelectChapter(parsed);
    } else {
      setJumpInput(String(currentChapter.number));
    }
  };

  return (
    <div className={`min-h-[calc(100vh-4rem)] transition-colors duration-200 ${palette.wrapper}`}>
      {/* Thin hairline reading progress bar */}
      <div className="sticky top-16 z-30 w-full h-[2px] bg-stone-300/30 dark:bg-stone-800">
        <div
          className="h-full bg-[#9A712D] dark:bg-[#D4AF63] transition-[width] duration-150"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      {/* Reader Utility Ribbon */}
      <div className={`border-b ${palette.toolbar}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Chapter Jump & Quick Nav */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={() => hasPrev && onSelectChapter(currentChapter.number - 1)}
              className="p-1.5 disabled:opacity-30 hover:text-[#9A712D] dark:hover:text-[#D4AF63] transition-colors cursor-pointer disabled:cursor-not-allowed"
              aria-label="Previous chapter"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <form onSubmit={handleJumpSubmit} className="flex items-center gap-1.5 text-xs tabular-nums">
              <label htmlFor="chapter-jump-input" className="uppercase tracking-wider opacity-70">
                Ch.
              </label>
              <input
                id="chapter-jump-input"
                type="text"
                inputMode="numeric"
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                onBlur={handleJumpSubmit}
                className={`w-14 px-2 py-1 text-center text-xs font-medium border bg-transparent focus:outline-none focus:border-[#9A712D] dark:focus:border-[#D4AF63] ${palette.divider}`}
                aria-label="Jump to chapter number"
              />
              <span className="opacity-60">/ {chapters.length}</span>
            </form>

            <button
              type="button"
              disabled={!hasNext}
              onClick={() => hasNext && onSelectChapter(currentChapter.number + 1)}
              className="p-1.5 disabled:opacity-30 hover:text-[#9A712D] dark:hover:text-[#D4AF63] transition-colors cursor-pointer disabled:cursor-not-allowed"
              aria-label="Next chapter"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenArchive}
              className="hidden sm:inline-block ml-2 text-xs tracking-wider uppercase opacity-75 hover:opacity-100 hover:text-[#9A712D] dark:hover:text-[#D4AF63] transition-colors cursor-pointer"
            >
              Index
            </button>
          </div>

          {/* Reader Atmosphere, Typography & Actions */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            {/* Theme Selector */}
            <div className="flex items-center gap-1 text-[11px] uppercase tracking-wider">
              {(['ivory', 'parchment', 'obsidian'] as ReaderTheme[]).map((mode) => {
                const active = settings.theme === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onUpdateSettings({ ...settings, theme: mode })}
                    className={`px-2 py-1 transition-colors cursor-pointer ${
                      active
                        ? 'text-[#9A712D] dark:text-[#D4AF63] font-semibold underline underline-offset-4'
                        : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>

            {/* Font Size Stepper */}
            <div className={`flex items-center gap-1.5 pl-3 border-l ${palette.divider}`}>
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({
                    ...settings,
                    fontSize: Math.max(15, settings.fontSize - 1),
                  })
                }
                className="p-1 opacity-75 hover:opacity-100 cursor-pointer"
                aria-label="Decrease font size"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs tabular-nums w-6 text-center">{settings.fontSize}</span>
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({
                    ...settings,
                    fontSize: Math.min(26, settings.fontSize + 1),
                  })
                }
                className="p-1 opacity-75 hover:opacity-100 cursor-pointer"
                aria-label="Increase font size"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Line Height Toggle */}
            <button
              type="button"
              onClick={() =>
                onUpdateSettings({
                  ...settings,
                  lineHeight:
                    settings.lineHeight === 'comfortable' ? 'expansive' : 'comfortable',
                })
              }
              className="hidden sm:inline-block text-[11px] tracking-wider uppercase opacity-75 hover:opacity-100 cursor-pointer"
            >
              {settings.lineHeight === 'comfortable' ? 'Spacing: 1.8' : 'Spacing: 2.1'}
            </button>

            {/* Bookmark Toggle */}
            <button
              type="button"
              onClick={() => onToggleBookmark(currentChapter)}
              className={`inline-flex items-center gap-1.5 text-xs tracking-wider uppercase cursor-pointer transition-colors ${
                isBookmarked
                  ? 'text-[#9A712D] dark:text-[#D4AF63] font-medium'
                  : 'opacity-75 hover:opacity-100'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
              <span>{isBookmarked ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Manuscript Reading Canvas */}
      <article ref={articleRef} className="max-w-2xl mx-auto px-5 sm:px-8 pt-12 pb-24">
        {/* Chapter Folio Header */}
        <header className="text-center space-y-4 pb-10">
          <p className="text-xs tracking-[0.2em] uppercase text-[#9A712D] dark:text-[#D4AF63] tabular-nums">
            {volume?.roman ?? 'CHRONICLE'} · CHAPTER {String(currentChapter.number).padStart(4, '0')} · {currentChapter.readMinutes} MIN READ
          </p>

          {currentChapter.arcTitle && (
            <p className={`font-bengali text-sm tracking-wide ${palette.muted}`}>
              {currentChapter.arcTitle}
            </p>
          )}

          <h1 className="font-bengali text-3xl sm:text-4xl font-semibold leading-snug">
            অধ্যায় {currentChapter.bengaliNumber}: {currentChapter.title}
          </h1>

          {currentChapter.subHeading && (
            <p className={`font-bengali text-base italic ${palette.muted}`}>
              {currentChapter.subHeading}
            </p>
          )}

          <div className="flex justify-center pt-2">
            <ChapterOrnament className="w-44 h-5" />
          </div>
        </header>

        {/* Chapter Body Paragraphs */}
        <div
          className={`font-bengali space-y-6 ${palette.prose}`}
          style={{
            fontSize: `${settings.fontSize}px`,
            lineHeight: settings.lineHeight === 'expansive' ? 2.1 : 1.82,
          }}
        >
          {currentChapter.paragraphs.map((para, idx) => (
            <p key={idx} className={idx === 0 ? 'manuscript-dropcap' : ''}>
              {para}
            </p>
          ))}
        </div>

        {/* End of Chapter Folio Controls */}
        <footer className={`mt-16 pt-8 border-t ${palette.divider} space-y-8`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className={`text-xs tracking-[0.16em] uppercase tabular-nums ${palette.muted}`}>
              {currentChapter.wordCount.toLocaleString()} Words · End of Chapter {currentChapter.number}
            </span>

            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => onToggleCompleted(currentChapter.number)}
                className={`inline-flex items-center gap-1.5 text-xs tracking-wider uppercase cursor-pointer transition-colors ${
                  isCompleted
                    ? 'text-[#9A712D] dark:text-[#D4AF63] font-medium'
                    : `${palette.muted} hover:opacity-100`
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleBookmark(currentChapter)}
                className={`inline-flex items-center gap-1.5 text-xs tracking-wider uppercase cursor-pointer transition-colors ${
                  isBookmarked
                    ? 'text-[#9A712D] dark:text-[#D4AF63] font-medium'
                    : `${palette.muted} hover:opacity-100`
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
              </button>
            </div>
          </div>

          {/* Previous / Next Folio Cards */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2`}>
            {prevChap ? (
              <button
                type="button"
                onClick={() => onSelectChapter(prevChap.number)}
                className={`text-left p-5 border ${palette.divider} hover:border-[#9A712D] dark:hover:border-[#D4AF63] transition-colors cursor-pointer`}
              >
                <span className={`block text-[11px] tracking-[0.18em] uppercase ${palette.muted}`}>
                  ← Previous Chapter
                </span>
                <span className="mt-1.5 block font-bengali text-base font-medium line-clamp-1">
                  অধ্যায় {prevChap.bengaliNumber}: {prevChap.title}
                </span>
              </button>
            ) : (
              <div />
            )}

            {nextChap && (
              <button
                type="button"
                onClick={() => onSelectChapter(nextChap.number)}
                className={`text-left sm:text-right p-5 border ${palette.divider} hover:border-[#9A712D] dark:hover:border-[#D4AF63] transition-colors cursor-pointer`}
              >
                <span className={`block text-[11px] tracking-[0.18em] uppercase text-[#9A712D] dark:text-[#D4AF63]`}>
                  Next Chapter →
                </span>
                <span className="mt-1.5 block font-bengali text-base font-medium line-clamp-1">
                  অধ্যায় {nextChap.bengaliNumber}: {nextChap.title}
                </span>
              </button>
            )}
          </div>
        </footer>
      </article>
    </div>
  );
};
