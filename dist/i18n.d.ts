export type AddonLocale = 'en' | 'zh-CN' | 'ja';
export type LocalePreference = 'auto' | AddonLocale;
export interface LocaleState {
    preference: LocalePreference;
    locale: AddonLocale;
    messages: Readonly<Record<string, string>>;
}
export declare const catalogs: Readonly<Record<AddonLocale, Readonly<Record<string, string>>>>;
export declare function isLocalePreference(value: unknown): value is LocalePreference;
/** Maps an OS/Chromium locale tag; only Simplified Chinese has a Chinese catalog. */
export declare function resolveLocale(preference: LocalePreference, systemLocale: string): AddonLocale;
export declare function translate(locale: AddonLocale, text: string, ...args: unknown[]): string;
export declare function readLocalePreference(directory: string): LocalePreference;
export declare function writeLocalePreference(directory: string, preference: LocalePreference): void;
export declare function localeState(preference: LocalePreference, systemLocale: string): LocaleState;
//# sourceMappingURL=i18n.d.ts.map