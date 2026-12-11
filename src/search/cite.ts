// Citation text built from a resource record (UI_COPY.md viewer.cite.format), shared by the Viewer and result rows.
import type { Meta } from './core.mjs';
type T = (key: string, vars?: Record<string, string | number>) => string;
export const shortTitle = (s: string) => s.split('｜').pop() || s;
export function citation(t: T, ui: 'zh' | 'en', m: Meta, course: { name_zh: string; name_en: string } | undefined, unit: string, n: number) {
  const person = String(m.author_display || m.instructor_display || '').split(' / ')[ui === 'zh' ? 0 : 1] || String(m.author_display || m.instructor_display || '');
  return t('viewer.cite.format', {
    person: person || t('prov.' + m.provenance), title: shortTitle(m.title_zh || m.title_en || ''), titleEn: shortTitle(m.title_en || m.title_zh || ''),
    ref: t(unit === 'slide' ? 'viewer.cite.ref.slide' : 'viewer.cite.ref.page', { n }), course: course ? (ui === 'zh' ? course.name_zh : course.name_en) : '—',
    semester: m.semester || '—', license: m.license_id.startsWith('CC') ? m.license_id.replace(/-/g, ' ').replace('CC0 1.0', 'CC0') : m.license_id,
  });
}
