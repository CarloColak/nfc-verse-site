export type Language = "en" | "de" | "hr";
export type Preferences = { language: Language; seed: number; startDay: number };
export function localDay(date?: Date): number;
export function loadPreferences(storage: Storage | undefined, now?: Date, randomSeed?: () => number): Preferences;
export function saveLanguage(storage: Storage | undefined, preferences: Preferences, language: Language): Preferences;
export function selectDailyVerse<T extends { id: string }>(catalog: T[], preferences: Preferences, now?: Date): T;
export function watchLocalDay(onDay: (date: Date) => void, win?: Window, doc?: Document): () => void;
