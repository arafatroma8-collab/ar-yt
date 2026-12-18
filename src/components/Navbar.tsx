import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppView } from '../types/novel';
import { BlackMoonMark } from './CelestialEmblem';

interface NavbarProps {
  activeView: AppView;
  lastChapter: number;
  hasStarted: boolean;
  onNavigate: (view: AppView) => void;
  onOpenReader: (chapterNum?: number) => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'chronicle', label: 'Chronicle' },
  { id: 'archive', label: 'Archive' },
  { id: 'lore', label: 'Lore Atlas' },
  { id: 'bookmarks', label: 'Bookmarks' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  lastChapter,
  hasStarted,
  onNavigate,
  onOpenReader,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const ctaLabel = hasStarted ? `Resume Ch. ${lastChapter}` : 'Begin Ch. 01';

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/90 dark:border-stone-800/90 bg-[#FBF9F5]/95 dark:bg-[#0E0D0C]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigate('chronicle');
          }}
          className="flex items-center gap-2.5 shrink-0 text-[#171513] dark:text-[#F4EFE6] hover:opacity-80 transition-opacity cursor-pointer"
        >
          <BlackMoonMark className="w-5 h-5 text-[#9A712D] dark:text-[#D4AF63]" />
          <span className="font-display text-lg sm:text-xl font-semibold tracking-[0.14em] uppercase whitespace-nowrap">
            RAFSAN THE DEVIL
          </span>
        </button>

        {/* Zone 2: 4 Single-Line Navigation Links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`text-sm tracking-wide whitespace-nowrap transition-colors cursor-pointer py-1 border-b ${
                  isActive
                    ? 'text-[#171513] dark:text-[#F4EFE6] font-medium border-[#9A712D] dark:border-[#D4AF63]'
                    : 'text-stone-600 dark:text-stone-400 border-transparent hover:text-[#171513] dark:hover:text-[#F4EFE6]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA Button (+ mobile menu trigger on small viewports) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenReader(hasStarted ? lastChapter : 1);
            }}
            className="px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium tracking-wider uppercase whitespace-nowrap bg-[#171513] text-[#FBF9F5] hover:bg-[#9A712D] dark:bg-[#D4AF63] dark:text-[#0E0D0C] dark:hover:bg-[#E2C27D] transition-colors cursor-pointer"
          >
            {ctaLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 text-stone-700 dark:text-stone-300 hover:text-[#171513] dark:hover:text-white cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 dark:border-stone-800 bg-[#FBF9F5] dark:bg-[#0E0D0C] px-5 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate(item.id);
                }}
                className={`w-full text-left py-2.5 px-2 text-sm tracking-wide flex items-center justify-between cursor-pointer ${
                  isActive
                    ? 'text-[#9A712D] dark:text-[#D4AF63] font-semibold'
                    : 'text-stone-700 dark:text-stone-300'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
