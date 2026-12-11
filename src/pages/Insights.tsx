// Curriculum coverage (UI_SPEC.md §12; P1, coordinator only): how demo materials are spread across courses and
// concepts, and where the gaps are. No efficiency or quality claims (cov.banner). Counts use only the resources the
// coordinator may read; pending submissions are not counted.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Popover from '@radix-ui/react-dropdown-menu';
import { Icon } from '../components/ui/Icon';
import { useT } from '../i18n/t';
import { useSettings } from '../store/settings';
import { useData } from '../data/store';
import { useSubmissions } from '../store/submissions';
import { contains } from '../search/core.mjs';

const TABLE1 = ['AIM-STAT1', 'AIM-AIPY', 'MDC-COLOR', 'MDC-DIP', 'SEMI-EMATH'];

export default function Insights() {
  const t = useT(); const ui = useSettings((s) => s.ui); const persona = useSettings((s) => s.persona);
  const d = useData(); const engine = d.engine;
  const pending = useSubmissions((s) => s.items).filter((x) => x.status === 'pending');
  const [sem, setSem] = useState(''); const [unit, setUnit] = useState(''); const [access, setAccess] = useState('');
  if (d.status !== 'ready' || !engine) return <main id="main" className="nv-container" style={{ padding: 32 }}><div className="nv-skel" style={{ height: 240 }} /></main>;
  if (!d.personaList.find((p) => p.id === persona)?.roles.includes('coordinator')) return <main id="main" className="nv-container" style={{ padding: 32 }}><div className="nv-empty"><p className="nv-empty__title">{t('cov.notCoordinator')}</p><Link className="nv-btn nv-btn--secondary" to="/settings#persona">{t('persona.settings')}</Link></div></main>;
  const K = engine.meta.conceptById; const C = engine.meta.courseById;
  const nm = (x: any) => (x ? (ui === 'zh' ? x.name_zh : x.name_en) : '');
  const lbl = (k: string) => (ui === 'zh' ? K[k].label_zh : K[k].label_en);
  // filters (UI_SPEC.md §12): 範圍 = one department or the whole university (the coordinator's scope, D-62), 學期, 存取
  const unitOf = (r: (typeof d.resourceList)[number]) => r.meta.unit_scope || C[r.meta.course_id]?.unit_id;
  const visible = d.resourceList.filter((r) => engine.allowedFor(r.meta, persona) && (!sem || r.meta.semester === sem) && (!access || r.meta.access === access) && (!unit || unitOf(r) === unit));
  const hiddenIn = (cid: string) => d.resourceList.filter((r) => r.meta.course_id === cid && !engine.allowedFor(r.meta, persona)).length;
  const mapped = (c: string, k: string) => d.courseConcepts.some((x) => x.course_id === c && x.concept_id === k);
  const resIn = (c: string, k: string) => visible.filter((r) => r.meta.course_id === c && (r.meta.concept_ids || []).includes(k));
  const found = (c: string, k: string) => { const names = [K[k].label_zh, K[k].label_en, ...K[k].aliases_zh, ...K[k].aliases_en]; return visible.filter((r) => r.meta.course_id === c && r.units.some((u) => names.some((a) => contains(`${u.title} ${u.text}`, a)))); };
  const inScope = (cid: string) => !unit || C[cid]?.unit_id === unit;
  const devCourses = [...new Set(d.courseConcepts.filter((x) => K[x.concept_id]?.domain === 'semiconductor_devices').map((x) => x.course_id))].filter((c) => C[c]).slice(0, 6);
  const rowsFor = (courses: string[], domains?: string[]) => [...new Set(d.courseConcepts.filter((x) => courses.includes(x.course_id)).map((x) => x.concept_id))].filter((k) => K[k] && (!domains || domains.includes(K[k].domain)));
  const t1 = TABLE1.filter(inScope); const t2 = devCourses.filter(inScope);
  const tables: [string, string[], string[]][] = [['cov.table.dataImage', t1, rowsFor(t1)], ['cov.table.devices', t2, rowsFor(t2, ['semiconductor_devices'])]];
  const gapsConcepts = [...new Set(d.courseConcepts.filter((x) => resIn(x.course_id, x.concept_id).length === 0 && visible.some((r) => r.meta.course_id === x.course_id)).map((x) => x.concept_id))].filter((k) => K[k]);
  const gapsCourses = engine.atlas.courses.filter((c: any) => inScope(c.id) && !visible.some((r) => r.meta.course_id === c.id));
  const units = engine.atlas.units.filter((u: any) => engine.atlas.courses.some((c: any) => c.unit_id === u.id));
  const semesters = [...new Set(d.resourceList.map((r) => r.meta.semester).filter(Boolean))].sort().reverse() as string[];

  const cell = (c: string, k: string) => {
    const list = resIn(c, k); const isMapped = mapped(c, k);
    const f = !isMapped ? found(c, k) : [];
    if (!isMapped && !f.length) return <td key={c} className="nv-num" style={{ color: 'var(--text-tertiary)' }}>—</td>;
    const n = isMapped ? list.length : f.length; const items = isMapped ? list : f;
    const style = isMapped ? (n === 0 ? { color: 'var(--rust-700)', background: 'var(--bg-surface)', boxShadow: 'inset 0 0 0 1px var(--ink-200)' } : { background: n === 1 ? 'var(--jade-100)' : n === 2 ? 'var(--jade-200)' : 'var(--jade-300)', color: 'var(--ink-900)' })
      : { background: 'var(--bg-surface)', outline: '1px dotted var(--ink-500)', outlineOffset: -3 };
    return <td key={c} className="nv-num" style={{ padding: 0 }}>
      {n === 0 ? <span style={{ display: 'block', padding: '8px 10px', ...style }}>0</span> : <Popover.Root><Popover.Trigger asChild>
        <button type="button" style={{ display: 'block', width: '100%', padding: '8px 10px', ...style }} aria-label={t('cov.cellList', { course: nm(C[c]), concept: lbl(k), n })}>{n}</button></Popover.Trigger>
        <Popover.Portal><Popover.Content className="nv-menu" sideOffset={4} style={{ zIndex: 50, maxWidth: 320 }}>
          <p className="body-s" style={{ margin: '4px 8px', color: 'var(--text-secondary)' }}>{t('cov.cellList', { course: nm(C[c]), concept: lbl(k), n })}</p>
          {items.map((r) => <Popover.Item key={r.meta.id} asChild className="nv-menu__item"><Link to={`/r/${r.meta.id}`} lang="zh-Hant">{r.meta.title_zh}</Link></Popover.Item>)}
        </Popover.Content></Popover.Portal></Popover.Root>}
    </td>;
  };

  return (
    <main id="main" className="nv-container" style={{ padding: '24px var(--space-8) 56px' }}>
      <h1 className="display-m" style={{ margin: 0 }}>{t('cov.title')}</h1>
      <p className="body" style={{ margin: '6px 0 12px', color: 'var(--text-secondary)', maxWidth: 760 }}>{t('cov.lead')}</p>
      <div className="nv-filterbar" role="group" aria-label={t('filter.sheet')} style={{ marginBottom: 12 }}>
        {([['unit', unit, setUnit, [['', t('cov.scopeAll')], ...units.map((u: any) => [u.id, nm(u)])], unit ? t('cov.scopeUnit', { unit: nm(engine.meta.unitById[unit]) }) : t('cov.filter.scope')],
          ['sem', sem, setSem, [['', t('set.lang.any')], ...semesters.map((x) => [x, x])], sem ? `${t('cov.filter.sem')}：${sem}` : t('cov.filter.sem')],
          ['access', access, setAccess, [['', t('cov.access.all')], ['public', t('access.public')], ['dyu_internal', t('access.dyu_internal')]], access ? `${t('cov.filter.access')}：${access === 'public' ? t('access.public') : t('access.dyu_internal')}` : t('cov.filter.access')],
        ] as [string, string, (v: string) => void, string[][], string][]).map(([k, cur, setter, opts, label]) => (
          <Popover.Root key={k}><Popover.Trigger asChild><button type="button" className={`nv-filter${cur || k === 'unit' ? ' is-active' : ''}`}>{label}<Icon name="ChevronDown" size={14} /></button></Popover.Trigger>
            <Popover.Portal><Popover.Content className="nv-menu" align="start" sideOffset={6} style={{ zIndex: 50, minWidth: 220 }}>
              <Popover.RadioGroup value={cur} onValueChange={setter}>{opts.map(([v, l]) => <Popover.RadioItem key={v} value={v} className="nv-menu__item">{l}<Popover.ItemIndicator style={{ marginLeft: 'auto' }}><Icon name="Check" /></Popover.ItemIndicator></Popover.RadioItem>)}</Popover.RadioGroup>
            </Popover.Content></Popover.Portal></Popover.Root>))}
      </div>
      <div className="nv-banner" style={{ marginBottom: 16 }}><Icon name="FlaskConical" /><span>{t('cov.banner')}</span></div>
      <p className="nv-banner nv-banner--info md:hidden"><Icon name="Info" />{t('cov.desktopOnly')}</p>
      <div className="nv-split">
        <div className="nv-split__main nv-cov-tables" style={{ minWidth: 0 }}>
          {tables.map(([title, courses, rows]) => <section key={title} style={{ marginBottom: 24 }}>
            <h2 className="title-m">{t(title)}</h2>
            {courses.length === 0 ? <p className="body-s">{t('cov.noColumns')}</p> : <div className="nv-panel" style={{ overflowX: 'auto' }}><table className="nv-table" style={{ width: '100%' }}>
              <thead><tr><th style={{ position: 'sticky', left: 0, background: 'var(--bg-surface)' }} /> {courses.map((c) => <th key={c}><Link className="nv-link" to={`/course/${c}`}>{nm(C[c])}</Link></th>)}</tr></thead>
              <tbody>{rows.map((k) => <tr key={k}><th scope="row" style={{ position: 'sticky', left: 0, background: 'var(--bg-surface)', textAlign: 'left' }}><Link className="nv-link" to={`/concept/${k}`}>{lbl(k)}</Link></th>{courses.map((c) => cell(c, k))}</tr>)}</tbody></table></div>}
          </section>)}
          <div className="flex flex-wrap gap-4 body-s" style={{ color: 'var(--text-secondary)' }}>
            {['1', '2', '3'].map((n, i) => <span key={n} className="flex items-center gap-1.5"><span style={{ width: 14, height: 14, background: ['var(--jade-100)', 'var(--jade-200)', 'var(--jade-300)'][i] }} />{t(`cov.legend.${n}`)}</span>)}
            <span className="flex items-center gap-1.5"><span style={{ width: 14, height: 14, boxShadow: 'inset 0 0 0 1px var(--ink-200)' }} />{t('cov.legend.zero')}</span>
            <span className="flex items-center gap-1.5"><span style={{ width: 14, height: 14, outline: '1px dotted var(--ink-500)', outlineOffset: -2 }} />{t('cov.legend.found')}</span>
            <span>{t('cov.legend.none')}</span></div>
          <p className="body-s" style={{ marginTop: 8, color: 'var(--text-tertiary)' }}>{t('cov.permissionNote')}</p>
        </div>
        <aside className="nv-split__side" style={{ maxWidth: 360 }}>
          <section className="nv-panel" style={{ padding: 16 }}><h2 className="title-s" style={{ margin: '0 0 8px' }}>{t('cov.gaps.concepts')}</h2>
            <div className="flex flex-wrap gap-1.5">{gapsConcepts.map((k) => <Link key={k} className="nv-qchip nv-qchip--concept" style={{ paddingRight: 10 }} to={`/concept/${k}`}>{lbl(k)}</Link>)}</div></section>
          <section className="nv-panel" style={{ padding: 16 }}><h2 className="title-s" style={{ margin: '0 0 8px' }}>{t('cov.gaps.courses')}</h2>
            {gapsCourses.map((c: any) => <p key={c.id} className="body-s" style={{ margin: '0 0 4px' }}><Link className="nv-link" to={`/course/${c.id}`}>{nm(c)}</Link>{hiddenIn(c.id) > 0 && <span style={{ color: 'var(--text-tertiary)' }}> · {t('cov.hiddenInCourse', { n: hiddenIn(c.id) })}</span>}</p>)}
            {pending.filter((s) => inScope(s.meta.course_id)).map((s) => <p key={s.id} className="body-s" style={{ margin: '8px 0 0', color: 'var(--text-secondary)' }}>{t('cov.pending', { course: nm(C[s.meta.course_id]), n: 1 })}</p>)}</section>
        </aside>
      </div>
    </main>);
}
