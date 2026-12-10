/** Addon-owned channels only; vendor desktop APIs are left intact. */
import { app, ipcMain, shell } from 'electron';
import * as path from 'node:path';
import * as cryptoStore from './cryptoStore';
import { createModelManager } from './modelManagement';
import { createModelActions } from './modelActions';
import {
  type AddonLocale,
  isLocalePreference,
  localeState,
  readLocalePreference,
  resolveLocale,
  writeLocalePreference,
} from './i18n';

const settingsDirectory = () => path.join(app.getPath('home'), '.gemini', 'antigravity');

/** "Auto" follows the OS display language, not the locale Chromium picked for the vendor UI. */
function systemLocale(): string {
  return app.getPreferredSystemLanguages?.()[0] || app.getSystemLocale?.() || app.getLocale();
}

/** The addon's active UI language in the main process (dialogs). */
export function addonLocale(): AddonLocale {
  return resolveLocale(readLocalePreference(settingsDirectory()), systemLocale());
}

export function registerCustomModelHandlers(): void {
  const manager = createModelManager(settingsDirectory(), cryptoStore, (url) => shell.openExternal(url));
  const handle = (channel: string, action: (...args: unknown[]) => unknown) => {
    ipcMain.handle(channel, async (_event, ...args) => {
      try {
        return await action(...args);
      } catch (error) {
        if (channel === 'storage:get-custom-models' || channel === 'storage:export-custom-models') throw error;
        const status = (error as { status?: number }).status;
        return { success: false, error: (error as Error).message, ...(status ? { status } : {}) };
      }
    });
  };
  for (const [channel, action] of Object.entries(createModelActions(manager))) handle(channel, action);
  handle('storage:get-locale', () => localeState(readLocalePreference(settingsDirectory()), systemLocale()));
  handle('storage:set-locale', (preference) => {
    if (!isLocalePreference(preference)) throw new Error('Unsupported language.');
    writeLocalePreference(settingsDirectory(), preference);
    return localeState(preference, systemLocale());
  });
}
