import React, { useMemo, useState } from 'react';
import { Bookmark, Check, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import type { BookId, Chapter } from '../types/novel';
import { BOOK_VOLUMES } from '../data/sagaMetadata';
import { toBengaliNumerals } from '../lib/novelParser';

interface ArchiveViewProps {
  chapters: Chapter[];
  initialBookFilter?: BookId | 'all';
  bookmarkedNumbers: Set<number>;
  completedNumbers: Set<number>;
  onSelectChapter: (chapterNum: number) => void;
  onToggleBookmark: (chapter: Chapter) => void;
}

const PAGE_SIZE = 50;

export const ArchiveView: React.FC<ArchiveViewProps> = ({
  chapters,
  initialBookFilter = 'all',
  bookmarkedNumbers,
  completedNumbers,
  onSelectChapter,
  onToggleBookmark,
}) => {
  const [bookFilter, setBookFilter] = useState<BookId | 'all'>(initialBookFilter);
  const [query, setQuery] = useState('');
  const [searchBody, setSearchBody] = useState(false);
  const [page, setPage] = useState(1);

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return chapters.filter((chap) => {
      if (bookFilter !== 'all' && chap.bookId !== bookFilter) return false;
      if (!q) return true;
      const numMatch =
        String(chap.number).includes(q) ||
        chap.bengaliNumber.includes(q) ||
        toBengaliNumerals(chap.number).includes(q);
      if (numMatch) return true;
      if (chap.title.toLowerCase().includes(q)) return true;
      if (chap.arcTitle && chap.arcTitle.toLowerCase().includes(q)) return true;
      if (searchBody) {
        return chap.paragraphs.some((p) => p.toLowerCase().includes(q));
      }
      return false;
    });
  }, [chapters, bookFilter, query, searchBody]);

  const totalPages = Math.max(1, Math.ceil(filteredChapters.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleChapters = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredChapters.slice(start, start + PAGE_SIZE);
  }, [filteredChapters, safePage]);

  const handleBookChange = (next: BookId | 'all') => {
    setBookFilter(next);
    setPage(1);
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-24">
      {/* Header */}
      <div className="pb-8 border-b border-stone-200 dark:border-stone-800 space-y-3">
        <p className="text-xs tracking-[0.2em] uppercase text-[#9A712D] dark:text-[#D4AF63]">
          Complete Manuscript Index
        </p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#171513] dark:text-[#F4EFE6]">
            The 2,020-Chapter Archive
          </h1>
          <p className="text-xs tracking-[0.16em] uppercase text-stone-500 dark:text-stone-400 tabular-nums">
            Showing {filteredChapters.length.toLocaleString()} of {chapters.length.toLocaleString()} Chapters
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="py-6 border-b border-stone-200 dark:border-stone-800 space-y-5">
        {/* Book Volume Tabs */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-6">
          <button
            type="button"
            onClick={() => handleBookChange('all')}
            className={`pb-1.5 text-xs sm:text-sm tracking-wider uppercase transition-colors cursor-pointer border-b ${
              bookFilter === 'all'
                ? 'border-[#9A712D] dark:border-[#D4AF63] text-[#171513] dark:text-[#F4EFE6] font-semibold'
                : 'border-transparent text-stone-500 dark:text-stone-400 hover:text-[#171513] dark:hover:text-[#F4EFE6]'
            }`}
          >
            All Volumes ({chapters.length})
          </button>

          {BOOK_VOLUMES.map((vol) => {
            const active = bookFilter === vol.id;
            return (
              <button
                key={vol.id}
                type="button"
                onClick={() => handleBookChange(vol.id)}
                className={`pb-1.5 text-xs sm:text-sm tracking-wider uppercase transition-colors cursor-pointer border-b tabular-nums ${
                  active
                    ? 'border-[#9A712D] dark:border-[#D4AF63] text-[#171513] dark:text-[#F4EFE6] font-semibold'
                    : 'border-transparent text-stone-500 dark:text-stone-400 hover:text-[#171513] dark:hover:text-[#F4EFE6]'
                }`}
              >
                {vol.roman} ({vol.rangeStart}–{vol.rangeEnd})
              </button>
            );
          })}
        </div>

        {/* Search Input + Full-Text Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search chapter number (e.g. 35, ১৭০২) or Bengali title..."
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#F4F0E7] dark:bg-[#151412] border border-stone-200 dark:border-stone-800 text-[#171513] dark:text-[#F4EFE6] placeholder:text-stone-400 focus:outline-none focus:border-[#9A712D] dark:focus:border-[#D4AF63]"
              aria-label="Search chapters"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setPage(1);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <label className="inline-flex items-center gap-2.5 text-xs tracking-wider uppercase text-stone-600 dark:text-stone-400 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={searchBody}
              onChange={(e) => {
                setSearchBody(e.target.checked);
                setPage(1);
              }}
              className="accent-[#9A712D] dark:accent-[#D4AF63] w-3.5 h-3.5"
            />
            <span>Search Full Manuscript Prose</span>
          </label>
        </div>
      </div>

      {/* Chapter List */}
      {visibleChapters.length === 0 ? (
        <div className="py-20 text-center space-y-3">
          <p className="font-display text-2xl text-stone-700 dark:text-stone-300">
            No matching chapters found
          </p>
          <p className="text-sm text-stone-500 dark:text-stone-400">
            Try searching by numeric index (1–2020) or enabling full manuscript prose search.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-stone-200 dark:divide-stone-800 border-b border-stone-200 dark:border-stone-800">
          {visibleChapters.map((chap) => {
            const bookmarked = bookmarkedNumbers.has(chap.number);
            const completed = completedNumbers.has(chap.number);
            return (
              <div
                key={chap.number}
                className="py-4 sm:py-5 flex items-center justify-between gap-4 group"
              >
                <button
                  type="button"
                  onClick={() => onSelectChapter(chap.number)}
                  className="flex-1 text-left flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 cursor-pointer"
                >
                  <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A712D] dark:text-[#D4AF63] tabular-nums shrink-0 w-24">
                    CH. {String(chap.number).padStart(4, '0')}
                  </span>

                  <div className="space-y-0.5">
                    <span className="font-bengali text-lg font-medium text-[#171513] dark:text-[#F4EFE6] group-hover:text-[#9A712D] dark:group-hover:text-[#D4AF63] transition-colors block">
                      অধ্যায় {chap.bengaliNumber}: {chap.title}
                    </span>

                    <span className="block text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                      {chap.arcTitle ? `${chap.arcTitle} · ` : ''}
                      {chap.wordCount.toLocaleString()} words · {chap.readMinutes} min read
                    </span>
                  </div>
                </button>

                <div className="flex items-center gap-3 shrink-0">
                  {completed && (
                    <span
                      className="text-xs tracking-wider uppercase text-stone-500 dark:text-stone-400 inline-flex items-center gap-1"
                      title="Completed"
                    >
                      <Check className="w-3.5 h-3.5 text-[#9A712D] dark:text-[#D4AF63]" />
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(chap)}
                    className={`p-2 transition-colors cursor-pointer ${
                      bookmarked
                        ? 'text-[#9A712D] dark:text-[#D4AF63]'
                        : 'text-stone-400 hover:text-[#171513] dark:hover:text-[#F4EFE6]'
                    }`}
                    aria-label={
                      bookmarked
                        ? `Remove bookmark for chapter ${chap.number}`
                        : `Bookmark chapter ${chap.number}`
                    }
                  >
                    <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs tracking-[0.14em] uppercase text-stone-500 dark:text-stone-400 tabular-nums">
            Page {safePage} of {totalPages}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => {
                setPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs tracking-wider uppercase border border-stone-200 dark:border-stone-800 disabled:opacity-35 hover:border-[#9A712D] dark:hover:border-[#D4AF63] cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => {
                setPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs tracking-wider uppercase border border-stone-200 dark:border-stone-800 disabled:opacity-35 hover:border-[#9A712D] dark:hover:border-[#D4AF63] cursor-pointer disabled:cursor-not-allowed"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
