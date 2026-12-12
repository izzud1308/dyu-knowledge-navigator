// Home (UI_SPEC.md §3): one search box, the three pillars (search, atlas, repository) and an honest demo note.
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon, TYPE_ICON } from '../components/ui/Icon';
import { useT } from '../i18n/t';
import { useSettings } from '../store/settings';
import { useData } from '../data/store';
import { useSubmissions } from '../store/submissions';
import { useModel, modelPct } from '../search/model';
import { ConsentCard } from '../components/search/ConsentCard';
import { SearchMode } from '../components/search/SearchMode';
import { ProvenanceBadge } from '../components/common/Badges';

// Atlas preview: the cross-college path of the main story (statistics → histogram → equalization ← colour models;
// equalization — frequency filtering ← Fourier analysis). Positions are fixed, like the Concept page (D-47).
const NODES: [string, number, number][] = [['K-DESCSTAT', 0, 20], ['K-HIST', 170, 20], ['K-HISTEQ', 340, 70], ['K-COLOR', 170, 120], ['K-FREQFILT', 170, 220], ['K-FOURIER', 0, 220]];
// [from, to, arrow]; K-HIST → K-DESCSTAT is part_of (curated: 直方圖 屬於 敘述統計), the others prerequisite or related
const EDGES: [string, string, boolean][] = [['K-HIST', 'K-DESCSTAT', true], ['K-HIST', 'K-HISTEQ', true], ['K-COLOR', 'K-HISTEQ', true], ['K-HISTEQ', 'K-FREQFILT', false], ['K-FOURIER', 'K-FREQFILT', true]];

