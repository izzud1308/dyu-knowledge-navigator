// Search page (UI_SPEC.md §4; CLAUDE_CODE_HANDOFF.md §6). Keyword + concept results render at once; when the semantic
// model is ready the query is embedded in the worker and the list is re-ranked once, never twice.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import * as Menu from '@radix-ui/react-dropdown-menu';
import { Icon } from '../components/ui/Icon';
import { useT } from '../i18n/t';
import { useSettings } from '../store/settings';
import { useData, ensureVectors } from '../data/store';
import { useModel, embedQuery, modelPct, consentAndStart } from '../search/model';
import { runSearch, type Row, type SearchView, type CoreFilters } from '../search/engine';
import { RERANK_MS } from '../search/config';
import { SearchMode } from '../components/search/SearchMode';
import { ResultItem } from '../components/search/ResultItem';
import { EvidencePanel } from '../components/search/EvidencePanel';
import { tpl } from '../components/common/tpl';
import { ConsentCard, useConsentDismissed } from '../components/search/ConsentCard';
import { useCollections } from '../store/collections';
import { TYPE_ICON } from '../components/ui/Icon';
import { ProvenanceBadge, LicenseBadge, AccessBadge } from '../components/common/Badges';

const POST = ['unit', 'course', 'type', 'prov', 'access'] as const;
type PostKey = (typeof POST)[number];
const FACET_LABEL: Record<string, string> = { unit: 'filter.unit', course: 'filter.course', sem: 'filter.semester', type: 'filter.type', lang: 'filter.language', prov: 'filter.provenance', access: 'filter.access' };
const rowValue = (r: Row, k: PostKey) => (k === 'unit' ? r.unitId : k === 'course' ? r.courseId : k === 'type' ? r.type : k === 'prov' ? r.provenance : r.access);
const GRACE_MS = 150; // if the query vector arrives this fast, show the hybrid list directly instead of re-ranking

