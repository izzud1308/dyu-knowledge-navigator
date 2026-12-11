// D-44: both dictionaries have the same keys, and every literal t('key') in src/ exists.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import zh from '../src/i18n/zh-TW.json';
import en from '../src/i18n/en.json';

const files = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(d, e.name)) : /\.tsx?$/.test(e.name) ? [path.join(d, e.name)] : []));
describe('i18n', () => {
  it('zh-TW and en have the same keys', () => { expect(Object.keys(en).sort()).toEqual(Object.keys(zh).sort()); });
  it('no empty strings', () => { for (const d of [zh, en] as Record<string, string>[]) for (const [k, v] of Object.entries(d)) expect(v, k).not.toBe(''); });
  it('every literal key used in src exists', () => {
    const used = new Set<string>();
    for (const f of files('src')) for (const m of fs.readFileSync(f, 'utf8').matchAll(/\bt\('([a-zA-Z][\w.-]*[\w-])'\s*[,)]/g)) used.add(m[1]);
    const missing = [...used].filter((k) => !(k in zh));
    expect(missing).toEqual([]);
  });
});