export default function Home() {
  const t = useT(); const nav = useNavigate(); const ui = useSettings((s) => s.ui);
  const [q, setQ] = useState('');
  const m = useModel(); const d = useData();
  const subs = useSubmissions((s) => s.items);
  const go = (text: string) => nav(`/search?q=${encodeURIComponent(text)}`);
  const [l1, l2] = t('home.title').split(/／| \/ /);
  const engine = d.engine; const K = engine?.meta.conceptById || {};
  const nodes = NODES.filter(([id]) => K[id]);
  const recent = [...subs.filter((s) => s.status === 'approved').map((s) => ({ meta: s.meta })), ...d.base.filter((r) => r.meta.provenance === 'original_demo' && r.meta.access === 'public').sort((a, b) => String(b.meta.semester).localeCompare(String(a.meta.semester)))].slice(0, 4);
  const stats = { r: d.resourceList.length, c: new Set(d.resourceList.map((r) => r.meta.course_id).filter(Boolean)).size, s: new Set(d.resourceList.map((r) => r.meta.semester).filter(Boolean)).size };
  const nm = (x: any) => (x ? (ui === 'zh' ? x.name_zh : x.name_en) : '');
  return (
    <main id="main" className="flex-1">
      <section className="nv-container nv-home__hero">
        <div style={{ maxWidth: 640 }}>
          <h1 className="display-xl" style={{ margin: 0 }}>{l1}<br />{l2}</h1>
          <p className="body-l" style={{ color: 'var(--text-secondary)', margin: '16px 0 24px', maxWidth: 560 }}>{t('home.lead')}</p>
          <form className="nv-searchfield" role="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) go(q.trim()); }}>
            <Icon name="Search" size={20} />
            <input className="nv-searchfield__input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search.placeholder')} aria-label={t('search.submit')} enterKeyHint="search" />
            <button type="submit" className="nv-searchfield__go" aria-label={t('search.submit')}><Icon name="ArrowRight" size={20} /></button>
          </form>
          <p className="body-s flex flex-wrap items-center gap-x-4 gap-y-1" style={{ margin: '12px 0 0', color: 'var(--text-secondary)' }}>
            {m.status === 'ready' ? <span className="nv-mode"><span className="nv-mode__dot" />{t('mode.hybridReady')}</span>
              : m.status === 'loading' ? <span className="nv-mode nv-mode--loading"><span className="nv-mode__dot" />{t('mode.loading', { pct: modelPct(m) })}<span className="nv-mode__bar"><span style={{ width: `${modelPct(m)}%` }} /></span>{t('mode.loadingHint')}</span>
              : <SearchMode listMode={null} />}
            <span>{t('home.hint')}</span>{d.status === 'ready' && <span>{t('home.statsFmt', stats)}</span>}
          </p>
          <div style={{ marginTop: 14 }}><ConsentCard /></div>
          <div className="flex flex-wrap items-center gap-2" style={{ marginTop: 20 }}>
            <span className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('home.try')}</span>
            {[1, 2, 3, 4].map((i) => <button key={i} type="button" className="nv-qchip" onClick={() => go(t(`home.try.${i}`))}>{t(`home.try.${i}`)}</button>)}
          </div>
        </div>
        {engine && <section className="nv-panel nv-home__atlas" aria-labelledby="atlas-h">
          <div className="flex items-start justify-between gap-3"><div><h2 id="atlas-h" className="title-l" style={{ margin: 0 }}>{t('home.atlas.title')}</h2><p className="body-s" style={{ margin: '4px 0 0', color: 'var(--text-secondary)' }}>{t('home.atlas.sub')}</p></div>
            <Link className="nv-btn nv-btn--secondary nv-btn--sm" to="/concept/K-HISTEQ"><Icon name="Network" />{t('home.atlas.open')}</Link></div>
          <AtlasPreview nodes={nodes} K={K} ui={ui} />
        </section>}
      </section>
      <section className="nv-container nv-home__lower">
        <div>
          <h2 className="title-l">{t('home.colleges')}</h2>
          {d.unitsOverview?.colleges.filter((c) => c.college_id).map((c) => { const col = engine?.meta.collegeById[c.college_id!]; const n = engine ? engine.atlas.courses.filter((co: any) => engine.meta.unitById[co.unit_id]?.college_id === c.college_id && d.resourceList.some((r) => r.meta.course_id === co.id)).length : 0; return (
            <Link key={c.college_id} to={`/explore/${c.college_id}`} className="nv-home__row"><span className="title-s">{nm(col)}</span><span className="body-s" style={{ color: n ? 'var(--text-secondary)' : 'var(--text-tertiary)' }}>{t('home.collegeRow', { u: c.units.length, c: n })}</span></Link>); })}
          <Link className="nv-link body-s" to="/explore">{t('home.colleges.all')}</Link>
        </div>
        <div>
          <h2 className="title-l">{t('home.recent')}</h2>
          {recent.length === 0 ? <p className="body-s">{t('home.recent.empty')}</p> : recent.map(({ meta }) => (
            <Link key={meta.id} to={`/r/${meta.id}`} className="nv-home__row"><span className="flex items-start gap-2"><Icon name={TYPE_ICON[meta.type] || 'FileText'} /><span className="title-s" lang="zh-Hant">{meta.title_zh}</span></span>
              <span className="flex flex-wrap items-center gap-2 body-s" style={{ color: 'var(--text-secondary)' }}>{nm(engine?.meta.courseById[meta.course_id])} · {meta.semester} <ProvenanceBadge value={meta.provenance} /></span></Link>))}
          <Link className="nv-link body-s" to="/search">{t('home.browseAll')}</Link>
        </div>
        <div>
          <h2 className="title-l">{t('home.about.title')}</h2>
          <p className="body">{t('home.about.body')}</p>
          <div className="flex flex-wrap gap-1.5" style={{ margin: '8px 0' }}>{['synthetic_demo', 'original_demo', 'open_licensed', 'simulated_integration'].map((p) => <ProvenanceBadge key={p} value={p} />)}</div>
          <Link className="nv-link body" to="/about">{t('home.about.link')}</Link>
        </div>
      </section>
      <footer className="nv-container body-s" style={{ padding: '24px var(--space-8) 40px', color: 'var(--text-tertiary)', borderTop: '1px solid var(--border-hairline)' }}>
        {t('footer.note')} <Link className="nv-link" to="/about">{t('footer.about')}</Link> · <Link className="nv-link" to="/settings">{t('footer.settings')}</Link> · <Link className="nv-link" to="/about">{t('footer.sources')}</Link>
      </footer>
    </main>);
}

