// Concept Atlas page (UI_SPEC.md §8; CLAUDE_CODE_HANDOFF.md §4.4): fixed-slot graph without a graph library,
// learning path, and the resources that teach the concept. Only curated edges exist in the demo data; AI-inferred
// edges would be drawn dashed in pencil (none yet: graph.aiNone).
import { Fragment, useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import katex from 'katex';
import { Icon, TYPE_ICON } from '../components/ui/Icon';
import { useT } from '../i18n/t';
import { useSettings } from '../store/settings';
import { useData } from '../data/store';
import { RefTag } from '../components/search/RefTag';
import { contains } from '../search/core.mjs';

const W = 148, H = 60;
type Node = { id: string; x: number; y: number; current?: boolean };
type Edge = { from: string; to: string; kind: 'prereq' | 'part' | 'related' };

export default function ConceptPage() {
  const t = useT(); const ui = useSettings((s) => s.ui); const persona = useSettings((s) => s.persona);
  const { id = '' } = useParams();
  const [params, setParams] = useSearchParams();
  const d = useData();
  const depth = params.get('depth') === '1' ? 1 : 2;
  const engine = d.engine;
  const K = engine?.meta.conceptById || {};
  const k = K[id];
  const E = d.conceptEdges.filter((e) => e.status === 'accepted');
  const prereqsOf = (x: string) => E.filter((e) => e.type === 'prerequisite_of' && e.to === x).map((e) => e.from);
  const nextOf = (x: string) => E.filter((e) => e.type === 'prerequisite_of' && e.from === x).map((e) => e.to);
  const relatedOf = (x: string) => E.filter((e) => e.type === 'related_to' && (e.from === x || e.to === x)).map((e) => (e.from === x ? e.to : e.from));
  const parentOf = (x: string) => E.filter((e) => e.type === 'part_of' && e.from === x).map((e) => e.to);
  const coursesOf = (x: string) => d.courseConcepts.filter((c) => c.concept_id === x).map((c) => engine?.meta.courseById[c.course_id]).filter(Boolean);
  const collegeOf = (x: string) => { const c = coursesOf(x)[0]; const u = c && engine?.meta.unitById[c.unit_id]; const col = u?.college_id && engine?.meta.collegeById[u.college_id]; return col ? (ui === 'zh' ? col.name_zh : col.name_en) : u ? (ui === 'zh' ? u.name_zh : u.name_en) : ''; };
  const label = (x: string) => (ui === 'zh' ? K[x]?.label_zh : K[x]?.label_en) || x;

  const graph = useMemo(() => {
    if (!k) return null;
    const nodes: Node[] = [{ id, x: 392, y: 170, current: true }]; const edges: Edge[] = []; const extra: Record<string, number> = {};
    const place = (ids: string[], x: number, slot: string) => {
      const ys = ids.length === 1 ? [170] : [132, 208];
      ids.slice(0, 2).forEach((n, i) => { if (!nodes.some((z) => z.id === n)) nodes.push({ id: n, x, y: ys[i] }); });
      if (ids.length > 2) extra[slot] = ids.length - 2;
      return ids.slice(0, 2);
    };
    const pre = place(prereqsOf(id), 196, 'L1'); pre.forEach((p) => edges.push({ from: p, to: id, kind: 'prereq' }));
    const right = [...nextOf(id), ...relatedOf(id).filter((r) => !prereqsOf(id).includes(r))];
    const r1 = place(right, 612, 'R1'); r1.forEach((r) => edges.push(nextOf(id).includes(r) ? { from: id, to: r, kind: 'prereq' } : { from: id, to: r, kind: 'related' }));
    const parent = parentOf(id)[0];
    if (parent) { nodes.push({ id: parent, x: 392, y: 40 }); edges.push({ from: id, to: parent, kind: 'part' }); }
    if (depth === 2) {
      const l2 = [...new Set(pre.flatMap(prereqsOf))].filter((x) => !nodes.some((n) => n.id === x));
      if (l2[0]) { nodes.push({ id: l2[0], x: 0, y: 170 }); pre.forEach((p) => { if (prereqsOf(p).includes(l2[0])) edges.push({ from: l2[0], to: p, kind: 'prereq' }); }); }
      const r2 = r1.flatMap((r) => prereqsOf(r).filter((x) => x !== id && !nodes.some((n) => n.id === x)).map((x) => [x, r]))[0];
      if (r2) { nodes.push({ id: r2[0], x: 612, y: 300 }); edges.push({ from: r2[0], to: r2[1], kind: 'prereq' }); }
    }
    return { nodes, edges, extra };
  }, [k, id, depth, d.conceptEdges]); // eslint-disable-line react-hooks/exhaustive-deps

  if (d.status !== 'ready' || !engine) return <main id="main" className="nv-container" style={{ padding: 32 }}><div className="nv-skel" style={{ height: 300 }} /></main>;
  if (!k) return <main id="main" className="nv-container" style={{ padding: 32 }}><div className="nv-empty"><p className="nv-empty__title">{t('concept.notFound')}</p></div></main>;

  // learning path: the longest chain of prerequisites back to a root (at most 4 steps), then the concept itself
  // a prerequisite's broader topic (part_of) comes before it: 敘述統計 → 直方圖 → 直方圖等化 (the main story's path)
  const chain = (x: string, seen: string[]): string[] => { if (seen.length >= 4) return []; let best: string[] = []; for (const p of [...prereqsOf(x), ...(x !== id ? parentOf(x) : [])]) { if (seen.includes(p)) continue; const c = [...chain(p, [...seen, p]), p]; if (c.length > best.length) best = c; } return best; };
  const path: string[] = [...chain(id, [id]), id];
  const level = k.level === 'intermediate' ? 'mid' : k.level === 'advanced' ? 'adv' : 'intro';
  const names = [k.label_zh, k.label_en, ...k.aliases_zh, ...k.aliases_en];
  const resources = d.resourceList.filter((r) => engine.allowedFor(r.meta, persona) && (r.meta.concept_ids || []).includes(id)).map((r) => {
    const best = r.units.map((u) => ({ u, n: names.filter((a) => contains(`${u.title} ${u.text}`, a)).length })).sort((a, b) => b.n - a.n)[0];
    return { r, u: best?.u };
  });
  const pos = (n: string) => graph!.nodes.find((x) => x.id === n)!;
  const seg = (e: Edge) => {
    const a = pos(e.from), b = pos(e.to);
    if (Math.abs(a.y - b.y) > 60 && Math.abs(a.x - b.x) < 10) { const up = b.y < a.y; return [a.x + W / 2, up ? a.y : a.y + H, b.x + W / 2, up ? b.y + H : b.y]; }
    const lr = b.x > a.x; return [lr ? a.x + W : a.x, a.y + H / 2, lr ? b.x : b.x + W, b.y + H / 2];
  };
  const [lPre, lNext, lRel] = t('graph.listView').split(/／| \/ /);

  return (
    <main id="main" className="nv-container" style={{ padding: '24px var(--space-8) 56px' }}>
      <nav className="nv-crumbs"><Link to="/explore">{t('atlas.name')}</Link><Icon name="ChevronRight" /><span>{t(`domain.${k.domain}`)}</span><Icon name="ChevronRight" /><span>{label(id)}</span></nav>
      <div className="flex flex-wrap items-end justify-between gap-4" style={{ margin: '6px 0 20px' }}>
        <div style={{ maxWidth: 760 }}>
          <h1 className="display-l" style={{ margin: 0 }}>{k.label_zh} <span className="title-l" style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)' }}>{k.label_en}</span>
            {(k.symbols || []).length > 0 && <span className="title-m" style={{ marginLeft: 12 }}>{(k.symbols as string[]).map((s) => <span key={s} style={{ marginRight: 8 }} dangerouslySetInnerHTML={{ __html: katex.renderToString(s, { throwOnError: false }) }} />)}</span>}</h1>
          <p className="body-l" style={{ margin: '10px 0' }}>{ui === 'zh' ? k.definition_zh : k.definition_en}</p>
          <div className="flex flex-wrap items-center gap-1.5"><span className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('concept.aliases')}</span>
            {[...k.aliases_zh, ...k.aliases_en].slice(0, 8).map((a: string) => <span key={a} className="nv-signal">{a}</span>)}</div>
          <p className="body-s" style={{ margin: '8px 0 0', color: 'var(--text-tertiary)' }}>{t('concept.provenance', { level: t(`concept.level.${level}`), domain: t(`domain.${k.domain}`) })}</p>
        </div>
        <Link className="nv-btn nv-btn--primary" to={`/search?q=${encodeURIComponent(ui === 'zh' ? k.label_zh : k.label_en)}`}><Icon name="Search" />{t('concept.search')}</Link>
      </div>

      <div className="nv-split">
        <div className="nv-split__main" style={{ maxWidth: 800 }}>
          <section className="nv-panel" style={{ padding: 20 }}>
            <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="title-m" style={{ margin: 0 }}>{t('graph.title')}</h2>
              <span className="nv-seg" role="group">{[1, 2].map((n) => <button key={n} type="button" className={`nv-seg__opt${depth === n ? ' is-active' : ''}`} aria-pressed={depth === n} onClick={() => { const x = new URLSearchParams(params); x.set('depth', String(n)); setParams(x, { replace: true }); }}>{t(`graph.depth${n}`)}</button>)}</span></div>
            <p className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('graph.hint')}</p>
            {graph!.nodes.length === 1 ? <p className="body">{t('concept.empty')}</p> : (<>
              <div className="nv-graph" style={{ position: 'relative', width: 760, height: 370, maxWidth: '100%', overflowX: 'auto' }} aria-label={t('a11y.graph', { concept: label(id) })}>
                <svg width={760} height={370} style={{ position: 'absolute', inset: 0 }} aria-hidden>
                  <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--ink-700)" /></marker></defs>
                  {graph!.edges.map((e, i) => { const [x1, y1, x2, y2] = seg(e); return <Fragment key={i}>
                    <line x1={x1} y1={y1} x2={x2} y2={y2} className="nv-edge nv-edge--ink" strokeLinecap="round" markerEnd={e.kind === 'related' ? undefined : 'url(#ah)'} strokeDasharray={e.kind === 'related' ? '2 4' : undefined} />
                    {e.kind === 'part' && <text x={(x1 + x2) / 2 + 6} y={(y1 + y2) / 2} className="caption" fill="var(--text-secondary)" fontSize="12">{t('graph.partOf')}</text>}
                    {e.kind === 'related' && <text x={(x1 + x2) / 2 - 12} y={(y1 + y2) / 2 - 6} fill="var(--text-secondary)" fontSize="12">{t('graph.related')}</text>}</Fragment>; })}
                </svg>
                {graph!.nodes.map((n) => (
                  <Link key={n.id} to={`/concept/${n.id}?depth=${depth}`} className={`nv-node${n.current ? ' is-current' : ''}`} style={{ position: 'absolute', left: n.x, top: n.y, width: W, height: H, display: 'flex', flexDirection: 'column', justifyContent: 'center' }} aria-current={n.current ? 'page' : undefined}>
                    <span className="nv-node__zh">{label(n.id)}</span><span className="nv-node__en">{collegeOf(n.id)}</span></Link>))}
                {Object.entries(graph!.extra).map(([slot, n]) => <span key={slot} className="nv-signal" style={{ position: 'absolute', left: slot === 'L1' ? 196 : 612, top: 280 }}>{t('graph.more', { n })}</span>)}
              </div>
              <ul className="nv-sr">{graph!.edges.map((e, i) => <li key={i}>{t('a11y.edge.curated', { from: label(e.from), to: label(e.to) })}</li>)}</ul>
              <div className="nv-concept-lists">
                {[[lPre, prereqsOf(id)], [lNext, nextOf(id)], [lRel, [...relatedOf(id), ...parentOf(id)]]].map(([h, ids]) => (ids as string[]).length > 0 && <div key={h as string} style={{ marginTop: 12 }}>
                  <p className="title-s" style={{ margin: '0 0 6px' }}>{h as string}</p><div className="flex flex-wrap gap-1.5">{(ids as string[]).map((x) => <Link key={x} className="nv-qchip nv-qchip--concept" style={{ paddingRight: 10 }} to={`/concept/${x}`}>{label(x)}</Link>)}</div></div>)}
              </div>
            </>)}
            <div className="nv-legend flex flex-wrap items-center gap-4" style={{ marginTop: 12 }}>
              <span className="nv-legend__item"><span className="nv-legend__line" />{t('legend.curated')}</span>
              <span className="nv-legend__item"><span className="nv-legend__line nv-legend__line--dotted" />{t('legend.related')}</span>
            </div>
            <p className="body-s" style={{ margin: '8px 0 0', color: 'var(--text-tertiary)' }}>{t('graph.aiNone')}</p>
          </section>
        </div>
        <aside className="nv-split__side" style={{ maxWidth: 400 }}>
          <section className="nv-panel" style={{ padding: 20 }}>
            <h2 className="title-m" style={{ margin: 0 }}>{t('path.title')}</h2>
            <p className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('path.sub')}</p>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>{path.map((x, i) => (
              <li key={x} className="flex gap-3" style={{ padding: '8px 0' }}>
                <span className="nv-step__num" style={{ background: x === id ? 'var(--brand)' : undefined, color: x === id ? 'var(--text-on-brand, #fff)' : undefined }}>{i + 1}</span>
                <span><Link className="nv-link body" to={`/concept/${x}`}>{label(x)}</Link>{x === id && <span className="body-s" style={{ marginLeft: 6, color: 'var(--text-secondary)' }}>{t('path.here')}</span>}<br />
                  <span className="body-s" style={{ color: 'var(--text-tertiary)' }}>{coursesOf(x).map((c: any) => (ui === 'zh' ? c.name_zh : c.name_en)).join(ui === 'zh' ? '、' : ', ')}</span></span></li>))}</ol>
            {path.length === 1 && <p className="body-s">{t('path.empty')}</p>}
          </section>
          <section>
            <h2 className="title-s" style={{ margin: '0 0 8px' }}>{t('concept.resources')}</h2>
            <div className="nv-panel">{resources.map(({ r, u }) => (
              <div key={r.meta.id} className="flex items-start gap-2" style={{ padding: '10px 14px', borderTop: '1px solid var(--border-hairline)' }}>
                <Icon name={TYPE_ICON[r.meta.type] || 'FileText'} />
                <Link className="body-s" style={{ flex: 1 }} to={`/r/${r.meta.id}${u ? `?p=${u.number}` : ''}`} lang="zh-Hant">{r.meta.title_zh}</Link>
                {u && <RefTag unit={u.unit} n={u.number} to={`/r/${r.meta.id}?p=${u.number}`} />}</div>))}
              {resources.length === 0 && <p className="body-s" style={{ padding: 14 }}>{t('concept.empty')}</p>}</div>
          </section>
        </aside>
      </div>
    </main>);
}