export default function SearchPage() {
  const t = useT();
  const nav = useNavigate();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const ui = useSettings((s) => s.ui); const persona = useSettings((s) => s.persona); const reduce = useSettings((s) => s.reduceMotion);
  const data = useData();
  const modelStatus = useModel((s) => s.status);
  const [draft, setDraft] = useState(q);
  const [view, setView] = useState<SearchView | null>(null);
  const [announce, setAnnounce] = useState('');
  const [selected, setSelected] = useState(-1);
  const [showAll, setShowAll] = useState(false);
  const group = params.get('view') === 'passage' ? 'passage' : 'resource';
  const lastKey = useRef(0);
  const rowRefs = useRef(new Map<string, HTMLElement>());
  const flipFrom = useRef<Map<string, number> | null>(null);

  // core filters (language, semester) as the harness applies them; '' = cleared, absent = detected from the query
  const coreFilters: CoreFilters = useMemo(() => {
    const f: CoreFilters = {};
    if (params.has('lang')) f.lang = params.get('lang') || '';
    if (params.has('sem')) f.semester = params.get('sem') || '';
    const x = (params.get('x') || '').split(',').filter(Boolean); if (x.length) f.exclude = x;
    return f;
  }, [params]);
  const key = `${q}\u0000${persona}\u0000${coreFilters.lang ?? '~'}\u0000${coreFilters.semester ?? '~'}\u0000${(coreFilters.exclude || []).join(',')}`;
  const addHistory = useCollections((s) => s.addHistory);
  useEffect(() => { setDraft(q); setShowAll(false); setSelected(-1); if (q.trim()) addHistory(q.trim()); }, [q]); // eslint-disable-line react-hooks/exhaustive-deps

  // run: lexical at once; hybrid once when the model is (or becomes) ready
  const viewKey = useRef('');
  useEffect(() => {
    if (data.status !== 'ready' || !q.trim()) { setView(null); return; }
    let live = true; viewKey.current = key;
    const lexical = () => runSearch(data, q, persona, null, coreFilters);
    if (useModel.getState().status === 'ready' && data.pv) {
      const timer = setTimeout(() => { if (live) setView(lexical()); }, GRACE_MS);
      Promise.all([embedQuery(q), ensureVectors()]).then(([qv]) => {
        if (!live || !qv) return;
        clearTimeout(timer);
        applyHybrid(runSearch(useData.getState(), q, persona, qv, coreFilters));
      });
      return () => { live = false; clearTimeout(timer); };
    }
    setView(lexical());
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, data.status, data.pv]);

  // the model finished loading while a keyword list is on screen: re-rank that list once
  useEffect(() => {
    if (modelStatus !== 'ready' || !view || view.mode !== 'lexical' || !data.pv || viewKey.current !== key) return;
    let live = true;
    Promise.all([embedQuery(q), ensureVectors()]).then(([qv]) => { if (live && qv && viewKey.current === key) applyHybrid(runSearch(useData.getState(), q, persona, qv, coreFilters)); });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modelStatus, view?.mode]);

  function applyHybrid(next: SearchView) {
    const wait = 1000 - (Date.now() - lastKey.current); // never re-rank while the user moves through results
    const go = () => {
      if (viewKey.current !== key) return;
      const pos = new Map<string, number>();
      rowRefs.current.forEach((el, k) => pos.set(k, el.getBoundingClientRect().top));
      flipFrom.current = pos.size ? pos : null;
      setView((cur) => { if (cur && cur.mode === 'lexical') setAnnounce(t('mode.reranked')); return next; });
    };
    if (wait > 0) setTimeout(go, wait); else go();
  }
  // FLIP: animate each row from its old position (240 ms), unless motion is reduced
  useLayoutEffect(() => {
    const from = flipFrom.current; flipFrom.current = null;
    if (!from || reduce || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    rowRefs.current.forEach((el, k) => {
      const a = from.get(k); if (a == null) return;
      const dy = a - el.getBoundingClientRect().top;
      if (Math.abs(dy) > 1) el.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: RERANK_MS, easing: 'cubic-bezier(.2,.7,.2,1)' });
    });
  }, [view]);

  const post: Record<PostKey, string[]> = useMemo(() => Object.fromEntries(POST.map((k) => [k, (params.get(k) || '').split(',').filter(Boolean)])) as Record<PostKey, string[]>, [params]);
  const pref = useSettings((s) => s.resultLang);
  // 結果語言偏好: rows in the preferred language first, in their ranked order; the others follow, nothing is hidden
  const prefer = (list: Row[]) => (!pref ? list : [...list.filter((r) => r.lang === pref), ...list.filter((r) => r.lang !== pref)]);
  const baseRows = view ? prefer(group === 'passage' ? view.passages : view.rows) : [];
  const rows = baseRows.filter((r) => POST.every((k) => !post[k].length || post[k].includes(String(rowValue(r, k)))));
  const visible = showAll ? rows : rows.slice(0, 6);
  const anyFilter = POST.some((k) => post[k].length) || params.has('lang') || params.has('sem');
  // 「N 份資源，M 段符合」 counts what the filters leave (resources and their matching units)
  const filteredRes = view ? view.rows.filter((r) => POST.every((k) => !post[k].length || post[k].includes(String(rowValue(r, k))))) : [];
  const filteredCounts = { resources: filteredRes.length, passages: filteredRes.reduce((s, r) => s + (r.matching.length || 1), 0) };

  const setParam = (k: string, v: string | null) => { const p = new URLSearchParams(params); if (v == null) p.delete(k); else p.set(k, v); setParams(p); };
  const submit = (e?: React.FormEvent) => { e?.preventDefault(); const p = new URLSearchParams(); /* a new query starts with every concept chip */ if (draft.trim()) p.set('q', draft.trim()); if (params.get('ui')) p.set('ui', params.get('ui')!); setParams(p); };

  // keys: j/k or arrows move, Enter opens, Esc clears (inactive while typing)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'j' || e.key === 'ArrowDown') { lastKey.current = Date.now(); setSelected((s) => Math.min(visible.length - 1, s + 1)); e.preventDefault(); }
      else if (e.key === 'k' || e.key === 'ArrowUp') { lastKey.current = Date.now(); setSelected((s) => Math.max(0, s - 1)); e.preventDefault(); }
      else if (e.key === 'Enter' && selected >= 0 && visible[selected]) nav(`/r/${visible[selected].rid}?p=${visible[selected].number}&q=${encodeURIComponent(q)}`);
      else if (e.key === 'Escape') setSelected(-1);
      else if (e.key === '/') { document.getElementById('q')?.focus(); e.preventDefault(); }
    };
    addEventListener('keydown', onKey); return () => removeEventListener('keydown', onKey);
  }, [visible, selected, q, nav]);
  useEffect(() => { if (selected >= 0) rowRefs.current.get(visible[selected]?.key)?.scrollIntoView({ block: 'nearest' }); }, [selected]); // eslint-disable-line react-hooks/exhaustive-deps

  const name = (zh: string, en: string) => (ui === 'zh' ? zh : en);
  const browse = !q.trim();

  return (
    <main id="main" className="flex-1">
      <div aria-live="polite" className="nv-sr">{announce}</div>
      <div style={{ background: 'var(--bg-page)', borderBottom: '1px solid var(--border-hairline)' }}>
        <div className="nv-container flex flex-col gap-3" style={{ padding: '20px var(--space-8) 16px' }}>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <form className="nv-searchfield" role="search" onSubmit={submit} style={{ flex: '1 1 320px', minWidth: 0, maxWidth: 760 }}>
              <Icon name="Search" size={20} />
              <input id="q" className="nv-searchfield__input" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={t('search.placeholder')} aria-label={t('search.submit')} autoComplete="off" enterKeyHint="search" />
              {draft && <button type="button" className="nv-btn nv-btn--ghost nv-btn--icon" aria-label={t('search.clear')} onClick={() => { setDraft(''); document.getElementById('q')?.focus(); }}><Icon name="X" /></button>}
              <button type="submit" className="nv-searchfield__go" aria-label={t('search.submit')}><Icon name="ArrowRight" size={20} /></button>
            </form>
            <SearchMode listMode={view?.mode ?? null} />
          </div>
          {view && !browse && (coreFilters.exclude || []).length > 0 && data.engine && <p className="body-s flex flex-wrap items-center gap-2" style={{ margin: 0, color: 'var(--text-secondary)' }}>
            {t('understand.removed', { names: (coreFilters.exclude || []).map((k) => name(data.engine!.meta.conceptById[k]?.label_zh || k, data.engine!.meta.conceptById[k]?.label_en || k)).join(ui === 'zh' ? '、' : ', ') })}
            <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" onClick={() => setParam('x', null)}>{t('understand.restore')}</button></p>}
          {view && !browse && (view.concepts.length > 0 || view.also.length > 0) && (
            <div className="nv-understood">
              <span className="nv-understood__label">{t('understand.label')}</span>
              {view.concepts.map((c) => <span key={c.id} className="nv-qchip nv-qchip--concept"><Link to={`/concept/${c.id}`}><span className="nv-qchip__kind">{t('understand.concept')}</span>{name(c.zh, c.en)} {ui === 'zh' && <span className="nv-qchip__en">{c.en}</span>}</Link><button type="button" className="nv-qchip__x" aria-label={t('understand.remove', { chip: name(c.zh, c.en) })} onClick={() => setParam('x', [...(coreFilters.exclude || []), c.id].join(','))}><Icon name="X" size={14} /></button></span>)}
              {view.also.length > 0 && <span className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('understand.also', { aliases: view.also.join(ui === 'zh' ? '、' : ', ') })}</span>}
            </div>)}
          {view && <FilterBar view={view} params={params} setParam={setParam} post={post} rows={group === 'passage' ? view.passages : view.rows} clearAll={() => setParams(new URLSearchParams({ q, lang: '', sem: '' }))} />}
          {view && !browse && (view.detected.lang && !params.has('lang')) && <p className="body-s" style={{ margin: 0, color: 'var(--text-secondary)' }}>{t('understand.langSet')}</p>}
        </div>
      </div>

      <div className="nv-container" style={{ paddingTop: 24, paddingBottom: 48 }}>
        {data.status === 'error' && <div className="nv-banner nv-banner--error" role="alert">{t('state.dataError')}</div>}
        {data.status === 'loading' && <SkeletonList />}
        {view && (modelStatus === 'loading') && view.mode === 'lexical' && <div className="nv-banner nv-banner--info" style={{ marginBottom: 16 }}><Icon name="Info" />{t('state.loading.banner', { pct: modelPct(useModel.getState()) })}</div>}
        <div style={{ marginBottom: 16 }}><ConsentCard /></div>
        {view && !view.gateOk ? <WeakState view={view} /> : view && (
          <div className="nv-split nv-split--search">
            <div className="nv-split__main" style={{ maxWidth: 760 }}>
              <div className="flex flex-wrap items-center justify-between gap-3" style={{ marginBottom: 14 }}>
                <p className="body" aria-live="polite" style={{ margin: 0 }}>{tpl(t('results.count'), { r: <b>{filteredCounts.resources}</b>, p: <b>{filteredCounts.passages}</b> })}</p>
                <span className="nv-seg" role="group">
                  <button type="button" className={`nv-seg__opt${group === 'resource' ? ' is-active' : ''}`} aria-pressed={group === 'resource'} onClick={() => setParam('view', null)}>{t('results.group.resource')}</button>
                  <button type="button" className={`nv-seg__opt${group === 'passage' ? ' is-active' : ''}`} aria-pressed={group === 'passage'} onClick={() => setParam('view', 'passage')}>{t('results.group.passage')}</button>
                </span>
              </div>
              {rows.length === 0 && anyFilter ? (
                <div className="nv-empty"><p className="nv-empty__title">{t('state.noFilterResults')}</p><button className="nv-btn nv-btn--secondary" type="button" onClick={() => setParams(new URLSearchParams({ q, lang: '', sem: '' }))}>{t('filter.clearAll')}</button></div>
              ) : (
                <div className="nv-results" role="list" aria-label={t('a11y.results')}>
                  {visible.map((r, i) => <div role="listitem" key={r.key}><ResultItem ref={(el) => { if (el) rowRefs.current.set(r.key, el); else rowRefs.current.delete(r.key); }} row={r} q={q} selected={i === selected} pos={i + 1} count={rows.length} onSelect={() => setSelected(i)} /></div>)}
                  {view.stubs.map((m) => <div role="listitem" key={m.id}><StubRow meta={m} /></div>)}
                </div>)}
              {!showAll && rows.length > 6 && <div className="flex justify-center" style={{ marginTop: 14 }}><button className="nv-btn nv-btn--secondary" type="button" onClick={() => setShowAll(true)}>{t(group === 'passage' ? 'results.passageMore' : 'results.more', { n: rows.length - 6 })}</button></div>}
            </div>
            <aside className="nv-split__side" style={{ maxWidth: 400 }}>
              {view.evidence.length > 0 && <EvidencePanel view={view} />}
              {view.concepts[0] && <ConceptCard id={view.concepts[0].id} />}
            </aside>
          </div>)}
        {browse && data.status === 'ready' && <Browse />}
      </div>
    </main>);
}

