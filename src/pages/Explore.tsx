// Explorer (UI_SPEC.md §6): all 7 colleges and 45 units from DYU's overview (content/atlas/units_overview.json), as
// Miller columns. Units with demo data open their course table; the others open with the empty state.
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Icon } from '../components/ui/Icon';
import { useT } from '../i18n/t';
import { useSettings } from '../store/settings';
import { useData } from '../data/store';

export default function ExplorePage() {
  const t = useT(); const ui = useSettings((s) => s.ui); const nav = useNavigate();
  const { college: colKey, unit: unitKey } = useParams();
  const d = useData(); const engine = d.engine;
  const [filter, setFilter] = useState('');
  if (d.status !== 'ready' || !engine || !d.unitsOverview) return <main id="main" className="nv-container" style={{ padding: 32 }}><div className="nv-skel" style={{ height: 300 }} /></main>;
  const ov = d.unitsOverview;
  const nm = (x: any) => (x ? (ui === 'zh' ? x.name_zh : x.name_en) : '');
  const unitRec = (name: string) => engine.atlas.units.find((u: any) => u.name_zh === name);
  const coursesOf = (uid: string) => engine.atlas.courses.filter((c: any) => c.unit_id === uid);
  const resOf = (cid: string) => d.resourceList.filter((r) => r.meta.course_id === cid);
  const withRes = (uid: string) => coursesOf(uid).filter((c: any) => resOf(c.id).length).length;
  const f = filter.trim().toLowerCase();
  const matchUnit = (name: string) => !f || name.toLowerCase().includes(f) || (unitRec(name) && coursesOf(unitRec(name).id).some((c: any) => `${c.name_zh} ${c.name_en}`.toLowerCase().includes(f)));
  const cols = ov.colleges.map((c) => ({ key: c.college_id || 'other', rec: c.college_id ? engine.meta.collegeById[c.college_id] : null, units: c.units.filter(matchUnit) })).filter((c) => c.units.length || !f);
  const sel = cols.find((c) => c.key === colKey) || (colKey ? undefined : cols.find((c) => c.units.some((u) => unitRec(u))));
  const unitName = unitKey ? (engine.meta.unitById[unitKey]?.name_zh || decodeURIComponent(unitKey)) : null;
  const rec = unitName ? unitRec(unitName) : null;
  const colName = (c: (typeof cols)[number]) => (c.rec ? nm(c.rec) : t('explore.other'));
  const unitPath = (c: string, u: string) => `/explore/${c}/${unitRec(u)?.id || encodeURIComponent(u)}`;

  const detail = unitName && (
    <section style={{ padding: 24 }} aria-labelledby="unit-h">
      <div className="flex flex-wrap items-center gap-2"><span className="nv-badge nv-badge--official"><Icon name="Landmark" size={14} />{t('badge.officialCourse')}</span></div>
      <h2 id="unit-h" className="display-l" style={{ margin: '6px 0 0' }}>{unitName}</h2>
      <p className="body" style={{ margin: '4px 0', color: 'var(--text-secondary)' }}>{rec ? rec.name_en : t('explore.zhOnly')}</p>
      <p className="body-s" style={{ margin: '0 0 14px', color: 'var(--text-tertiary)' }}>{t('explore.source', { date: ov.checked })}</p>
      {!rec || !coursesOf(rec.id).length ? (
        <div className="nv-empty" style={{ textAlign: 'left' }}><p className="nv-empty__title">{t('explore.empty')}</p><Link className="nv-btn nv-btn--secondary" to="/contribute/1"><Icon name="PenLine" />{t('nav.contribute')}</Link></div>
      ) : (() => {
        const cs = coursesOf(rec.id);
        const shared = d.resourceList.filter((r) => r.meta.unit_scope === rec.id);
        const nRes = cs.reduce((s: number, c: any) => s + resOf(c.id).length, 0) + shared.length;
        const nK = new Set(d.courseConcepts.filter((x) => cs.some((c: any) => c.id === x.course_id)).map((x) => x.concept_id)).size;
        return (<>
          <p className="body" style={{ margin: '0 0 12px' }}>{t('explore.unit.facts', { c: cs.length, d: withRes(rec.id), r: nRes, k: nK })}</p>
          <div className="flex flex-wrap gap-2" style={{ marginBottom: 16 }}>
            <Link className="nv-btn nv-btn--primary nv-btn--sm" to={`/search?unit=${rec.id}`}><Icon name="Search" />{t('explore.unit.search')}</Link>
            <Link className="nv-btn nv-btn--secondary nv-btn--sm" to="/insights">{t('explore.unit.coverage')}</Link></div>
          <div style={{ overflowX: 'auto' }}><table className="nv-table" style={{ width: '100%' }}>
            <thead><tr><th>{t('explore.table.course')}</th><th>{t('explore.table.year')}</th><th>{t('explore.table.resources')}</th><th>{t('explore.table.concepts')}</th></tr></thead>
            <tbody>{cs.map((c: any) => <tr key={c.id}><td><Link className="nv-link" to={`/course/${c.id}`}>{nm(c)}</Link></td><td>{c.year_level ?? t('explore.year.unlisted')}</td>
              <td className="nv-num">{resOf(c.id).length || '—'}</td><td className="nv-num">{d.courseConcepts.filter((x) => x.course_id === c.id).length || '—'}</td></tr>)}</tbody></table></div>
          <p className="body-s" style={{ margin: '8px 0 0', color: 'var(--text-tertiary)' }}>{t('explore.yearNote')}</p>
          {(() => { const src = d.unitSources[rec.id]; if (!src) return null; const line = src.kind === 'collego' ? t('course.source', { code: src.code, date: src.date }) : src.kind === 'curriculum' ? t('course.sourceCurriculum', { unit: ui === 'zh' ? src.unit_zh : src.unit_en, year: src.year, host: src.host }) : t('course.sourceSyllabus', { semester: src.semester, host: src.host }); return <p className="body-s" style={{ margin: '4px 0 0', color: 'var(--text-tertiary)' }}>{line}</p>; })()}
          {shared.map((r) => <p key={r.meta.id} className="body-s" style={{ margin: '10px 0 0' }}><Icon name="Languages" size={14} /> <Link className="nv-link" to={`/r/${r.meta.id}`} lang="zh-Hant">{r.meta.title_zh}</Link></p>)}
        </>);
      })()}
    </section>);

  return (
    <main id="main" className="nv-container" style={{ padding: '24px var(--space-8) 56px' }}>
      <div className="flex flex-wrap items-end justify-between gap-4" style={{ marginBottom: 16 }}>
        <div><h1 className="display-m" style={{ margin: 0 }}>{t('explore.title')}</h1><p className="body" style={{ margin: '6px 0 0', color: 'var(--text-secondary)' }}>{t('explore.sub')}</p></div>
        <label className="nv-input flex items-center gap-2" style={{ width: 280, padding: '6px 10px' }}><Icon name="Search" />
          <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder={t('explore.filter')} aria-label={t('explore.filter')} style={{ border: 0, outline: 0, background: 'transparent', flex: 1, minWidth: 0 }} /></label>
      </div>
      {cols.length === 0 ? <div className="nv-empty"><p className="nv-empty__title">{t('explore.noMatch')}</p></div> : (
        <div className="nv-panel nv-miller">
          <nav className={`nv-miller__col${colKey ? ' is-parent' : ''}`} aria-label={t('explore.col.colleges')}>
            <p className="title-s nv-miller__h">{t('explore.col.colleges')}</p>
            {cols.map((c) => <button key={c.key} type="button" className={`nv-miller__item${sel?.key === c.key ? ' is-selected' : ''}`} onClick={() => nav(`/explore/${c.key}`)}>
              <span>{colName(c)}</span><span className="body-s" style={{ color: 'var(--text-tertiary)' }}>{t('explore.count', { n: c.units.length })}</span></button>)}
          </nav>
          {sel && <nav className={`nv-miller__col${unitKey ? ' is-parent' : ''}${!colKey ? ' is-hidden-sm' : ''}`} aria-label={t('explore.col.units', { college: colName(sel) })}>
            <p className="title-s nv-miller__h">{t('explore.col.units', { college: colName(sel) })}</p>
            {sel.units.map((u) => { const r = unitRec(u); const n = r ? withRes(r.id) : 0; const active = unitName === u; return (
              <button key={u} type="button" className={`nv-miller__item${active ? ' is-selected' : ''}`} onClick={() => nav(unitPath(sel.key, u))}>
                <span>{u}</span><span className="body-s" style={{ color: n ? 'var(--jade-800)' : 'var(--text-tertiary)' }}>{n ? t('explore.unit.withResources', { n }) : t('explore.unit.none')}</span></button>); })}
          </nav>}
          <div className={`nv-miller__detail${!unitKey ? ' is-hidden-sm' : ''}`}>{detail || <p className="body" style={{ padding: 24, color: 'var(--text-secondary)' }}>{t('explore.sub')}</p>}</div>
        </div>)}
    </main>);
}
