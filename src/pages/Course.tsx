// Course page (UI_SPEC.md §7): resources across semesters, concepts and course relations, each with its provenance.
// Offerings and instructors are demo data; the course name and year come from the unit's official source.
import { Link, useParams, useSearchParams } from 'react-router-dom';
import * as Tabs from '@radix-ui/react-tabs';
import { Icon, TYPE_ICON } from '../components/ui/Icon';
import { useT } from '../i18n/t';
import { useSettings } from '../store/settings';
import { useData } from '../data/store';
import { ProvenanceBadge, LicenseBadge, AccessBadge } from '../components/common/Badges';

export default function CoursePage() {
  const t = useT(); const ui = useSettings((s) => s.ui); const persona = useSettings((s) => s.persona);
  const { id = '' } = useParams();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'overview';
  const d = useData(); const engine = d.engine;
  if (d.status !== 'ready' || !engine) return <main id="main" className="nv-container" style={{ padding: 32 }}><div className="nv-skel" style={{ height: 240 }} /></main>;
  const c = engine.meta.courseById[id];
  if (!c) return <main id="main" className="nv-container" style={{ padding: 32 }}><div className="nv-empty"><p className="nv-empty__title">{t('course.notFound')}</p></div></main>;
  const nm = (x: any) => (x ? (ui === 'zh' ? x.name_zh : x.name_en) : '');
  const unit = engine.meta.unitById[c.unit_id]; const college = unit?.college_id ? engine.meta.collegeById[unit.college_id] : null;
  const K = engine.meta.conceptById;
  const src = d.unitSources[c.unit_id];
  const sourceLine = !src ? '' : src.kind === 'collego' ? t('course.source', { code: src.code, date: src.date }) : src.kind === 'curriculum' ? t('course.sourceCurriculum', { unit: ui === 'zh' ? src.unit_zh : src.unit_en, year: src.year, host: src.host }) : t('course.sourceSyllabus', { semester: src.semester, host: src.host });
  // resources of this course the persona may see (restricted ones appear as their record only, like search stubs)
  const all = d.resourceList.filter((r) => r.meta.course_id === id);
  const visible = all.filter((r) => engine.allowedFor(r.meta, persona));
  const sems = [...new Set(visible.map((r) => r.meta.semester).filter(Boolean))].sort().reverse() as string[];
  const concepts = d.courseConcepts.filter((x) => x.course_id === id).map((x) => x.concept_id).filter((k) => K[k]);
  const countFor = (k: string) => visible.filter((r) => (r.meta.concept_ids || []).includes(k)).length;
  const official = d.courseRelations.filter((r) => r.from === id || r.to === id);
  // AI-inferred related courses: other courses that share concepts (course_concepts), labelled and dashed
  const shared = Object.entries(d.courseConcepts.filter((x) => x.course_id !== id && concepts.includes(x.concept_id)).reduce<Record<string, string[]>>((m, x) => { (m[x.course_id] ||= []).push(x.concept_id); return m; }, {}))
    .filter(([cid]) => !official.some((r) => r.from === cid || r.to === cid)).sort((a, b) => b[1].length - a[1].length).slice(0, 6);
  const setTab = (v: string) => { const x = new URLSearchParams(params); x.set('tab', v); setParams(x, { replace: true }); };
  const ResRow = ({ r }: { r: (typeof visible)[number] }) => (
    <div className="flex flex-col gap-1.5" style={{ padding: '12px 16px', borderTop: '1px solid var(--border-hairline)' }}>
      <div className="flex items-start gap-2"><Icon name={TYPE_ICON[r.meta.type] || 'FileText'} /><Link className="title-s" to={`/r/${r.meta.id}`} lang="zh-Hant">{r.meta.title_zh}</Link></div>
      <div className="nv-meta" style={{ paddingLeft: 24 }}>{r.meta.semester && <span className="nv-meta__item"><Icon name="Calendar" />{r.meta.semester}</span>}
        {(r.meta.author_display || r.meta.instructor_display) && <span className="nv-meta__item"><Icon name="User" />{String(r.meta.author_display || r.meta.instructor_display).split(' / ')[ui === 'zh' ? 0 : 1]}</span>}
        <ProvenanceBadge value={r.meta.provenance} /><LicenseBadge id={r.meta.license_id} /><AccessBadge value={r.meta.access} /></div>
    </div>);
  const conceptChips = <div className="flex flex-wrap gap-1.5">{concepts.map((k) => <Link key={k} className="nv-qchip nv-qchip--concept" style={{ paddingRight: 10 }} to={`/concept/${k}`}>{ui === 'zh' ? K[k].label_zh : K[k].label_en}</Link>)}</div>;
  const relations = (<>
    {official.length ? <>
      <p className="title-s" style={{ margin: '0 0 6px' }}>{t('course.rel.official')}</p>
      {official.map((r) => <p key={r.from + r.to} className="body-s flex flex-wrap items-center gap-1.5" style={{ margin: '0 0 4px' }}>
        <span style={{ width: 16, height: 2, background: 'var(--jade-600)', display: 'inline-block' }} />
        <Link className="nv-link" to={`/course/${r.from}`}>{nm(engine.meta.courseById[r.from])}</Link><Icon name="ArrowRight" size={14} /><Link className="nv-link" to={`/course/${r.to}`}>{nm(engine.meta.courseById[r.to])}</Link>
        <span style={{ color: 'var(--text-tertiary)' }}>· {t(`course.rel.basis.${r.basis}`)}</span></p>)}
      <p className="body-s" style={{ margin: '4px 0 12px', color: 'var(--text-tertiary)' }}>{t('course.rel.officialNote')}</p></> : <p className="body-s" style={{ color: 'var(--text-tertiary)' }}>{t('course.rel.noOfficial')}</p>}
    {shared.length > 0 && <>
      <p className="title-s" style={{ margin: '8px 0 6px' }}>{t('course.rel.ai')}</p>
      {shared.map(([cid, ks]) => { const oc = engine.meta.courseById[cid]; return <p key={cid} className="body-s" style={{ margin: '0 0 6px', paddingLeft: 8, borderLeft: '2px dashed var(--pencil-500)' }}>
        <Link className="nv-link" to={`/course/${cid}`}>{nm(oc)}</Link><br /><span style={{ color: 'var(--text-tertiary)' }}>{t('course.rel.sharedList', { unit: nm(engine.meta.unitById[oc?.unit_id]), n: ks.length, concepts: ks.map((k) => (ui === 'zh' ? K[k].label_zh : K[k].label_en)).join(ui === 'zh' ? '、' : ', ') })}</span></p>; })}
      <p className="body-s" style={{ margin: '4px 0 0', color: 'var(--text-tertiary)' }}>{t('course.rel.aiNote')}</p></>}
  </>);

  return (
    <main id="main" className="nv-container" style={{ padding: '24px var(--space-8) 56px' }}>
      <nav className="nv-crumbs">{college && <><Link to={`/explore/${college.id}`}>{nm(college)}</Link><Icon name="ChevronRight" /></>}{unit && <Link to={`/explore/${college?.id || 'other'}/${unit.id}`}>{nm(unit)}</Link>}</nav>
      <div className="flex flex-wrap items-end justify-between gap-4" style={{ margin: '6px 0 16px' }}>
        <div>
          <h1 className="display-l" style={{ margin: 0 }}>{c.name_zh} {ui === 'zh' && <span className="title-l" style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)' }}>{c.name_en}</span>}</h1>
          <div className="nv-meta" style={{ marginTop: 8 }}><span className="nv-meta__item"><Icon name="GraduationCap" />{nm(unit)}</span>
            <span className="nv-meta__item">{c.year_level ? `${t('explore.table.year')} ${c.year_level}` : t('course.yearUnknown')}</span>
            <span className="nv-badge nv-badge--official"><Icon name="Landmark" size={14} />{t('badge.officialCourse')}</span></div>
          {sourceLine && <p className="body-s" style={{ margin: '6px 0 0', color: 'var(--text-tertiary)' }}>{sourceLine}</p>}
        </div>
        <div className="flex flex-wrap gap-2"><Link className="nv-btn nv-btn--primary" to={`/search?q=${encodeURIComponent(c.name_zh)}`}><Icon name="Search" />{t('course.search')}</Link>
          <Link className="nv-btn nv-btn--secondary" to="/contribute/1"><Icon name="PenLine" />{t('course.share')}</Link></div>
      </div>
      <Tabs.Root value={tab} onValueChange={setTab}>
        <Tabs.List className="nv-tabs" style={{ marginBottom: 20, overflowX: 'auto' }}>
          <Tabs.Trigger value="overview" className="nv-tab">{t('course.tab.overview')}</Tabs.Trigger>
          <Tabs.Trigger value="resources" className="nv-tab">{t('course.tab.resources')} <span className="nv-tab__count">{visible.length}</span></Tabs.Trigger>
          <Tabs.Trigger value="concepts" className="nv-tab">{t('course.tab.concepts')} <span className="nv-tab__count">{concepts.length}</span></Tabs.Trigger>
          <Tabs.Trigger value="relations" className="nv-tab">{t('course.tab.relations')} <span className="nv-tab__count">{official.length + shared.length}</span></Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="overview">
          <div className="nv-split">
            <div className="nv-split__main" style={{ maxWidth: 760 }}>
              <h2 className="title-m" style={{ margin: 0 }}>{t('course.timeline')}</h2>
              <p className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('course.timeline.sub', { n: visible.length, s: sems.length })}</p>
              {visible.length === 0 ? <div className="nv-empty"><p className="nv-empty__title">{t('course.empty')}</p><Link className="nv-btn nv-btn--secondary" to="/contribute/1">{t('course.share')}</Link></div> :
                sems.map((s) => <section key={s} style={{ borderLeft: '2px solid var(--border-hairline)', paddingLeft: 16, marginBottom: 16 }}>
                  <p className="title-s" style={{ margin: '0 0 6px' }}>{s}</p>
                  <div className="nv-panel">{visible.filter((r) => r.meta.semester === s).map((r) => <ResRow key={r.meta.id} r={r} />)}</div></section>)}
              <div className="nv-banner" style={{ marginTop: 16 }}><Icon name="FlaskConical" /><span>{t('course.simNote')}</span></div>
            </div>
            <aside className="nv-split__side" style={{ maxWidth: 400 }}>
              <section className="nv-panel" style={{ padding: 20 }}><h2 className="title-s" style={{ margin: '0 0 8px' }}>{t('course.concepts')}</h2>{conceptChips}
                <p className="body-s" style={{ margin: '8px 0 0', color: 'var(--text-tertiary)' }}>{t('course.concepts.note')}</p></section>
              <section className="nv-panel" style={{ padding: 20 }}><h2 className="title-s" style={{ margin: '0 0 8px' }}>{t('course.tab.relations')}</h2>{relations}</section>
            </aside>
          </div>
        </Tabs.Content>
        <Tabs.Content value="resources"><div className="nv-panel" style={{ maxWidth: 760 }}>{visible.map((r) => <ResRow key={r.meta.id} r={r} />)}{visible.length === 0 && <p className="body" style={{ padding: 16 }}>{t('course.empty')}</p>}</div></Tabs.Content>
        <Tabs.Content value="concepts"><div className="nv-panel" style={{ maxWidth: 760 }}>{concepts.map((k) => <div key={k} className="flex justify-between" style={{ padding: '12px 16px', borderTop: '1px solid var(--border-hairline)' }}>
          <Link className="nv-link body" to={`/concept/${k}`}>{ui === 'zh' ? K[k].label_zh : K[k].label_en}</Link><span className="body-s">{t('course.conceptRow', { n: countFor(k) })}</span></div>)}</div>
          <p className="body-s" style={{ color: 'var(--text-tertiary)' }}>{t('course.concepts.note')}</p></Tabs.Content>
        <Tabs.Content value="relations"><section className="nv-panel" style={{ padding: 20, maxWidth: 760 }}>{official.length + shared.length === 0 ? <p className="body">{t('course.rel.none')}</p> : relations}</section></Tabs.Content>
      </Tabs.Root>
    </main>);
}
