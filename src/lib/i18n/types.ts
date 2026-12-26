// Shapes of the translated free text for the Thai (/th) and Simplified Chinese
// (/zh) versions of the site. The English records in src/lib/schools.ts,
// activities.ts and camps.ts stay the single source of truth for names,
// slugs, ages, prices, dates, phones, URLs and addresses. Only words that
// need translating live in src/lib/th/* and src/lib/zh/*. A listing with no
// entry is left off that language, so no page mixes two languages.

export interface SchoolTr {
  /** Same paragraphs as the English description, joined with "\n\n". */
  description: string;
  ageRange?: string;
  languageOfInstruction?: string;
  /** Translation of feeRange; figures identical, keep "(2025/26)"-style notes translated. */
  feeRange?: string;
  /** Translation of the English `location` line, when the school has one. */
  location?: string;
}

export interface ActivityTr {
  /** Place name in the reader's script (e.g. หางดง / 杭东 (Hang Dong)), or a translated descriptor. */
  district?: string;
  venue?: string;
  transit?: string;
  hours?: string;
  /** Translation of price.note. */
  priceNote?: string;
  description: string;
  worthKnowing?: string;
  closedNote?: string;
  /** Only when a branch label has words to translate; same order as English. */
  branches?: string[];
}

export interface SessionTr {
  programme: string;
  previousRun?: string;
  hours?: string;
  minimumBooking?: string;
  venue?: string;
  supervisionRatio?: string;
  note?: string;
}

export interface CampTr {
  area: string;
  mainVenue?: string;
  tagline?: string;
  highlights?: string[];
  photoAlt?: string;
  photoCaption?: string;
  description: string;
  worthKnowing?: string;
  /** Keyed by the English session id. Every session needs an entry. */
  sessions: Record<string, SessionTr>;
}