function SkeletonList() {
  return <div className="nv-results" aria-hidden>{[0, 1, 2].map((i) => <div key={i} className="nv-result"><div className="nv-skel" style={{ height: 18, width: '60%' }} /><div className="nv-skel" style={{ height: 14, width: '90%', marginTop: 12 }} /></div>)}</div>;
}

function StubRow({ meta }: { meta: any }) {
  const t = useT(); const ui = useSettings((s) => s.ui);
  const course = useData((s) => s.engine?.meta.courseById[meta.access_course_id || meta.course_id]);
  return (
    <article className="nv-result nv-result--stub">
      <div className="nv-result__head"><span className="nv-result__type"><Icon name="Lock" /></span><span className="nv-result__title" lang="zh-Hant">{meta.title_zh}</span></div>
      <div className="nv-result__body">
        <p className="nv-stubnote">{t('stub.restricted', { course: course ? (ui === 'zh' ? course.name_zh : course.name_en) : '' })}</p>
        <div className="nv-result__foot"><span className="nv-badge nv-badge--restricted"><Icon name="Lock" size={14} />{t('access.course_restricted')}</span>
          <span className="nv-result__actions"><button className="nv-btn nv-btn--secondary nv-btn--sm" type="button" disabled>{t('stub.request')}</button></span></div>
      </div>
    </article>);
}

