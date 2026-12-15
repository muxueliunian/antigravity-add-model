"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.catalogs = void 0;
exports.isLocalePreference = isLocalePreference;
exports.resolveLocale = resolveLocale;
exports.translate = translate;
exports.readLocalePreference = readLocalePreference;
exports.writeLocalePreference = writeLocalePreference;
exports.localeState = localeState;
/**
 * Addon UI language. English source text is the message key (gettext style), so an
 * untranslated or unknown message always renders its English original.
 */
const fs = __importStar(require("node:fs"));
const path = __importStar(require("node:path"));
const addonSettings_1 = require("./addonSettings");
const modelStore_1 = require("./modelStore");
const ja_1 = require("./locales/ja");
const zh_CN_1 = require("./locales/zh-CN");
exports.catalogs = {
    en: {},
    'zh-CN': zh_CN_1.zhCN,
    ja: ja_1.ja,
};
/** The user edits this file by hand too, so tolerate the byte order mark some editors add. */
function readSettings(filename) {
    const parsed = JSON.parse(fs.readFileSync(filename, 'utf8').replace(/^\uFEFF/, ''));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed))
        throw new Error(`${addonSettings_1.ADDON_SETTINGS_FILE} must contain a JSON object`);
    return parsed;
}
function isLocalePreference(value) {
    return value === 'auto' || (typeof value === 'string' && Object.prototype.hasOwnProperty.call(exports.catalogs, value));
}
/** Maps an OS/Chromium locale tag; only Simplified Chinese has a Chinese catalog. */
function resolveLocale(preference, systemLocale) {
    if (preference !== 'auto')
        return preference;
    const tag = systemLocale.trim().toLowerCase().replace(/_/g, '-');
    if (tag === 'ja' || tag.startsWith('ja-'))
        return 'ja';
    if (/^zh(?:-hans)?(?:-(?:cn|sg|my))?$/.test(tag) || tag.startsWith('zh-hans-'))
        return 'zh-CN';
    return 'en';
}
function translate(locale, text, ...args) {
    return (exports.catalogs[locale][text] ?? text).replace(/\{(\d+)\}/g, (match, index) => Number(index) < args.length ? String(args[Number(index)]) : match);
}
function readLocalePreference(directory) {
    try {
        const value = readSettings(path.join(directory, addonSettings_1.ADDON_SETTINGS_FILE)).locale;
        return isLocalePreference(value) ? value : 'auto';
    }
    catch {
        // A missing or unreadable settings file means the user never chose a language.
        return 'auto';
    }
}
function writeLocalePreference(directory, preference) {
    const filename = path.join(directory, addonSettings_1.ADDON_SETTINGS_FILE);
    // The file also holds settings the user wrote; an unreadable one must fail here, not be replaced.
    const settings = fs.existsSync(filename) ? readSettings(filename) : {};
    (0, modelStore_1.writeJsonAtomic)(filename, { ...settings, locale: preference });
}
function localeState(preference, systemLocale) {
    const locale = resolveLocale(preference, systemLocale);
    return { preference, locale, messages: exports.catalogs[locale] };
}
//# sourceMappingURL=i18n.js.map