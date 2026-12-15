import { afterEach, describe, expect, it, vi } from 'vitest';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import * as path from 'node:path';
import { runInContext } from 'node:vm';
import { JSDOM } from 'jsdom';
import ts from 'typescript';
import { parseAddonSettings } from '../addonSettings';
import {
  type AddonLocale,
  catalogs,
  localeState,
  readLocalePreference,
  resolveLocale,
  translate,
  writeLocalePreference,
} from '../i18n';

/** Every literal message passed to t(), tn() or translate() in shipped source. */
function usedMessages(): Set<string> {
  const used = new Set<string>();
  const files = readdirSync('src', { recursive: true, encoding: 'utf8' })
    .filter((name) => name.endsWith('.ts') && !name.endsWith('.d.ts') && !name.includes('__tests__'))
    .map((name) => path.join('src', name));
  for (const file of files) {
    const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.ES2022, true);
    const visit = (node: ts.Node) => {
      if (ts.isCallExpression(node) && ts.isIdentifier(node.expression)) {
        const name = node.expression.text;
        const messages =
          name === 't' ? [node.arguments[0]] : name === 'tn' ? node.arguments.slice(1, 3) : name === 'translate' ? [node.arguments[1]] : [];
        for (const message of messages) if (message && ts.isStringLiteralLike(message)) used.add(message.text);
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
  }
  return used;
}
const placeholders = (text: string) => (text.match(/\{\d+\}/g) || []).sort();

describe('message catalogs', () => {
  const used = usedMessages();

  it('finds the addon UI messages', () => {
    expect(used.size).toBeGreaterThan(300);
    expect(used).toContain('Custom Models');
  });

  it.each(['zh-CN', 'ja'] as AddonLocale[])('%s translates every used message with the same placeholders', (locale) => {
    const catalog = catalogs[locale];
    expect([...used].filter((message) => !Object.hasOwn(catalog, message))).toEqual([]);
    expect(Object.keys(catalog).filter((message) => !used.has(message))).toEqual([]);
    for (const [message, translation] of Object.entries(catalog)) {
      expect(translation.trim(), message).not.toBe('');
      expect(placeholders(translation), message).toEqual(placeholders(message));
    }
  });

  it('falls back to the English source and fills positional arguments', () => {
    expect(translate('en', 'Saved {0} models.', 3)).toBe('Saved 3 models.');
    expect(translate('zh-CN', 'Saved {0} models.', 3)).toBe('已保存 3 个模型。');
    expect(translate('ja', 'An unknown message {0}', 'x')).toBe('An unknown message x');
  });
});

describe('locale preference', () => {
  const directories: string[] = [];
  afterEach(() => {
    for (const directory of directories.splice(0)) rmSync(directory, { recursive: true, force: true });
  });
  const directory = () => {
    const value = mkdtempSync(path.join(tmpdir(), 'agy-locale-'));
    directories.push(value);
    return value;
  };

  it.each([
    ['ja', 'ja'],
    ['ja-JP', 'ja'],
    ['zh-CN', 'zh-CN'],
    ['zh_CN', 'zh-CN'],
    ['zh', 'zh-CN'],
    ['zh-Hans-HK', 'zh-CN'],
    ['zh-TW', 'en'],
    ['zh-Hant', 'en'],
    ['en-US', 'en'],
    ['fr', 'en'],
  ])('follows the system locale %s as %s', (system, expected) => {
    expect(resolveLocale('auto', system)).toBe(expected);
  });

  it('lets an explicit choice override the system locale', () => {
    expect(resolveLocale('en', 'ja-JP')).toBe('en');
    expect(localeState('ja', 'en-US')).toMatchObject({ preference: 'ja', locale: 'ja', messages: catalogs.ja });
  });

  it('persists the choice beside other addon settings and ignores invalid files', () => {
    const dir = directory();
    expect(readLocalePreference(dir)).toBe('auto');
    writeFileSync(path.join(dir, 'addon_settings.json'), JSON.stringify({ other: true, locale: 'xx' }));
    expect(readLocalePreference(dir)).toBe('auto');
    writeLocalePreference(dir, 'zh-CN');
    expect(readLocalePreference(dir)).toBe('zh-CN');
    expect(JSON.parse(readFileSync(path.join(dir, 'addon_settings.json'), 'utf8'))).toEqual({ other: true, locale: 'zh-CN' });
    writeFileSync(path.join(dir, 'addon_settings.json'), '{broken');
    expect(readLocalePreference(dir)).toBe('auto');
  });

  it('never discards settings the user wrote in the same file', () => {
    const dir = directory();
    const filename = path.join(dir, 'addon_settings.json');
    writeFileSync(filename, '\uFEFF' + JSON.stringify({ hiddenNativeModels: ['gemini-x'], locale: 'ja' }));
    expect(readLocalePreference(dir)).toBe('ja');
    writeLocalePreference(dir, 'zh-CN');
    const text = readFileSync(filename, 'utf8');
    expect(JSON.parse(text)).toEqual({ hiddenNativeModels: ['gemini-x'], locale: 'zh-CN' });
    const warn = vi.fn();
    expect(parseAddonSettings(text, warn).hiddenNativeModels).toEqual(['gemini-x']);
    expect(warn).not.toHaveBeenCalled();
    writeFileSync(filename, '{broken');
    expect(() => writeLocalePreference(dir, 'ja')).toThrow();
    expect(readFileSync(filename, 'utf8')).toBe('{broken');
  });
});

describe('localized settings section', () => {
  const preload = ts.transpileModule(readFileSync(path.resolve('src/customPreload.ts'), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const windows: JSDOM[] = [];
  afterEach(() => {
    for (const dom of windows.splice(0)) {
      dom.window.dispatchEvent(new dom.window.Event('pagehide'));
      dom.window.close();
    }
  });

  async function mount(preference: 'auto' | AddonLocale, system = 'en-US') {
    const dom = new JSDOM(
      '<!doctype html><html><head></head><body><section id="settings"><h2>Models &amp; Usage</h2></section></body></html>',
      { url: 'http://127.0.0.1:54321/settings', runScripts: 'outside-only', pretendToBeVisual: true },
    );
    windows.push(dom);
    await new Promise<void>((done) => dom.window.addEventListener('DOMContentLoaded', () => done(), { once: true }));
    let current = preference;
    const invoke = vi.fn(async (channel: string, value?: unknown) => {
      if (channel === 'storage:get-custom-models') return [];
      if (channel === 'storage:get-locale') return localeState(current, system);
      if (channel === 'storage:set-locale') {
        current = value as typeof current;
        return localeState(current, system);
      }
      throw new Error(`Unexpected IPC: ${channel}`);
    });
    const context = dom.getInternalVMContext();
    Object.assign(context, {
      exports: {},
      require: (id: string) => {
        if (id !== 'electron') throw new Error(`Sandbox dependency ${id}`);
        return { ipcRenderer: { invoke } };
      },
    });
    runInContext(preload, context);
    dom.window.dispatchEvent(new dom.window.Event('DOMContentLoaded'));
    const document = dom.window.document;
    await vi.waitFor(() => expect(document.getElementById('agy-custom-models-section')).not.toBeNull());
    return { dom, document, invoke };
  }
  const heading = (document: Document) => document.querySelector('#agy-custom-models-section h2')?.textContent;

  it('follows a Japanese system locale', async () => {
    const { document } = await mount('auto', 'ja-JP');
    expect(heading(document)).toBe('カスタムモデル');
    expect((document.getElementById('agy-language') as HTMLSelectElement).value).toBe('auto');
  });

  it('switches language in place and persists the choice', async () => {
    const { dom, document, invoke } = await mount('zh-CN');
    expect(heading(document)).toBe('自定义模型');
    expect(document.getElementById('agy-add-model')?.textContent).toBe('添加模型');
    const language = document.getElementById('agy-language') as HTMLSelectElement;
    language.value = 'ja';
    language.dispatchEvent(new dom.window.Event('change'));
    await vi.waitFor(() => expect(heading(document)).toBe('カスタムモデル'));
    expect(invoke).toHaveBeenCalledWith('storage:set-locale', 'ja');
    expect((document.getElementById('agy-language') as HTMLSelectElement).value).toBe('ja');
    expect(document.querySelectorAll('#agy-custom-models-section')).toHaveLength(1);
  });

  it('renders English when the language is unavailable', async () => {
    const { document } = await mount('en');
    expect(heading(document)).toBe('Custom Models');
  });
});

describe('localized context ring', () => {
  const preload = ts.transpileModule(readFileSync(path.resolve('src/contextUsagePreload.ts'), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  let dom: JSDOM | undefined;
  afterEach(() => {
    dom?.window.dispatchEvent(new dom.window.Event('pagehide'));
    dom?.window.close();
  });

  it('describes usage in the active language and follows a switch from the settings', async () => {
    dom = new JSDOM(
      '<!doctype html><html><body><div data-testid="agent-input-box"><textarea></textarea><button data-testid="model-selector-trigger">Exact model</button></div></body></html>',
      { url: 'https://app.example/c/aaaaaaaa-1111-2222-3333-444444444444', runScripts: 'outside-only', pretendToBeVisual: true },
    );
    await new Promise<void>((done) => dom!.window.addEventListener('DOMContentLoaded', () => done(), { once: true }));
    const invoke = vi.fn(async (channel: string) => {
      if (channel === 'storage:get-locale') return localeState('zh-CN', 'en-US');
      if (channel === 'storage:get-custom-models') return [];
      if (channel === 'storage:get-chat-context-usage')
        return { conversationId: 'aaaaaaaa-1111-2222-3333-444444444444', source: 'estimated', currentTokens: 1234, maxTokens: 200000, limitSource: 'configured' };
      throw new Error(`Unexpected IPC ${channel}`);
    });
    Object.assign(dom.getInternalVMContext(), {
      exports: {},
      require: () => ({ ipcRenderer: { invoke } }),
    });
    runInContext(preload, dom.getInternalVMContext());
    dom.window.dispatchEvent(new dom.window.Event('DOMContentLoaded'));
    const ring = () => dom!.window.document.querySelector<HTMLButtonElement>('[data-agy-context-ring]');
    await vi.waitFor(() =>
      expect(ring()?.title).toBe(
        '可见对话估算：约 1,234 个 token / 上下文上限 200,000（已配置）。不包括隐藏的提示词、工具定义和图片，实际用量可能更高。',
      ),
    );
    dom.window.dispatchEvent(new dom.window.CustomEvent('agy-locale-change', { detail: localeState('en', 'en-US') }));
    expect(ring()?.title).toBe(
      'Visible transcript estimate: ~1,234 tokens / 200,000 context limit (configured). Hidden prompts, tool definitions and images are not included; actual usage can be higher.',
    );
  });
});
