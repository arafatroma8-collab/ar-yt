import type { BookVolume } from '../types/novel';

export const NOVEL_ASSET_URL = '/assets/aistudio/Paste_December_18__2026_-_6_22AM_00a02121';

export const BOOK_VOLUMES: BookVolume[] = [
  {
    id: 'book-1',
    roman: 'VOL. I',
    titleEn: 'Black Moon & The Five Worlds',
    titleBn: 'কালো চাঁদ ও পাঁচ জগতের জাগরণ',
    rangeStart: 1,
    rangeEnd: 200,
    eraSubtitle: 'Chapters 1 — 200',
    synopsis:
      'From an ordinary city on Earth beneath a sudden Black Moon, Rafsan awakens ancient Dragon Flame, enters the Five Worlds Grand Academy, binds with Azurion and Frostar, and crosses paths with Dark King Lucifer.',
  },
  {
    id: 'book-2',
    roman: 'VOL. II',
    titleEn: 'Void Gate & The Origin Seal',
    titleBn: 'শূন্যতার দরজা ও অরিজিন ডেভিল',
    rangeStart: 201,
    rangeEnd: 650,
    eraSubtitle: 'Chapters 201 — 650',
    synopsis:
      'Against Vargon of the Void, Time Dragon Kronos reveals the Thirteenth Power—the Origin Devil. Twelve Spiritual Bonds begin to converge as Verax rises from forgotten Imperial ruins.',
  },
  {
    id: 'book-3',
    roman: 'VOL. III',
    titleEn: 'Shadow of Verax & Primordial Silence',
    titleBn: 'ভেরাক্সের মহাযুদ্ধ ও নালথারের ছায়া',
    rangeStart: 651,
    rangeEnd: 1400,
    eraSubtitle: 'Chapters 651 — 1400',
    synopsis:
      'With Seraphiel and the guardians of light and shadow, Rafsan walks the Halls of Memory to uncover the First Devil Emperor’s unfinished legacy before facing Nalthar—older than creation itself.',
  },
  {
    id: 'book-4',
    roman: 'VOL. IV',
    titleEn: 'The New Universe & Archon Zero',
    titleBn: 'নতুন মহাবিশ্ব ও আর্কন জিরো',
    rangeStart: 1401,
    rangeEnd: 2020,
    eraSubtitle: 'Chapters 1401 — 2020',
    synopsis:
      'Beyond the boundaries of the Six Worlds lies the Third Era of Cosmic Mystery. Rafsan confronts Nalthar’s extinction decree and the final sovereign outside creation: Archon Zero.',
  },
];

export interface LoreEntry {
  id: string;
  category: 'Realms' | 'Dragons' | 'Personae';
  nameEn: string;
  nameBn: string;
  epithet: string;
  description: string;
  milestoneChapter: number;
  milestoneLabel: string;
}

