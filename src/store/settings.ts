// Settings kept in this browser only (UI_SPEC.md §1.2): interface language, demo persona, semantic model switch, motion.
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type Lang = 'zh' | 'en';
type Nav = Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
const nav = typeof navigator !== 'undefined' ? (navigator as Nav) : undefined;
// With the model loaded the tab uses about 1.1 GB (measured 11 Dec in Chrome: tokenizer ≈ 170 MB of JS heap, model and
// runtime the rest). Phones that report under 4 GB, or ask to save data, start in keyword + concept mode; Settings turns
// the model on. Browsers that do not report memory (Safari, Firefox) start the model as usual.
const saveData = !!nav?.connection?.saveData;
const lowMemory = typeof nav?.deviceMemory === 'number' && nav.deviceMemory < 4;

interface SettingsState {
  ui: Lang;
  persona: string;
  lexicalOnly: boolean; // Settings → 只用關鍵字＋概念 (also on by default when the browser asks to save data)
  reduceMotion: boolean;
  semanticConsent: boolean; // the user allowed the first model download (D-71)
  resultLang: '' | 'zh-Hant' | 'en'; // Settings → 結果語言偏好: listed first, others still shown
  largeText: boolean; // Settings → 文字大小 大 (root scaled by 112.5%)
  setResultLang: (v: '' | 'zh-Hant' | 'en') => void;
  setLargeText: (v: boolean) => void;
  setSemanticConsent: (v: boolean) => void;
  setUi: (ui: Lang) => void;
  setPersona: (id: string) => void;
  setLexicalOnly: (v: boolean) => void;
  setReduceMotion: (v: boolean) => void;
}

const safeStorage = createJSONStorage(() => {
  try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); return localStorage; } catch { return sessionStorage; }
});

export const useSettings = create<SettingsState>()(persist((set) => ({
  ui: 'zh', persona: 'P-CHEN', lexicalOnly: saveData || lowMemory, reduceMotion: false, semanticConsent: false, resultLang: '', largeText: false,
  setResultLang: (resultLang) => set({ resultLang }), setLargeText: (largeText) => set({ largeText }),
  setSemanticConsent: (semanticConsent) => set({ semanticConsent }),
  setUi: (ui) => set({ ui }), setPersona: (persona) => set({ persona }),
  setLexicalOnly: (lexicalOnly) => set({ lexicalOnly }), setReduceMotion: (reduceMotion) => set({ reduceMotion }),
}), { name: 'dyu-nav-settings', storage: safeStorage, version: 1 }));