function WeakState({ view }: { view: SearchView }) {
  const t = useT(); const ui = useSettings((s) => s.ui);
  const engine = useData((s) => s.engine); const list = useData((s) => s.resourceList);
  const status = useModel((s) => s.status); const cardDismissed = useConsentDismissed();
  // Coverage counts only courses (and their colleges) that have demo material, not the whole atlas (P0-4).
  const courses = new Set(list.map((r) => r.meta.course_id).filter((id) => id && engine?.meta.courseById[id]));
  const colleges = new Set([...courses].map((id) => engine?.meta.unitById[engine.meta.courseById[id].unit_id]?.college_id).filter(Boolean));
  return (
    <div className="nv-empty" style={{ maxWidth: 640 }}>
      <p className="nv-empty__title">{t('state.weak.title')}</p>
      <p className="nv-empty__body">{t('state.weak.body', { q: view.q, c: colleges.size, n: courses.size })}</p>
      {((status === 'consent' && cardDismissed) || status === 'off') && <div className="nv-banner nv-banner--semantic" role="note" style={{ alignItems: 'center', flexWrap: 'wrap' }}><Icon name="Info" /><span className="body-s" style={{ flex: '1 1 240px' }}>{t('state.weak.semOff')}</span>
        <button type="button" className="nv-btn nv-btn--primary nv-btn--sm" onClick={consentAndStart}>{t('state.weak.semOn')}</button></div>}
      {status === 'failed' && <div className="nv-banner" role="note" style={{ alignItems: 'center', flexWrap: 'wrap' }}><Icon name="Info" /><span className="body-s" style={{ flex: '1 1 240px' }}>{t('state.weak.semFailed')}</span>
        <Link className="nv-btn nv-btn--secondary nv-btn--sm" to="/settings">{t('state.weak.semSettings')}</Link></div>}
      {view.related.length > 0 && <div className="flex flex-wrap items-center gap-2" style={{ margin: '12px 0' }}><span className="body-s">{t('state.weak.related')}</span>
        {view.related.map((c) => <Link key={c.id} className="nv-qchip nv-qchip--concept" to={`/concept/${c.id}`} style={{ paddingRight: 10 }}>{ui === 'zh' ? c.zh : c.en}</Link>)}</div>}
      <div className="flex flex-wrap gap-2" style={{ marginTop: 12 }}>
        <Link className="nv-btn nv-btn--secondary" to="/search">{t('state.weak.browse')}</Link>
        <Link className="nv-btn nv-btn--ghost" to="/contribute/1">{t('state.weak.contribute')}</Link>
      </div>
      <p className="body-s" style={{ color: 'var(--text-tertiary)', marginTop: 16 }}>{t('state.weak.evidence')}</p>
    </div>);
}