export const LORE_ENTRIES: LoreEntry[] = [
  // Realms
  {
    id: 'realm-astria',
    category: 'Realms',
    nameEn: 'Astria',
    nameBn: 'অ্যাস্ট্রিয়া',
    epithet: 'First Realm · Seat of the Grand Academy',
    description:
      'The nexus world housing the Five Worlds Grand Academy, where apprentices of bloodlines and spiritual bonds first confront the Black Moon prophecy.',
    milestoneChapter: 8,
    milestoneLabel: 'Ch. 8 · Five Worlds Grand Academy',
  },
  {
    id: 'realm-glaciera',
    category: 'Realms',
    nameEn: 'Glaciera',
    nameBn: 'গ্লেসিয়ারা',
    epithet: 'Second Realm · Frozen Monolith & Ice Temple',
    description:
      'A sovereign realm of eternal frost and crystal citadels, guarded by the Ice Princess Elina and the second primordial seal.',
    milestoneChapter: 66,
    milestoneLabel: 'Ch. 66 · Journey to the Second World',
  },
  {
    id: 'realm-solaria',
    category: 'Realms',
    nameEn: 'Solaria',
    nameBn: 'সোলারিয়া',
    epithet: 'Third Realm · Sanctuary of Radiance',
    description:
      'A luminous civilization whose solar temples guard the equilibrium between ancient flame and the encroaching Void.',
    milestoneChapter: 90,
    milestoneLabel: 'Ch. 90 · Sign of Solaria',
  },
  {
    id: 'realm-dragonheart',
    category: 'Realms',
    nameEn: 'Dragonheart',
    nameBn: 'ড্রাগনহার্ট',
    epithet: 'Fifth Realm · Ancient Dragon Dominion',
    description:
      'Capital of the dragon lineage where royal archives preserve the lost chronicle of the First Devil Emperor and the Eight Dragons.',
    milestoneChapter: 133,
    milestoneLabel: 'Ch. 133 · Capital Dragonheart',
  },
  {
    id: 'realm-necros',
    category: 'Realms',
    nameEn: 'Shadow Dominion',
    nameBn: 'লুসিফারের অন্ধকার রাজ্য',
    epithet: 'Citadel of the Dark King',
    description:
      'Fortress of obsidian stone and sevenfold shadow powers ruled by Dark King Lucifer and Dark Queen Lilith.',
    milestoneChapter: 41,
    milestoneLabel: 'Ch. 41 · The Dark Fortress',
  },
  // Dragons
  {
    id: 'dragon-azurion',
    category: 'Dragons',
    nameEn: 'Azurion',
    nameBn: 'অ্যাজুরিয়ন',
    epithet: 'Dragon of Blue Flame · First Covenant',
    description:
      'The ancient azure dragon who tests Rafsan inside the hidden cavern with blue fire before forging the First Dragon Bond.',
    milestoneChapter: 35,
    milestoneLabel: 'Ch. 35 · Identity of Azurion',
  },
  {
    id: 'dragon-frostar',
    category: 'Dragons',
    nameEn: 'Frostar',
    nameBn: 'ফ্রস্টার',
    epithet: 'Sovereign Ice Dragon',
    description:
      'Ancient ice dragon awakened alongside the frost seal, bearing dominion over crystalline stillness and glacial storms.',
    milestoneChapter: 140,
    milestoneLabel: 'Ch. 140 · Awakening of Frostar',
  },
  {
    id: 'dragon-kronos',
    category: 'Dragons',
    nameEn: 'Kronos',
    nameBn: 'ক্রোনাস',
    epithet: 'First Guardian of Time',
    description:
      'Dwelling beyond the river of temporal flow, Kronos preserves the memory of creation and unlocks the secrets of the Origin Devil.',
    milestoneChapter: 323,
    milestoneLabel: 'Ch. 323 · Guardian of Time',
  },
  // Personae
  {
    id: 'char-rafsan',
    category: 'Personae',
    nameEn: 'Rafsan the Devil',
    nameBn: 'রাফসান',
    epithet: 'Heir of the Thirteenth Power · Origin Devil',
    description:
      'Born seemingly ordinary on Earth, chosen by the Black Moon to carry the forgotten Thirteenth Power bridging light, shadow, and creation.',
    milestoneChapter: 1,
    milestoneLabel: 'Ch. 1 · Beginning of an Unknown Future',
  },
  {
    id: 'char-lucifer',
    category: 'Personae',
    nameEn: 'Dark King Lucifer & Lilith',
    nameBn: 'ডার্ক কিং লুসিফার ও লিলিথ',
    epithet: 'Rulers of the Seven Dark Powers',
    description:
      'Formidable sovereigns of darkness whose ancient prophecies intertwine intimately with Rafsan’s bloodline and true destiny.',
    milestoneChapter: 43,
    milestoneLabel: 'Ch. 43 · Realm of Lucifer',
  },
  {
    id: 'char-elina',
    category: 'Personae',
    nameEn: 'Elina',
    nameBn: 'এলিনা',
    epithet: 'Princess of Glaciera · Second Spiritual Bond',
    description:
      'Awakened heir of the Frost Monolith and steadfast companion across the trials of the Twelve Bonds.',
    milestoneChapter: 23,
    milestoneLabel: 'Ch. 23 · Debut of Elina',
  },
  {
    id: 'char-verax',
    category: 'Personae',
    nameEn: 'Verax',
    nameBn: 'ভেরাক্স',
    epithet: 'Architect of the Fractured Order',
    description:
      'A vanished strategist from the era of the First Devil Emperor whose machinations destabilize all Five Worlds.',
    milestoneChapter: 420,
    milestoneLabel: 'Ch. 420 · Whisper of Verax',
  },
  {
    id: 'char-nalthar',
    category: 'Personae',
    nameEn: 'Nalthar',
    nameBn: 'নালথার',
    epithet: 'Last Entity of Primordial Silence',
    description:
      'An entity older than existence itself who regards creation as an error and seeks to return every cosmos to absolute silence.',
    milestoneChapter: 800,
    milestoneLabel: 'Ch. 800 · Voice from the Silence',
  },
  {
    id: 'char-archon',
    category: 'Personae',
    nameEn: 'Archon Zero',
    nameBn: 'আর্কন জিরো',
    epithet: 'Sovereign Outside Creation',
    description:
      'The final adversary standing beyond the borders of the New Universe, testing the ultimate meaning of freedom and continuity.',
    milestoneChapter: 1995,
    milestoneLabel: 'Ch. 1995 · The Final Name',
  },
];
