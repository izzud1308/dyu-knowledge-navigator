// Resource viewer (UI_SPEC.md §5): the exact slide or page, the query's matches, citation, rights and provenance.
// Permissions come from the same rule as search (engine.allowedFor): a reader without access sees the record only.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import * as Tabs from '@radix-ui/react-tabs';
import { Icon, TYPE_ICON } from '../components/ui/Icon';
import { useT } from '../i18n/t';
import { useSettings } from '../store/settings';
import { useData } from '../data/store';
import { useCollections } from '../store/collections';
import { toast } from '../components/ui/Toast';
import { ProvenanceBadge, LicenseBadge, AccessBadge } from '../components/common/Badges';
import { Prose } from '../components/viewer/Prose';
import { matchWords, matchingUnits, hitsIn } from '../search/present.mjs';
import { contains } from '../search/core.mjs';
import type { Resource as Res } from '../search/core.mjs';

const shortTitle = (t: string) => t.split('｜').pop() || t;

export default function ResourcePage() {
  const t = useT(); const nav = useNavigate();
  const { id = '' } = useParams();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const p = Number(params.get('p') || 1);
  const ui = useSettings((s) => s.ui); const persona = useSettings((s) => s.persona);
  const d = useData();
  const save = useCollections((s) => s.save); const colls = useCollections((s) => s.collections);
  const [find, setFind] = useState('');
  const [zoom, setZoom] = useState(100);
  const stage = useRef<HTMLDivElement>(null);
  const engine = d.engine;
  const r: Res | undefined = d.resources[id];
  const K = engine?.meta.conceptById || {};
  const mw = useMemo(() => (engine && q.trim() ? matchWords(q, engine.understand(q), K) : null), [engine, q]); // eslint-disable-line react-hooks/exhaustive-deps
  const matches = useMemo(() => (r && mw ? matchingUnits(r, mw) : []), [r, mw]);
  const units = r?.units || [];
  const cur = units.find((u) => u.number === p);
  const go = (n: number) => { const x = new URLSearchParams(params); x.set('p', String(n)); setParams(x, { replace: true }); };
  const mIdx = matches.indexOf(p);
  const step = (dir: 1 | -1) => {
    if (!matches.length) return;
    const next = dir > 0 ? matches.find((n) => n > p) ?? matches[0] : [...matches].reverse().find((n) => n < p) ?? matches[matches.length - 1];
    go(next);
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey || !units.length) return;
      const i = units.findIndex((u) => u.number === p);
      if ((e.key === 'ArrowRight' || e.key === 'PageDown') && i < units.length - 1) go(units[i + 1].number);
      else if ((e.key === 'ArrowLeft' || e.key === 'PageUp') && i > 0) go(units[i - 1].number);
      else if (e.key === 'n') step(1);
      else if (e.key === 'N') step(-1);
      else return;
      e.preventDefault();
    };
    addEventListener('keydown', onKey); return () => removeEventListener('keydown', onKey);
  });

  if (d.status !== 'ready' || !engine) return <main id="main" className="nv-container" style={{ padding: 32 }}><div className="nv-skel" style={{ aspectRatio: '16 / 9', maxWidth: 720 }} /></main>;
  if (!r) return <main id="main" className="nv-container" style={{ padding: 32 }}><div className="nv-empty"><p className="nv-empty__title">{t('viewer.notFound')}</p><Link className="nv-btn nv-btn--secondary" to="/search">{t('state.weak.browse')}</Link></div></main>;

  const m = r.meta;
  const allowed = engine.allowedFor(m, persona);
  const record = m.representation === 'link_only' || m.representation === 'metadata_only';
  const course = engine.meta.courseById[m.course_id];
  const unit = course ? engine.meta.unitById[course.unit_id] : m.unit_scope ? engine.meta.unitById[m.unit_scope] : null;
  const college = unit?.college_id ? engine.meta.collegeById[unit.college_id] : null;
  const nm = (x: any) => (x ? (ui === 'zh' ? x.name_zh : x.name_en) : '');
  const person = (m.author_display || m.instructor_display || '').split(' / ')[ui === 'zh' ? 0 : 1] || (m.author_display || m.instructor_display || '');
  const isSlide = units[0]?.unit === 'slide';
  const total = units.length;
  const hl = [...(cur && mw ? hitsIn(`${cur.title} ${cur.text} ${cur.captions.join(' ')}`, mw) : []), ...(find.trim() ? [find.trim()] : [])];
  const findHits = find.trim() ? units.filter((u) => contains(`${u.title}\n${u.text}`, find.trim())).map((u) => u.number) : [];
  const refText = (n: number) => t(isSlide ? 'viewer.cite.ref.slide' : 'viewer.cite.ref.page', { n });
  const citation = t('viewer.cite.format', { person: person || t('prov.' + m.provenance), title: shortTitle(m.title_zh || m.title_en || ''), titleEn: shortTitle(m.title_en || m.title_zh || ''), ref: refText(p), course: nm(course) || '—', semester: m.semester || '—', license: m.license_id.startsWith('CC') ? m.license_id.replace(/-/g, ' ').replace('CC0 1.0', 'CC0') : m.license_id });
  const copy = async (text: string) => { try { await navigator.clipboard.writeText(text); toast(t('viewer.cite.copied')); } catch { /* refused */ } };
  const onSave = () => { const cid = save({ rid: m.id, unit: cur?.unit || 'page', number: p }); const c = colls.find((x) => x.id === cid); toast(t('toast.saved', { collection: c?.nameKey ? t(c.nameKey) : c?.name || t('me.collections') })); };
  const related = engine.atlas && d.resourceList.filter((x) => x.meta.id !== m.id && engine.allowedFor(x.meta, persona) && (x.meta.concept_ids || []).some((k: string) => (m.concept_ids || []).includes(k)))
    .map((x) => ({ x, shared: (x.meta.concept_ids || []).filter((k: string) => (m.concept_ids || []).includes(k)) })).sort((a, b) => b.shared.length - a.shared.length).slice(0, 6);
  const sourceIdx = unit?.id === 'U-MDC' ? 1 : 0;
  const bannerSource = t('viewer.banner.source').split(/／| \/ /)[sourceIdx];
  const figs = (r as Res & { figures?: Record<string, { src: string; alt: string }[]> }).figures?.[String(p)] || [];
  const caption = cur?.captions.find((c) => figs.length && c) ;

  return (
    <main id="main" className="flex-1 nv-viewer">
      {q && <div style={{ background: 'var(--jade-50)', borderBottom: '1px solid var(--jade-200)' }}>
        <div className="nv-container flex flex-wrap items-center gap-x-6 gap-y-2" style={{ padding: '10px var(--space-8)' }}>
          <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" onClick={() => (history.length > 1 ? nav(-1) : nav(`/search?q=${encodeURIComponent(q)}`))}><Icon name="ArrowLeft" />{t('viewer.back')}</button>
          <span className="body-s" style={{ flex: '1 1 240px', minWidth: 0 }}>{matches.length ? t('viewer.context', { q, n: matches.length }) : t('viewer.matches.none', { q })}</span>
          {matches.length > 0 && <span className="flex items-center gap-2"><b className="body-s">{t('viewer.matchPos', { i: mIdx >= 0 ? mIdx + 1 : '–', n: matches.length })}</b>
            <button type="button" className="nv-btn nv-btn--secondary nv-btn--icon nv-btn--sm" aria-label={t('viewer.prevMatch')} onClick={() => step(-1)}><Icon name="ChevronUp" /></button>
            <button type="button" className="nv-btn nv-btn--secondary nv-btn--icon nv-btn--sm" aria-label={t('viewer.nextMatch')} onClick={() => step(1)}><Icon name="ChevronDown" /></button></span>}
        </div></div>}
      <div className="nv-container" style={{ padding: '20px var(--space-8) 48px' }}>
        {m.synthetic_banner && <div className="nv-banner" style={{ marginBottom: 20 }}><Icon name="FlaskConical" />
          <span><strong>{t('viewer.banner.synthetic')}</strong>{course && t('viewer.banner.syntheticDetail', { course: nm(course), source: bannerSource })} <Link to="/about">{t('footer.about')}</Link></span></div>}
        <nav className="nv-crumbs" aria-label="breadcrumbs">
          {college && <><Link to={`/explore/${college.id}`}>{nm(college)}</Link><Icon name="ChevronRight" /></>}
          {unit && <><Link to={college ? `/explore/${college.id}/${unit.id}` : '/explore'}>{nm(unit)}</Link>{course && <Icon name="ChevronRight" />}</>}
          {course && <Link to={`/course/${course.id}`}>{nm(course)}</Link>}
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-4" style={{ margin: '6px 0 18px' }}>
          <div style={{ minWidth: 0 }}>
            <h1 className="display-l" style={{ margin: 0 }} lang={m.lang === 'en' ? 'en' : 'zh-Hant'}>{shortTitle(m.title_zh || m.title_en || m.id)}</h1>
            <div className="nv-meta" style={{ marginTop: 8 }}>
              {!record && <span className="nv-meta__item"><Icon name={TYPE_ICON[m.type] || 'FileText'} />{t(isSlide ? 'viewer.count.slide' : 'viewer.count.page', { n: total })}</span>}
              {m.semester && <span className="nv-meta__item"><Icon name="Calendar" />{m.semester}</span>}
              <span className="nv-meta__item"><Icon name="Languages" />{t(m.lang === 'en' ? 'lang.content.en' : m.lang === 'mixed' ? 'lang.content.mixed' : 'lang.content.zh')}</span>
              <ProvenanceBadge value={m.provenance} /><LicenseBadge id={m.license_id} /><AccessBadge value={m.access} />
            </div>
          </div>
          {allowed && !record && <div className="flex gap-2">
            <button type="button" className="nv-btn nv-btn--secondary" onClick={onSave}><Icon name="Bookmark" />{t('viewer.save')}</button>
            <button type="button" className="nv-btn nv-btn--secondary" onClick={() => copy(citation)}><Icon name="Quote" />{t('viewer.cite')}</button>
          </div>}
        </div>

        <div className="nv-viewer__grid">
          {!allowed ? (
            <div className="nv-viewer__stage"><div className="nv-banner nv-banner--restricted" role="note"><Icon name="Lock" />
              <span>{m.access === 'course_restricted' ? t('viewer.restricted', { course: nm(engine.meta.courseById[m.access_course_id || m.course_id]) }) : t('viewer.internalOnly')}</span></div>
              {m.access === 'course_restricted' && <button type="button" className="nv-btn nv-btn--secondary" disabled style={{ marginTop: 12 }}>{t('stub.request')}</button>}</div>
          ) : record ? (
            <div className="nv-viewer__stage"><section className="nv-panel" style={{ padding: 24 }}>
              <p className="title-m" style={{ margin: 0 }}>{t('viewer.linkOnly.title')}</p>
              <p className="body" style={{ margin: '8px 0' }}>{t('viewer.linkOnly.body')}</p>
              <p className="body" lang="en" style={{ margin: '8px 0', color: 'var(--text-secondary)' }}>{m.description}</p>
              {m.record_note && <p className="body-s" lang="en" style={{ margin: 0, color: 'var(--text-tertiary)' }}>{m.record_note}</p>}
              {m.url && <a className="nv-btn nv-btn--secondary" style={{ marginTop: 12 }} href={m.url} target="_blank" rel="noreferrer">{t('viewer.linkOnly.open', { publisher: m.publisher || '' })}</a>}
            </section></div>
          ) : (<>
            <nav className="nv-viewer__rail" aria-label={t(isSlide ? 'type.slides' : 'viewer.field.type')}>
              <p className="title-s" style={{ margin: '0 0 8px' }}>{t(isSlide ? 'type.slides' : 'viewer.tab.info')}</p>
              <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>{units.map((u) => (
                <li key={u.number}><button type="button" onClick={() => go(u.number)} aria-current={u.number === p ? 'true' : undefined}
                  className="flex w-full items-start gap-2 text-left body-s" style={{ padding: '7px 10px', borderRadius: 'var(--radius-md)', background: u.number === p ? 'var(--bg-selected)' : 'transparent', fontWeight: u.number === p ? 600 : 400 }}>
                  <span style={{ width: 18, textAlign: 'right', color: 'var(--text-tertiary)' }}>{u.number}</span><span style={{ flex: 1 }}>{u.title || refText(u.number)}</span>
                  {matches.includes(u.number) && <span aria-label={t('a11y.highlight')} style={{ width: 8, height: 8, marginTop: 6, borderRadius: 4, background: 'var(--highlight-300)', boxShadow: '0 0 0 2px var(--amber-100)' }} />}
                </button></li>))}</ol>
            </nav>
            <div className="nv-viewer__stage" ref={stage}>
              {!cur ? <div className="nv-empty"><p className="nv-empty__title">{t('viewer.missingPage', { n: p, total })}</p><button type="button" className="nv-btn nv-btn--secondary" onClick={() => go(units[0].number)}>{t('viewer.toPage1')}</button></div> : (
                <>
                  <article className={isSlide ? 'nv-slide' : 'nv-panel'} style={{ zoom: zoom / 100, padding: isSlide ? undefined : '28px 32px', background: 'var(--bg-surface)', ...(isSlide && figs.length ? { display: 'flex', flexDirection: 'column' } : {}) }} lang={m.lang === 'en' ? 'en' : 'zh-Hant'} aria-label={t('a11y.slideCanvas', { n: p, title: cur.title })}>
                    {cur.title && <h2 className={isSlide ? 'nv-slide__title' : 'title-l'} style={{ marginTop: 0 }}>{cur.title}</h2>}
                    <div className={isSlide ? 'nv-slide__body' : 'body-l'} style={figs.length ? { fontSize: 14, lineHeight: '22px' } : undefined}><Prose text={cur.text} highlight={hl} /></div>
                    {figs.length > 0 && <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', justifyContent: 'center', marginTop: 8 }}>{figs.map((f) => <img key={f.src} src={`${import.meta.env.BASE_URL}${f.src}`} alt={f.alt} style={{ display: 'block', maxWidth: '100%', maxHeight: '100%', height: isSlide ? '100%' : 'auto', objectFit: 'contain' }} />)}</div>}
                    {isSlide && <div className="nv-slide__foot"><span>{nm(course)}</span><span>{t('viewer.slideOf', { n: p, total })}</span></div>}
                  </article>
                  {figs.length > 0 && caption && <p className="body-s" style={{ margin: '8px 0 0', color: 'var(--text-secondary)' }}>{t('viewer.figureCaption', { caption: caption.split('｜')[ui === 'zh' ? 0 : 1] || caption })}</p>}
                  <div className="flex flex-wrap items-center gap-3" style={{ margin: '14px 0' }}>
                    <button type="button" className="nv-btn nv-btn--secondary nv-btn--icon nv-btn--sm" aria-label={t('nav.back')} disabled={units[0].number === p} onClick={() => go(units[units.findIndex((u) => u.number === p) - 1].number)}><Icon name="ChevronLeft" /></button>
                    <span className="body-s">{t('viewer.slideOf', { n: p, total })}</span>
                    <button type="button" className="nv-btn nv-btn--secondary nv-btn--icon nv-btn--sm" aria-label={t('nav.next')} disabled={units[units.length - 1].number === p} onClick={() => go(units[units.findIndex((u) => u.number === p) + 1].number)}><Icon name="ChevronRight" /></button>
                    <span className="flex items-center gap-1 body-s" aria-label={t('viewer.zoom')}><button type="button" className="nv-btn nv-btn--ghost nv-btn--icon nv-btn--sm" aria-label="−" onClick={() => setZoom((z) => Math.max(50, z - 25))}>−</button>{zoom}%<button type="button" className="nv-btn nv-btn--ghost nv-btn--icon nv-btn--sm" aria-label="+" onClick={() => setZoom((z) => Math.min(200, z + 25))}>+</button></span>
                    <label className="nv-input flex items-center gap-2" style={{ flex: '1 1 200px', maxWidth: 280, padding: '4px 10px' }}><Icon name="Search" />
                      <input value={find} onChange={(e) => setFind(e.target.value)} placeholder={t('viewer.findInDoc')} aria-label={t('viewer.findInDoc')} style={{ border: 0, outline: 0, background: 'transparent', flex: 1, minWidth: 0 }} />
                      {find.trim() && <span className="body-s">{t('viewer.find.count', { n: findHits.length })}</span>}</label>
                    {find.trim() && findHits.length > 0 && <span className="flex flex-wrap gap-1">{findHits.slice(0, 8).map((n) => <button key={n} type="button" className="nv-ref" onClick={() => go(n)}><span className="nv-ref__num">{n}</span></button>)}</span>}
                    <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" onClick={() => stage.current?.requestFullscreen?.().catch(() => {})}>{t('viewer.fullscreen')}</button>
                  </div>
                  <section className="nv-panel" style={{ padding: '16px 20px' }}>
                    <div className="flex items-center justify-between"><h2 className="title-s" style={{ margin: 0 }}>{t(isSlide ? 'viewer.cite.title' : 'viewer.cite.titlePage')}</h2>
                      <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" onClick={() => copy(citation)}><Icon name="Copy" />{t('viewer.cite.copy')}</button></div>
                    <p className="body" style={{ margin: '8px 0 0' }}>{citation}</p>
                  </section>
                </>)}
            </div>
          </>)}

          <aside className="nv-viewer__info nv-panel">
            <Tabs.Root defaultValue="info">
              <Tabs.List className="nv-tabs" style={{ padding: '0 12px' }}>
                <Tabs.Trigger value="info" className="nv-tab">{t('viewer.tab.info')}</Tabs.Trigger>
                <Tabs.Trigger value="rights" className="nv-tab">{t('viewer.tab.rights')}</Tabs.Trigger>
                <Tabs.Trigger value="related" className="nv-tab">{t('viewer.tab.related')} <span className="nv-tab__count">{related.length}</span></Tabs.Trigger>
              </Tabs.List>
              <Tabs.Content value="info" style={{ padding: '14px 18px' }}>
                {q && cur && allowed && !record && (() => { const w = hitsIn(`${cur.title} ${cur.text} ${cur.captions.join(' ')}`, mw!); return w.length ? <div style={{ marginBottom: 14 }}><p className="title-s" style={{ margin: '0 0 6px' }}>{t('viewer.why')}</p><div className="nv-why">{w.slice(0, 4).map((x) => <span key={x} className="nv-signal"><b>{x}</b></span>)}</div></div> : null; })()}
                <dl className="nv-viewer__dl">
                  {course && <><dt>{t('viewer.field.course')}</dt><dd><Link className="nv-link" to={`/course/${course.id}`}>{nm(course)}</Link></dd></>}
                  {unit && <><dt>{t('viewer.field.unit')}</dt><dd>{nm(unit)}</dd></>}
                  {m.semester && <><dt>{t('viewer.field.semester')}</dt><dd>{m.semester}</dd></>}
                  {person && <><dt>{t('viewer.field.person')}</dt><dd>{person}</dd></>}
                  <dt>{t('viewer.field.type')}</dt><dd>{t(`type.${m.type}`) !== `type.${m.type}` ? t(`type.${m.type}`) : m.type}</dd>
                  <dt>{t('viewer.field.lang')}</dt><dd>{t(m.lang === 'en' ? 'lang.content.en' : m.lang === 'mixed' ? 'lang.content.mixed' : 'lang.content.zh')}</dd>
                  <dt>{t('viewer.field.license')}</dt><dd><LicenseBadge id={m.license_id} />{m.license_id === 'DYU-INTERNAL' && <AccessBadge value="dyu_internal" />}</dd>
                </dl>
                {(m.concept_ids || []).length > 0 && <div style={{ marginTop: 14 }}><p className="title-s" style={{ margin: '0 0 8px' }}>{t('viewer.concepts')}</p>
                  <div className="flex flex-wrap gap-1.5">{(m.concept_ids as string[]).filter((k) => K[k]).map((k) => <Link key={k} className="nv-qchip nv-qchip--concept" style={{ paddingRight: 10 }} to={`/concept/${k}`}><Icon name="Check" size={14} />{ui === 'zh' ? K[k].label_zh : K[k].label_en}</Link>)}</div>
                  <p className="body-s" style={{ margin: '8px 0 0', color: 'var(--text-tertiary)' }}>{t(`viewer.field.status.${m.provenance === 'original_demo' && m.contributor_id ? 'confirmed' : 'curated'}`)}</p></div>}
              </Tabs.Content>
              <Tabs.Content value="rights" style={{ padding: '14px 18px' }}>
                <dl className="nv-viewer__dl">
                  <dt>{t('viewer.field.source')}</dt><dd><ProvenanceBadge value={m.provenance} /></dd>
                  <dt>{t('viewer.field.license')}</dt><dd><LicenseBadge id={m.license_id} /></dd>
                  <dt>{t('viewer.field.access')}</dt><dd>{m.access === 'public' ? '—' : <AccessBadge value={m.access} />}</dd>
                  <dt>{t('viewer.field.ingest')}</dt><dd>{t(m.ingest_allowed ? 'viewer.yes' : 'viewer.no')}</dd>
                  <dt>{t('viewer.field.aiUse')}</dt><dd>{t(m.external_ai_ok ? 'viewer.yes' : 'viewer.no')}</dd>
                </dl>
                {m.authoring_note && <p className="body-s" lang="en" style={{ margin: '12px 0 0', color: 'var(--text-secondary)' }}>{m.authoring_note}</p>}
              </Tabs.Content>
              <Tabs.Content value="related" style={{ padding: '8px 10px' }}>
                {related.length === 0 ? <p className="body-s" style={{ padding: 8 }}>{t('viewer.related.none')}</p> : related.map(({ x, shared }) => (
                  <Link key={x.meta.id} to={`/r/${x.meta.id}`} className="flex flex-col" style={{ padding: '10px 8px', borderBottom: '1px solid var(--border-hairline)' }}>
                    <b className="body-s" lang="zh-Hant">{x.meta.title_zh}</b>
                    <span className="body-s" style={{ color: 'var(--text-tertiary)' }}>{t('viewer.related.shared', { concepts: shared.map((k: string) => (ui === 'zh' ? K[k]?.label_zh : K[k]?.label_en)).join(ui === 'zh' ? '、' : ', ') })}</span></Link>))}
              </Tabs.Content>
            </Tabs.Root>
          </aside>
        </div>
      </div>
    </main>);
}