function ConceptCard({ id }: { id: string }) {
  const t = useT(); const ui = useSettings((s) => s.ui);
  const d = useData();
  const k = d.engine!.meta.conceptById[id];
  const parts = d.conceptEdges.filter((e) => e.type === 'part_of' && e.to === id && e.provenance === 'curated' && e.status === 'accepted').map((e) => d.engine!.meta.conceptById[e.from]).filter(Boolean);
  const courses = d.courseConcepts.filter((x) => x.concept_id === id).map((x) => d.engine!.meta.courseById[x.course_id]).filter(Boolean);
  const unitById = d.engine!.meta.unitById;
  return (<>
    <section className="nv-panel" style={{ padding: 20 }}>
      <h2 className="display-m" style={{ margin: 0 }} lang="zh-Hant">{ui === 'zh' ? k.label_zh : k.label_en} <span className="body-s" style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)' }}>{ui === 'zh' ? k.label_en : k.label_zh}</span></h2>
      <p className="body" style={{ margin: '10px 0 4px' }}>{ui === 'zh' ? k.definition_zh : k.definition_en}</p>
      <p className="body-s" style={{ color: 'var(--text-tertiary)', margin: 0 }}>{t('concept.card.def')}</p>
      {parts.length > 0 && <div className="flex flex-wrap items-center gap-1.5" style={{ marginTop: 12 }}><span className="body-s" style={{ color: 'var(--text-secondary)', marginRight: 2 }}>{t('concept.card.parts')}</span>
        {parts.map((c: any) => <Link key={c.id} className="nv-qchip nv-qchip--concept" to={`/concept/${c.id}`} style={{ paddingRight: 10 }}>{ui === 'zh' ? c.label_zh : c.label_en}</Link>)}</div>}
      <Link className="nv-btn nv-btn--secondary nv-btn--sm" style={{ marginTop: 12 }} to={`/concept/${id}`}><Icon name="Network" />{t('home.atlas.open')}</Link>
    </section>
    {courses.length > 0 && <section>
      <h2 className="title-s" style={{ margin: '0 0 8px' }}>{t('taught.title')}</h2>
      <div className="nv-panel">{courses.map((c: any) => <Link key={c.id} to={`/course/${c.id}`} className="flex justify-between gap-3" style={{ padding: '12px 16px' }}><b className="body">{ui === 'zh' ? c.name_zh : c.name_en}</b><span className="body-s" style={{ color: 'var(--text-secondary)' }}>{ui === 'zh' ? unitById[c.unit_id]?.name_zh : unitById[c.unit_id]?.name_en}</span></Link>)}</div>
      <p className="body-s" style={{ color: 'var(--text-tertiary)', marginTop: 8 }}>{t('taught.note')}</p>
    </section>}
  </>);
}

