import type { Understanding, Resource } from './core.mjs';
export type MatchWords = { ws: string[]; aliases: string[] };
export function matchWords(q: string, u: Understanding, conceptById: Record<string, any>): MatchWords;
export function hitsIn(text: string, mw: MatchWords): string[];
export function flat(text: string): string;
export function snippet(text: string, mw: MatchWords, max?: number): { text: string; highlights: string[] };
export function matchingUnits(resource: Resource | undefined, mw: MatchWords): number[];
