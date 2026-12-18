import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { LORE_ENTRIES, type LoreEntry } from '../data/sagaMetadata';

interface LoreAtlasViewProps {
  onSelectChapter: (chapterNum: number) => void;
}

type LoreCategory = 'All' | LoreEntry['category'];

const CATEGORIES: LoreCategory[] = ['All', 'Realms', 'Dragons', 'Personae'];

export const LoreAtlasView: React.FC<LoreAtlasViewProps> = ({ onSelectChapter }) => {
  const [activeCategory, setActiveCategory] = useState<LoreCategory>('All');

  const items =
    activeCategory === 'All'
      ? LORE_ENTRIES
      : LORE_ENTRIES.filter((entry) => entry.category === activeCategory);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-24">
      <header className="pb-8 border-b border-stone-200 dark:border-stone-800 space-y-3">
        <p className="text-xs tracking-[0.2em] uppercase text-[#9A712D] dark:text-[#D4AF63]">
          Cosmological Compendium
        </p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#171513] dark:text-[#F4EFE6]">
            The Lore Atlas
          </h1>
          <p className="text-sm text-stone-500 dark:text-stone-400 max-w-md">
            Canonical index of realms, ancient dragon covenants, and sovereign figures across the
            Two Thousand and Twenty Chapters.
          </p>
        </div>
      </header>

      {/* Category Filter Bar */}
      <div className="py-5 border-b border-stone-200 dark:border-stone-800 flex flex-wrap items-center gap-6">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`pb-1 text-xs sm:text-sm tracking-wider uppercase transition-colors cursor-pointer border-b ${
                isActive
                  ? 'border-[#9A712D] dark:border-[#D4AF63] text-[#171513] dark:text-[#F4EFE6] font-semibold'
                  : 'border-transparent text-stone-500 dark:text-stone-400 hover:text-[#171513] dark:hover:text-[#F4EFE6]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Hairline Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-stone-200 dark:bg-stone-800 border-x border-b border-stone-200 dark:border-stone-800">
        {items.map((entry) => (
          <article
            key={entry.id}
            className="bg-[#FBF9F5] dark:bg-[#0E0D0C] p-7 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#9A712D] dark:text-[#D4AF63]">
                {entry.category}
              </p>

              <div>
                <h2 className="font-display text-2xl font-medium text-[#171513] dark:text-[#F4EFE6]">
                  {entry.nameEn}
                </h2>
                <p className="font-bengali text-base text-stone-600 dark:text-stone-300 mt-0.5">
                  {entry.nameBn}
                </p>
              </div>

              <p className="text-xs tracking-wide text-stone-500 dark:text-stone-400">
                {entry.epithet}
              </p>

              <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed pt-1">
                {entry.description}
              </p>
            </div>

            <div className="pt-4 border-t border-stone-200/80 dark:border-stone-800/80">
              <button
                type="button"
                onClick={() => onSelectChapter(entry.milestoneChapter)}
                className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#171513] dark:text-[#F4EFE6] hover:text-[#9A712D] dark:hover:text-[#D4AF63] transition-colors cursor-pointer"
              >
                <span>{entry.milestoneLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