// The preview keeps the fixed layout when its panel is at least 488 px wide; on narrower screens (phones) the same
// nodes and edges are laid out in two columns sized to the measured width, so nothing extends past the panel.
const COMPACT: Record<string, [number, number]> = { 'K-DESCSTAT': [0, 0], 'K-HIST': [1, 0], 'K-COLOR': [0, 1], 'K-HISTEQ': [1, 1], 'K-FOURIER': [0, 2], 'K-FREQFILT': [1, 2] };
function AtlasPreview({ nodes, K, ui }: { nodes: [string, number, number][]; K: Record<string, any>; ui: string }) {
  const t = useT();
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(488);
  useEffect(() => {
    const el = box.current; if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.floor(e.contentRect.width)));
    ro.observe(el); return () => ro.disconnect();
  }, []);
  const wide = width >= 488;
  const W = wide ? 148 : Math.min(148, Math.floor((width - 40) / 2)); const H = 52;
  const at = (id: string, x: number, y: number): [number, number] => wide ? [x, y] : [COMPACT[id][0] ? width - W : 0, 8 + COMPACT[id][1] * 88];
  const placed = nodes.filter(([id]) => wide || COMPACT[id]).map(([id, x, y]) => [id, ...at(id, x, y)] as [string, number, number]);
  const pos = (id: string) => placed.find((n) => n[0] === id);
  const height = wide ? 290 : 8 + 2 * 88 + H + 8;
  return (<>
    <div ref={box} style={{ position: 'relative', width: '100%', maxWidth: 488, height, marginTop: 12 }}>
      <svg width={wide ? 488 : width} height={height} style={{ position: 'absolute', inset: 0 }} aria-hidden>
        <defs><marker id="hah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--ink-700)" /></marker></defs>
        {EDGES.filter(([a, b]) => pos(a) && pos(b)).map(([a, b, arrow]) => { const A = pos(a)!, B = pos(b)!; const lr = B[1] > A[1]; const sameCol = A[1] === B[1];
          const [x1, y1, x2, y2] = sameCol ? [A[1] + W / 2, A[2] + (B[2] > A[2] ? H : 0), B[1] + W / 2, B[2] + (B[2] > A[2] ? 0 : H)] : [lr ? A[1] + W : A[1], A[2] + H / 2, lr ? B[1] : B[1] + W, B[2] + H / 2];
          return <g key={a + b}><line x1={x1} y1={y1} x2={x2} y2={y2} className="nv-edge nv-edge--ink" markerEnd={arrow ? 'url(#hah)' : undefined} strokeDasharray={arrow ? undefined : '2 4'} />
            {a === 'K-HIST' && b === 'K-DESCSTAT' && <text x={(x1 + x2) / 2} y={y1 - 8} textAnchor="middle" fontSize="12" fill="var(--text-secondary)">{t('graph.partOf')}</text>}</g>; })}
      </svg>
      {placed.map(([id, x, y]) => <Link key={id} to={`/concept/${id}`} className={`nv-node${id === 'K-HISTEQ' ? ' is-current' : ''}`} style={{ position: 'absolute', left: x, top: y, width: W, height: H, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <span className="nv-node__zh">{ui === 'zh' ? K[id].label_zh : K[id].label_en}</span><span className="nv-node__en">{ui === 'zh' ? K[id].label_en : K[id].label_zh}</span></Link>)}
    </div>
    <div className="nv-legend flex flex-wrap gap-4" style={{ marginTop: 8 }}>
      <span className="nv-legend__item"><span className="nv-legend__line" />{t('legend.curated')}</span>
      <span className="nv-legend__item"><span className="nv-legend__line nv-legend__line--dotted" />{t('legend.related')}</span>
    </div>
  </>);
}
