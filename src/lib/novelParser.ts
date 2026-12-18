import type { BookId, Chapter } from '../types/novel';

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const BENGALI_TO_LATIN: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

export function toLatinNumber(str: string): number {
  const normalized = str.replace(/[০-৯]/g, (ch) => BENGALI_TO_LATIN[ch] ?? ch);
  return parseInt(normalized, 10);
}

export function toBengaliNumerals(num: number): string {
  return String(num)
    .split('')
    .map((ch) => {
      const idx = Number(ch);
      return Number.isInteger(idx) && idx >= 0 && idx <= 9 ? BENGALI_DIGITS[idx] : ch;
    })
    .join('');
}

export function assignBookId(chapterNumber: number): BookId {
  if (chapterNumber <= 200) return 'book-1';
  if (chapterNumber <= 650) return 'book-2';
  if (chapterNumber <= 1400) return 'book-3';
  return 'book-4';
}

const CHAPTER_LINE_RE = /^অধ্যায়\s+([০-৯0-9]+)\s*[:：]\s*(.*)$/;
const ARC_HEADER_RE =
  /^([^\s]{1,25}\s+অধ্যায়\s*[:：].*|[^\s]{1,25}\s+পর্ব\s*[:：].*|মহাজাগতিক রহস্যের তৃতীয় যুগ)$/;

export function parseNovelCorpus(rawText: string): Chapter[] {
  const lines = rawText.split(/\r?\n/);
  const chapters: Chapter[] = [];
  const byNumber = new Map<number, Chapter>();

  let pendingArc: string | undefined;
  let current: Chapter | null = null;

  const finalizeCurrent = () => {
    if (!current) return;
    const joined = current.paragraphs.join(' ');
    const words = joined.trim() ? joined.trim().split(/\s+/).length : 0;
    current.wordCount = words;
    current.readMinutes = Math.max(1, Math.round(words / 170));
  };

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed) continue;

    const chapMatch = trimmed.match(CHAPTER_LINE_RE);
    if (chapMatch) {
      const num = toLatinNumber(chapMatch[1]);
      const title = chapMatch[2].trim();

      // Handle duplicate chapter header seamlessly (e.g. Ch. 1702 in source manuscript)
      const existing = byNumber.get(num);
      if (existing) {
        if (title && title !== existing.title) {
          existing.subHeading = existing.subHeading
            ? `${existing.subHeading} · ${title}`
            : title;
        }
        current = existing;
        continue;
      }

      finalizeCurrent();

      const chapter: Chapter = {
        number: num,
        bengaliNumber: toBengaliNumerals(num),
        title,
        arcTitle: pendingArc,
        bookId: assignBookId(num),
        paragraphs: [],
        wordCount: 0,
        readMinutes: 1,
      };
      pendingArc = undefined;
      chapters.push(chapter);
      byNumber.set(num, chapter);
      current = chapter;
      continue;
    }

    if (ARC_HEADER_RE.test(trimmed)) {
      pendingArc = trimmed;
      continue;
    }

    if (current) {
      current.paragraphs.push(trimmed);
    }
  }

  finalizeCurrent();
  return chapters;
}
