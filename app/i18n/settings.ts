export const fallbackLng = "en";
export const languages = ["en", "cs", "ja"] as const;
export type Language = (typeof languages)[number];

/** Posts are written in English only, whichever language the interface is in. */
export const postLanguage: Language = "en";
