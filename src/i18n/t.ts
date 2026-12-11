// t(): every visible string comes from UI_COPY.md via zh-TW.json / en.json (D-44).
import { useCallback } from 'react';
import zh from './zh-TW.json';
import en from './en.json';
import { useSettings, type Lang } from '../store/settings';

const dicts: Record<Lang, Record<string, string>> = { zh, en };
export type Vars = Record<string, string | number>;
export function translate(lang: Lang, key: string, vars?: Vars): string {
  let s = dicts[lang][key] ?? dicts.zh[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}
export function useT() {
  const ui = useSettings((s) => s.ui);
  return useCallback((key: string, vars?: Vars) => translate(ui, key, vars), [ui]);
}
