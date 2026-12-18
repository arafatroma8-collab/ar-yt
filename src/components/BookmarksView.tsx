import React, { useState } from 'react';
import { ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import type { BookmarkEntry, Chapter, ReadingProgress } from '../types/novel';

interface BookmarksViewProps {
  chapters: Chapter[];
  bookmarks: BookmarkEntry[];
  progress: ReadingProgress;
  onSelectChapter: (chapterNum: number) => void;
  onRemoveBookmark: (chapterNumber: number) => void;
  onUpdateNote: (chapterNumber: number, note: string) => void;
  onOpenArchive: () => void;
}

export const BookmarksView: React.FC<BookmarksViewProps> = ({
  chapters,
  bookmarks,
  progress,
  onSelectChapter,
  onRemoveBookmark,
  onUpdateNote,
  onOpenArchive,
}) => {
  const [editingChapter, setEditingChapter] = useState<number | null>(null);
  const [draftNote, setDraftNote] = useState('');

  const completionPct =
    chapters.length > 0
      ? Math.round((progress.completedChapters.length / chapters.length) * 100)
      : 0;

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 pb-24">
      <header className="pb-8 border-b border-stone-200 dark:border-stone-800 space-y-3">
        <p className="text-xs tracking-[0.2em] uppercase text-[#9A712D] dark:text-[#D4AF63]">
          Personal Collector’s Ledger
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#171513] dark:text-[#F4EFE6]">
          Bookmarks & Reading Log
        </h1>
      </header>

      {/* Progress Strip */}
      <div className="py-7 border-b border-stone-200 dark:border-stone-800 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <p className="font-display text-3xl font-semibold tabular-nums text-[#171513] dark:text-[#F4EFE6]">
            Ch. {progress.lastChapter}
          </p>
          <p className="mt-1 text-xs tracking-[0.16em] uppercase text-stone-500 dark:text-stone-400">
            Last Active Position
          </p>
        </div>

        <div>
          <p className="font-display text-3xl font-semibold tabular-nums text-[#171513] dark:text-[#F4EFE6]">
            {progress.completedChapters.length} / {chapters.length}
          </p>
          <p className="mt-1 text-xs tracking-[0.16em] uppercase text-stone-500 dark:text-stone-400">
            Chapters Completed ({completionPct}%)
          </p>
        </div>

        <div>
          <p className="font-display text-3xl font-semibold tabular-nums text-[#171513] dark:text-[#F4EFE6]">
            {bookmarks.length}
          </p>
          <p className="mt-1 text-xs tracking-[0.16em] uppercase text-stone-500 dark:text-stone-400">
            Saved Folio Bookmarks
          </p>
        </div>
      </div>

      {/* Bookmarks List */}
      <div className="pt-8">
        {bookmarks.length === 0 ? (
          <div className="py-16 text-center bg-[#F4F0E7] dark:bg-[#151412] border border-stone-200 dark:border-stone-800 px-6 space-y-4">
            <Bookmark className="w-6 h-6 mx-auto text-[#9A712D] dark:text-[#D4AF63]" />
            <h2 className="font-display text-2xl text-[#171513] dark:text-[#F4EFE6]">
              Your Folio Ledger is Empty
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 max-w-md mx-auto">
              Save pivotal chapters and add collector annotations while reading through the chronicle.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenArchive}
                className="px-6 py-2.5 text-xs font-medium tracking-[0.16em] uppercase bg-[#171513] text-[#FBF9F5] hover:bg-[#9A712D] dark:bg-[#D4AF63] dark:text-[#0E0D0C] dark:hover:bg-[#E2C27D] transition-colors cursor-pointer"
              >
                Browse Archive
              </button>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-stone-200 dark:divide-stone-800 border-b border-stone-200 dark:border-stone-800">
            {bookmarks.map((bm) => {
              const chap = chapters.find((c) => c.number === bm.chapterNumber);
              const isEditing = editingChapter === bm.chapterNumber;
              return (
                <article key={bm.chapterNumber} className="py-6 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-xs tracking-[0.16em] uppercase text-[#9A712D] dark:text-[#D4AF63] tabular-nums">
                        CHAPTER {String(bm.chapterNumber).padStart(4, '0')} · SAVED{' '}
                        {new Date(bm.savedAt).toLocaleDateString()}
                      </span>
                      <h2 className="font-bengali text-xl font-medium text-[#171513] dark:text-[#F4EFE6] mt-1">
                        {chap
                          ? `অধ্যায় ${chap.bengaliNumber}: ${chap.title}`
                          : bm.chapterTitle}
                      </h2>
                    </div>

                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectChapter(bm.chapterNumber)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#171513] dark:text-[#F4EFE6] hover:text-[#9A712D] dark:hover:text-[#D4AF63] cursor-pointer"
                      >
                        <span>Open</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemoveBookmark(bm.chapterNumber)}
                        className="p-1.5 text-stone-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                        aria-label={`Remove bookmark for chapter ${bm.chapterNumber}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {isEditing ? (
                    <div className="space-y-2 pt-1">
                      <textarea
                        rows={2}
                        value={draftNote}
                        onChange={(e) => setDraftNote(e.target.value)}
                        placeholder="Write a personal note or memorable quote..."
                        className="w-full p-3 text-sm bg-[#F4F0E7] dark:bg-[#151412] border border-stone-200 dark:border-stone-800 text-[#171513] dark:text-[#F4EFE6] focus:outline-none focus:border-[#9A712D] dark:focus:border-[#D4AF63]"
                      />
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateNote(bm.chapterNumber, draftNote.trim());
                            setEditingChapter(null);
                          }}
                          className="px-4 py-1.5 text-xs tracking-wider uppercase bg-[#171513] text-[#FBF9F5] dark:bg-[#D4AF63] dark:text-[#0E0D0C] cursor-pointer"
                        >
                          Save Note
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingChapter(null)}
                          className="text-xs tracking-wider uppercase text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm text-stone-600 dark:text-stone-400 italic">
                        {bm.note ? bm.note : 'No collector annotation yet.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingChapter(bm.chapterNumber);
                          setDraftNote(bm.note);
                        }}
                        className="text-xs tracking-wider uppercase text-stone-500 hover:text-[#9A712D] dark:hover:text-[#D4AF63] shrink-0 cursor-pointer"
                      >
                        {bm.note ? 'Edit Note' : 'Add Note'}
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
