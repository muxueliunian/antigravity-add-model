/**
 * Addon UI language. English source text is the message key (gettext style), so an
 * untranslated or unknown message always renders its English original.
 */
import * as fs from 'node:fs';
import * as path from 'node:path';
import { ADDON_SETTINGS_FILE } from './addonSettings';
import { writeJsonAtomic } from './modelStore';
import { ja } from './locales/ja';
import { zhCN } from './locales/zh-CN';

export type AddonLocale = 'en' | 'zh-CN' | 'ja';
export type LocalePreference = 'auto' | AddonLocale;
export interface LocaleState {
  preference: LocalePreference;
  locale: AddonLocale;
  messages: Readonly<Record<string, string>>;
}

export const catalogs: Readonly<Record<AddonLocale, Readonly<Record<string, string>>>> = {
  en: {},
  'zh-CN': zhCN,
  ja,
};

/** The user edits this file by hand too, so tolerate the byte order mark some editors add. */
function readSettings(filename: string): Record<string, unknown> {
  const parsed: unknown = JSON.parse(fs.readFileSync(filename, 'utf8').replace(/^\uFEFF/, ''));
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed))
    throw new Error(`${ADDON_SETTINGS_FILE} must contain a JSON object`);
  return parsed as Record<string, unknown>;
}

export function isLocalePreference(value: unknown): value is LocalePreference {
  return value === 'auto' || (typeof value === 'string' && Object.prototype.hasOwnProperty.call(catalogs, value));
}

/** Maps an OS/Chromium locale tag; only Simplified Chinese has a Chinese catalog. */
export function resolveLocale(preference: LocalePreference, systemLocale: string): AddonLocale {
  if (preference !== 'auto') return preference;
  const tag = systemLocale.trim().toLowerCase().replace(/_/g, '-');
  if (tag === 'ja' || tag.startsWith('ja-')) return 'ja';
  if (/^zh(?:-hans)?(?:-(?:cn|sg|my))?$/.test(tag) || tag.startsWith('zh-hans-')) return 'zh-CN';
  return 'en';
}

export function translate(locale: AddonLocale, text: string, ...args: unknown[]): string {
  return (catalogs[locale][text] ?? text).replace(/\{(\d+)\}/g, (match, index: string) =>
    Number(index) < args.length ? String(args[Number(index)]) : match,
  );
}

export function readLocalePreference(directory: string): LocalePreference {
  try {
    const value = readSettings(path.join(directory, ADDON_SETTINGS_FILE)).locale;
    return isLocalePreference(value) ? value : 'auto';
  } catch {
    // A missing or unreadable settings file means the user never chose a language.
    return 'auto';
  }
}

export function writeLocalePreference(directory: string, preference: LocalePreference): void {
  const filename = path.join(directory, ADDON_SETTINGS_FILE);
  // The file also holds settings the user wrote; an unreadable one must fail here, not be replaced.
  const settings = fs.existsSync(filename) ? readSettings(filename) : {};
  writeJsonAtomic(filename, { ...settings, locale: preference });
}

export function localeState(preference: LocalePreference, systemLocale: string): LocaleState {
  const locale = resolveLocale(preference, systemLocale);
  return { preference, locale, messages: catalogs[locale] };
}