function FilterBar({ view, params, setParam, post, rows, clearAll }: { view: SearchView; params: URLSearchParams; setParam: (k: string, v: string | null) => void; post: Record<PostKey, string[]>; rows: Row[]; clearAll: () => void }) {
  const t = useT(); const ui = useSettings((s) => s.ui);
  const d = useData();
  const label = (k: string, v: string) => {
    if (k === 'unit') { const u = d.engine?.meta.unitById[v]; return u ? (ui === 'zh' ? u.name_zh : u.name_en) : v; }
    if (k === 'course') { const c = d.engine?.meta.courseById[v]; return c ? (ui === 'zh' ? c.name_zh : c.name_en) : v; }
    if (k === 'type') return t(`type.${v}`) !== `type.${v}` ? t(`type.${v}`) : v;
    if (k === 'prov') return t(`prov.${v}`);
    if (k === 'access') return v === 'public' ? t('filter.access') : t(`access.${v}`);
    if (k === 'lang') return t(v === 'en' ? 'lang.content.en' : v === 'mixed' ? 'lang.content.mixed' : 'lang.content.zh');
    return v;
  };
  const counts = (k: PostKey) => { const m = new Map<string, number>(); for (const r of rows) { const v = rowValue(r, k); if (v) m.set(String(v), (m.get(String(v)) || 0) + 1); } return [...m.entries()].sort((a, b) => b[1] - a[1]); };
  const toggle = (k: PostKey, v: string) => { const cur = new Set(post[k]); if (cur.has(v)) cur.delete(v); else cur.add(v); setParam(k, cur.size ? [...cur].join(',') : null); };
  const order = ['unit', 'course', 'sem', 'type', 'lang', 'prov', 'access'];
  const anyActive = POST.some((k) => post[k].length) || params.has('lang') || params.has('sem') || !!view.effective.lang || !!view.effective.semester;
  return (
    <div className="nv-filterbar" role="group" aria-label={t('filter.sheet')}>
      {order.map((k) => {
        if (k === 'lang' || k === 'sem') {
          const cur = k === 'lang' ? view.effective.lang : view.effective.semester;
          const opts = k === 'lang' ? ['zh-Hant', 'en', 'mixed'] : [...new Set(d.resourceList.map((r) => r.meta.semester).filter(Boolean))].sort().reverse() as string[];
          return <Menu.Root key={k}><Menu.Trigger asChild><button type="button" className={`nv-filter${cur ? ' is-active' : ''}`}>{t(FACET_LABEL[k])}{cur && <span className="nv-filter__value">{k === 'lang' ? label('lang', cur) : cur}</span>}<Icon name="ChevronDown" size={14} /></button></Menu.Trigger>
            <Menu.Portal><Menu.Content className="nv-menu" align="start" sideOffset={6} style={{ zIndex: 50, minWidth: 220 }}>
              <Menu.RadioGroup value={cur || ''} onValueChange={(v) => setParam(k, v)}>
                <Menu.RadioItem value="" className="nv-menu__item">{t('set.lang.any')}</Menu.RadioItem>
                {opts.map((v) => <Menu.RadioItem key={v} value={v} className="nv-menu__item">{k === 'lang' ? label('lang', v) : v}<Menu.ItemIndicator style={{ marginLeft: 'auto' }}><Icon name="Check" /></Menu.ItemIndicator></Menu.RadioItem>)}
              </Menu.RadioGroup></Menu.Content></Menu.Portal></Menu.Root>;
        }
        const pk = k as PostKey; const sel = post[pk]; const opts = counts(pk);
        return <Menu.Root key={k}><Menu.Trigger asChild><button type="button" className={`nv-filter${sel.length ? ' is-active' : ''}`}>{t(FACET_LABEL[k])}{sel.length > 0 && <span className="nv-filter__value">{sel.length === 1 ? label(k, sel[0]) : sel.length}</span>}<Icon name="ChevronDown" size={14} /></button></Menu.Trigger>
          <Menu.Portal><Menu.Content className="nv-menu" align="start" sideOffset={6} style={{ zIndex: 50, minWidth: 260 }}>
            {opts.map(([v, n]) => <Menu.CheckboxItem key={v} checked={sel.includes(v)} onCheckedChange={() => toggle(pk, v)} onSelect={(e) => e.preventDefault()} className="nv-menu__item">
              <Menu.ItemIndicator forceMount><span className="nv-check" data-checked={sel.includes(v) || undefined}>{sel.includes(v) && <Icon name="Check" size={14} />}</span></Menu.ItemIndicator>
              <span>{label(k, v)}</span><span className="nv-menu__count">{n}</span></Menu.CheckboxItem>)}
          </Menu.Content></Menu.Portal></Menu.Root>;
      })}
      {anyActive && <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" onClick={clearAll}>{t('filter.clearAll')}</button>}
    </div>);
}

function Browse() {
  const t = useT(); const ui = useSettings((s) => s.ui);
  const d = useData(); const persona = useSettings((s) => s.persona);
  const [bp, setBp] = useSearchParams(); const unitF = bp.get('unit');
  const inUnit = (r: (typeof d.resourceList)[number]) => !unitF || r.meta.unit_scope === unitF || d.engine!.meta.courseById[r.meta.course_id]?.unit_id === unitF;
  // P0-07: browse facets (single choice each), counted over the resources this persona may read
  const FACETS: [string, string, (r: (typeof d.resourceList)[number]) => string | null, (v: string) => string][] = [
    ['type', 'filter.type', (r) => r.meta.type, (v) => (t(`type.${v}`) !== `type.${v}` ? t(`type.${v}`) : v)],
    ['sem', 'filter.semester', (r) => r.meta.semester || null, (v) => v],
    ['lang', 'filter.language', (r) => r.meta.lang, (v) => t(v === 'en' ? 'lang.content.en' : v === 'mixed' ? 'lang.content.mixed' : 'lang.content.zh')],
    ['prov', 'filter.provenance', (r) => r.meta.provenance, (v) => t(`prov.${v}`)],
  ];
  const permitted = d.resourceList.filter((r) => d.engine!.allowedFor(r.meta, persona) && inUnit(r));
  const passes = (r: (typeof d.resourceList)[number], skip?: string) => FACETS.every(([k, , get]) => k === skip || !bp.get(k) || get(r) === bp.get(k));
  const setF = (k: string, v: string | null) => { const x = new URLSearchParams(bp); if (v) x.set(k, v); else x.delete(k); setBp(x, { replace: true }); };
  const facets = <div className="nv-filterbar" role="group" aria-label={t('filter.sheet')} style={{ marginBottom: 14 }}>
    {FACETS.map(([k, label, get, show]) => { const counts = new Map<string, number>(); for (const r of permitted) if (passes(r, k)) { const v = get(r); if (v) counts.set(v, (counts.get(v) || 0) + 1); } const cur = bp.get(k); return (
      <Menu.Root key={k}><Menu.Trigger asChild><button type="button" className={`nv-filter${cur ? ' is-active' : ''}`}>{t(label)}{cur && <span className="nv-filter__value">{show(cur)}</span>}<Icon name="ChevronDown" size={14} /></button></Menu.Trigger>
        <Menu.Portal><Menu.Content className="nv-menu" align="start" sideOffset={6} style={{ zIndex: 50, minWidth: 220 }}>
          <Menu.RadioGroup value={cur || ''} onValueChange={(v) => setF(k, v || null)}>
            <Menu.RadioItem value="" className="nv-menu__item">{t('set.lang.any')}</Menu.RadioItem>
            {[...counts.entries()].sort((a, b) => b[1] - a[1]).map(([v, n]) => <Menu.RadioItem key={v} value={v} className="nv-menu__item">{show(v)}<span className="nv-menu__count">{n}</span></Menu.RadioItem>)}
          </Menu.RadioGroup></Menu.Content></Menu.Portal></Menu.Root>); })}
    {FACETS.some(([k]) => bp.get(k)) && <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" onClick={() => { const x = new URLSearchParams(bp); FACETS.forEach(([k]) => x.delete(k)); setBp(x, { replace: true }); }}>{t('filter.clearAll')}</button>}
  </div>;
  const list = permitted.filter((r) => passes(r)).sort((a, b) => String(b.meta.semester || '').localeCompare(String(a.meta.semester || '')));
  return (<div style={{ maxWidth: 760 }}>
    {facets}
    <p className="body" style={{ margin: '0 0 14px' }}>{t('results.browseCount', { r: list.length })}</p>
    <div className="nv-results">{list.map((r) => (
      <article key={r.meta.id} className="nv-result">
        <div className="nv-result__head"><span className="nv-result__type"><Icon name={TYPE_ICON[r.meta.type] || 'FileText'} /></span><Link className="nv-result__title" to={`/r/${r.meta.id}`} lang="zh-Hant">{r.meta.title_zh || r.meta.title_en}</Link></div>
        <div className="nv-result__body"><div className="nv-meta">{r.meta.semester && <span className="nv-meta__item"><Icon name="Calendar" />{r.meta.semester}</span>}{d.engine!.meta.courseById[r.meta.course_id] && <span className="nv-meta__item"><Icon name="GraduationCap" />{ui === 'zh' ? d.engine!.meta.courseById[r.meta.course_id]?.name_zh : d.engine!.meta.courseById[r.meta.course_id]?.name_en}</span>}</div>
          <div className="nv-result__foot"><ProvenanceBadge value={r.meta.provenance} /><LicenseBadge id={r.meta.license_id} /><AccessBadge value={r.meta.access} /></div></div>
      </article>))}</div>
  </div>);
}
