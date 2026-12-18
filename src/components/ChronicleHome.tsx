import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import type { BookId, Chapter } from '../types/novel';
import { BOOK_VOLUMES } from '../data/sagaMetadata';
import { CelestialAstrolabe, ChapterOrnament } from './CelestialEmblem';

interface ChronicleHomeProps {
  chapters: Chapter[];
  totalWords: number;
  lastChapter: number;
  hasStarted: boolean;
  onOpenReader: (chapterNum: number) => void;
  onOpenArchiveVolume: (bookId?: BookId) => void;
  onOpenLore: () => void;
}

export const ChronicleHome: React.FC<ChronicleHomeProps> = ({
  chapters,
  totalWords,
  lastChapter,
  hasStarted,
  onOpenReader,
  onOpenArchiveVolume,
  onOpenLore,
}) => {
  const firstChapter = chapters[0];
  const resumeChapter = chapters.find((c) => c.number === lastChapter) ?? firstChapter;

  return (
    <div className="pb-24">
      {/* Exhibition Marquee Split Hero */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 space-y-7">
            <p className="text-xs tracking-[0.22em] uppercase text-[#9A712D] dark:text-[#D4AF63] font-medium">
              Complete Collector’s Chronicle · Chapters I — MMXX
            </p>

            <div className="space-y-4">
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.03] text-[#171513] dark:text-[#F4EFE6]">
                RAFSAN
                <span className="block italic font-normal text-[#9A712D] dark:text-[#D4AF63]">
                  THE DEVIL
                </span>
              </h1>

              <p className="font-bengali text-lg sm:text-xl text-stone-700 dark:text-stone-300 leading-relaxed">
                রাফসান দ্য ডেভিল — পাঁচ জগতের মহাকাব্য, অষ্ট ড্রাগন ও আদি শক্তির চিরন্তন উপাখ্যান
              </p>
            </div>

            <p className="text-base sm:text-[17px] text-stone-600 dark:text-stone-400 max-w-xl leading-relaxed">
              When a sudden Black Moon halts every clock on Earth, an ordinary youth awakens the
              forgotten Thirteenth Power. Across Astria, Glaciera, Solaria, Dragonheart, and the
              New Universe beyond creation, two thousand and twenty chapters trace his ascent from
              mortal exile to cosmic sovereign.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <button
                type="button"
                onClick={() => onOpenReader(hasStarted ? lastChapter : 1)}
                className="inline-flex items-center gap-3 px-7 py-3.5 text-sm font-medium tracking-widest uppercase bg-[#171513] text-[#FBF9F5] hover:bg-[#9A712D] dark:bg-[#D4AF63] dark:text-[#0E0D0C] dark:hover:bg-[#E2C27D] transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>
                  {hasStarted ? `Continue Chapter ${lastChapter}` : 'Begin Chapter I'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onOpenArchiveVolume()}
                className="inline-flex items-center gap-2 text-sm font-medium tracking-wider uppercase text-stone-700 dark:text-stone-300 hover:text-[#9A712D] dark:hover:text-[#D4AF63] transition-colors cursor-pointer"
              >
                <span>Explore Full Archive</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Bespoke Astrolabe Monument Plate */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <figure className="w-full max-w-md bg-[#F4F0E7] dark:bg-[#151412] border border-stone-200 dark:border-stone-800 p-4 sm:p-6">
              <CelestialAstrolabe className="w-full h-auto text-[#171513] dark:text-[#F4EFE6]" />
              <figcaption className="mt-4 pt-3 border-t border-stone-200/80 dark:border-stone-800 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-stone-500 dark:text-stone-400">
                <span>Plate I · Astrolabe</span>
                <span className="tabular-nums">Edition MMXX</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width Unboxed Chronicle Metrics Bar */}
        <div className="mt-16 pt-8 pb-8 border-y border-stone-200 dark:border-stone-800 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-display text-3xl sm:text-4xl font-semibold tabular-nums text-[#171513] dark:text-[#F4EFE6]">
              {chapters.length.toLocaleString()}
            </p>
            <p className="mt-1 text-xs tracking-[0.16em] uppercase text-stone-500 dark:text-stone-400">
              Complete Chapters · অধ্যায় ১—২০২০
            </p>
          </div>

          <div>
            <p className="font-display text-3xl sm:text-4xl font-semibold tabular-nums text-[#171513] dark:text-[#F4EFE6]">
              {Math.round(totalWords / 1000).toLocaleString()}K+
            </p>
            <p className="mt-1 text-xs tracking-[0.16em] uppercase text-stone-500 dark:text-stone-400">
              Bengali Literary Words
            </p>
          </div>

          <div>
            <p className="font-display text-3xl sm:text-4xl font-semibold tabular-nums text-[#171513] dark:text-[#F4EFE6]">
              8
            </p>
            <p className="mt-1 text-xs tracking-[0.16em] uppercase text-stone-500 dark:text-stone-400">
              Ancient Elemental Dragons
            </p>
          </div>

          <div>
            <p className="font-display text-3xl sm:text-4xl font-semibold tabular-nums text-[#171513] dark:text-[#F4EFE6]">
              12
            </p>
            <p className="mt-1 text-xs tracking-[0.16em] uppercase text-stone-500 dark:text-stone-400">
              Spiritual Covenant Bonds
            </p>
          </div>
        </div>
      </section>

      {/* Four Grand Eras / Curatorial Volumes */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#9A712D] dark:text-[#D4AF63]">
              Archival Structure
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#171513] dark:text-[#F4EFE6]">
              Four Books of the Chronicle
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenLore}
            className="text-xs tracking-[0.16em] uppercase text-stone-600 dark:text-stone-400 hover:text-[#9A712D] dark:hover:text-[#D4AF63] transition-colors cursor-pointer"
          >
            Inspect Cosmology & Lore Atlas →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-stone-200 dark:bg-stone-800 border-x border-b border-stone-200 dark:border-stone-800">
          {BOOK_VOLUMES.map((vol) => (
            <article
              key={vol.id}
              className="bg-[#FBF9F5] dark:bg-[#0E0D0C] p-8 sm:p-10 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs tracking-[0.18em] uppercase text-stone-500 dark:text-stone-400 tabular-nums">
                  <span className="text-[#9A712D] dark:text-[#D4AF63] font-medium">{vol.roman}</span>
                  <span>{vol.eraSubtitle}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#171513] dark:text-[#F4EFE6]">
                  {vol.titleEn}
                </h3>

                <p className="font-bengali text-base text-stone-700 dark:text-stone-300">
                  {vol.titleBn}
                </p>

                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed pt-1">
                  {vol.synopsis}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-200/80 dark:border-stone-800/80 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onOpenReader(vol.rangeStart)}
                  className="text-xs font-medium tracking-[0.16em] uppercase text-[#171513] dark:text-[#F4EFE6] hover:text-[#9A712D] dark:hover:text-[#D4AF63] transition-colors cursor-pointer"
                >
                  Read from Ch. {vol.rangeStart} →
                </button>

                <button
                  type="button"
                  onClick={() => onOpenArchiveVolume(vol.id)}
                  className="text-xs tracking-[0.14em] uppercase text-stone-500 dark:text-stone-400 hover:text-[#171513] dark:hover:text-[#F4EFE6] transition-colors cursor-pointer"
                >
                  Index
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Manuscript Opening Excerpt */}
      {firstChapter && (
        <section className="max-w-4xl mx-auto px-5 sm:px-8 pt-16">
          <div className="bg-[#F4F0E7] dark:bg-[#151412] border border-stone-200 dark:border-stone-800 px-6 sm:px-14 py-12 sm:py-16">
            <div className="text-center space-y-3">
              <p className="text-xs tracking-[0.22em] uppercase text-[#9A712D] dark:text-[#D4AF63]">
                Opening Folio · {firstChapter.arcTitle ?? 'Prologue'}
              </p>
              <h2 className="font-bengali text-2xl sm:text-3xl font-semibold text-[#171513] dark:text-[#F4EFE6]">
                অধ্যায় {firstChapter.bengaliNumber}: {firstChapter.title}
              </h2>
              <div className="flex justify-center pt-2">
                <ChapterOrnament className="w-44 h-5 text-[#171513] dark:text-[#F4EFE6]" />
              </div>
            </div>

            <div className="mt-10 max-w-2xl mx-auto space-y-5 font-bengali text-lg leading-[1.85] text-stone-800 dark:text-stone-200">
              {firstChapter.paragraphs.slice(0, 4).map((p, idx) => (
                <p key={idx} className={idx === 0 ? 'manuscript-dropcap' : ''}>
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-stone-300/70 dark:border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs tracking-[0.14em] uppercase text-stone-500 dark:text-stone-400 tabular-nums">
                {resumeChapter
                  ? `Active Bookmark Position · Chapter ${resumeChapter.number} of ${chapters.length}`
                  : `Chapter 1 of ${chapters.length}`}
              </p>

              <button
                type="button"
                onClick={() => onOpenReader(hasStarted ? lastChapter : 1)}
                className="px-6 py-3 text-xs font-medium tracking-[0.18em] uppercase bg-[#171513] text-[#FBF9F5] hover:bg-[#9A712D] dark:bg-[#D4AF63] dark:text-[#0E0D0C] dark:hover:bg-[#E2C27D] transition-colors cursor-pointer"
              >
                {hasStarted ? `Resume Chapter ${lastChapter}` : 'Enter Full Manuscript'}
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
