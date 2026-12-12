// Reviewer dashboard (UI_SPEC.md §10; P0-09): a human checks AI suggestions, rights and integrity before anything
// becomes searchable. Approving adds the submission to the search index at once (data/store.ts syncApproved).
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import * as Tabs from '@radix-ui/react-tabs';
import * as Checkbox from '@radix-ui/react-checkbox';
import { Icon } from '../components/ui/Icon';
import { useT } from '../i18n/t';
import { useSettings } from '../store/settings';
import { useData } from '../data/store';
import { DUP_SEMANTIC } from '../search/config';
import { useSubmissions } from '../store/submissions';
import { toast } from '../components/ui/Toast';
import { LicenseBadge } from '../components/common/Badges';
import { Prose } from '../components/viewer/Prose';

const rel = (iso: string, ui: string) => { const m = Math.round((Date.now() - Date.parse(iso)) / 60000); return m < 60 ? (ui === 'zh' ? `${m} 分鐘前` : `${m} min ago`) : iso.slice(0, 10); };

export default function ReviewPage() {
  const t = useT(); const ui = useSettings((s) => s.ui); const persona = useSettings((s) => s.persona);
  const d = useData(); const engine = d.engine;
  const items = useSubmissions((s) => s.items); const decide = useSubmissions((s) => s.decide);
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'pending';
  const list = items.filter((x) => x.status === tab);
  const selId = params.get('id') || list[0]?.id;
  const sel = items.find((x) => x.id === selId && x.status === tab) || list[0];
  const [checks, setChecks] = useState<boolean[]>([false, false, false, false, false, false]);
  const [reason, setReason] = useState('');
  const [page, setPage] = useState(0);
  useEffect(() => { setChecks([false, false, false, false, false, false]); setReason(''); setPage(0); }, [sel?.id]);
  const setP = (k: string, v: string) => { const x = new URLSearchParams(params); x.set(k, v); if (k === 'tab') x.delete('id'); setParams(x, { replace: true }); };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName; if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      const i = list.findIndex((x) => x.id === sel?.id);
      if (e.key === 'j' && list[i + 1]) setP('id', list[i + 1].id);
      else if (e.key === 'k' && i > 0) setP('id', list[i - 1].id);
      else if (e.key === 'a' && checks.every(Boolean) && sel?.status === 'pending') approve();
      else if (e.key === 'r') document.getElementById('reject-reason')?.focus();
    };
    addEventListener('keydown', onKey); return () => removeEventListener('keydown', onKey);
  });
  if (d.status !== 'ready' || !engine) return <main id="main" className="nv-container" style={{ padding: 32 }}><div className="nv-skel" style={{ height: 240 }} /></main>;
  if (!d.personaList.find((p) => p.id === persona)?.roles.includes('reviewer')) return <main id="main" className="nv-container" style={{ padding: 32 }}><div className="nv-empty"><p className="nv-empty__title">{t('review.notReviewer')}</p><Link className="nv-btn nv-btn--secondary" to="/settings#persona">{t('persona.settings')}</Link></div></main>;
  const K = engine.meta.conceptById; const nm = (x: any) => (x ? (ui === 'zh' ? x.name_zh : x.name_en) : '—');
  const reasons = t('review.reasons').split(/／| \/ /);
  function approve() { if (!sel) return; decide(sel.id, 'approved'); toast(t('review.toast.approved')); }
  const reject = () => { if (!sel || !reason) return; decide(sel.id, 'rejected', reason); toast(t('review.toast.returned')); };
  const author = (s: typeof sel) => String(s?.meta.author_display || '').split(' / ')[ui === 'zh' ? 0 : 1] || s?.meta.author_display;
  const flagChip = (s: NonNullable<typeof sel>) => s.flags.includes('exam_keywords') && <span className="nv-badge nv-badge--restricted"><Icon name="Flag" size={14} />{t('flag.exam', { words: ['期中考', '期末考', '考古題', '解答', '答案'].filter((w) => s.units.some((u) => u.text.includes(w))).join('、') })}</span>;
  const top = (s: NonNullable<typeof sel>) => s.similar.length ? Math.max(...s.similar.map((x) => x.score)) : null;

  return (
    <main id="main" className="nv-container" style={{ padding: '24px var(--space-8) 56px' }}>
      <h1 className="display-m" style={{ margin: 0 }}>{t('review.title')}</h1>
      <p className="body" style={{ margin: '6px 0 16px', color: 'var(--text-secondary)' }}>{t('review.note')}</p>
      <p className="nv-banner nv-banner--info md:hidden"><Icon name="Info" />{t('review.desktopOnly')}</p>
      <Tabs.Root value={tab} onValueChange={(v) => setP('tab', v)}>
        <Tabs.List className="nv-tabs" style={{ marginBottom: 16 }}>
          <Tabs.Trigger value="pending" className="nv-tab">{t('review.tab.pending', { n: items.filter((x) => x.status === 'pending').length })}</Tabs.Trigger>
          <Tabs.Trigger value="approved" className="nv-tab">{t('review.tab.approved')}</Tabs.Trigger>
          <Tabs.Trigger value="rejected" className="nv-tab">{t('review.tab.rejected')}</Tabs.Trigger>
        </Tabs.List>
      <Tabs.Content value={tab}>
      {list.length === 0 ? <div className="nv-empty"><p className="nv-empty__title">{t('review.empty')}</p></div> : (
        <div className="nv-review">
          <nav className="nv-panel" aria-label={t('review.queue')}>
            {list.map((s) => (
              <button key={s.id} type="button" onClick={() => setP('id', s.id)} className="flex w-full flex-col items-start gap-1.5 text-left" aria-current={s.id === sel?.id ? 'true' : undefined}
                style={{ padding: '12px 14px', borderTop: '1px solid var(--border-hairline)', background: s.id === sel?.id ? 'var(--bg-selected)' : undefined, boxShadow: s.id === sel?.id ? 'inset 2px 0 0 var(--brand)' : undefined }}>
                <b className="body" lang="zh-Hant">{s.meta.title_zh}</b>
                <span className="body-s" style={{ color: 'var(--text-secondary)' }}>{author(s)} · {nm(engine.meta.courseById[s.meta.course_id])} · {rel(s.createdAt, ui)}</span>
                <span className="flex flex-wrap gap-1.5">{top(s) != null && <span className="nv-signal">{t('review.queue.topSim', { score: top(s)!.toFixed(2) })}</span>}<LicenseBadge id={s.meta.license_id} />{flagChip(s)}</span>
              </button>))}
          </nav>
          {sel && <section className="nv-panel" style={{ padding: 20 }} aria-labelledby="rv-h">
            <h2 id="rv-h" className="title-l" style={{ margin: 0 }} lang="zh-Hant">{sel.meta.title_zh}</h2>
            <p className="body-s" style={{ margin: '4px 0 12px', color: 'var(--text-secondary)' }}>{author(sel)} · {nm(engine.meta.courseById[sel.meta.course_id])} · {sel.meta.semester} · <b>{t('review.status.' + sel.status)}</b></p>
            <div className="nv-review__detail">
              <div>
                <p className="title-s" style={{ margin: '0 0 6px' }}>{t('review.preview')}</p>
                <div className="flex gap-1.5" role="tablist">{sel.units.map((u, i) => <button key={u.number} type="button" role="tab" aria-selected={i === page} className={`nv-tab${i === page ? ' is-active' : ''}`} onClick={() => setPage(i)}>{t('ref.page', { n: u.number })}</button>)}</div>
                <article className="nv-panel body" style={{ padding: 16, marginTop: 8, maxHeight: 360, overflow: 'auto' }} lang="zh-Hant">{sel.units[page] && <Prose text={sel.units[page].text} />}</article>
                <p className="body-s" style={{ marginTop: 8 }}><Icon name="Check" size={14} /> {t('review.attestSummary', { n: Object.values(sel.attestations).filter((v) => v === true).length })}</p>
              </div>
              <div>
                <p className="title-s" style={{ margin: '0 0 6px' }}>{t('review.meta')}</p>
                <table className="nv-table" style={{ width: '100%' }}><thead><tr><th>{t('review.meta.field')}</th><th>{t('review.meta.student')}</th><th>{t('review.meta.ai')}</th></tr></thead><tbody>
                  <tr><td>{t('viewer.field.course')}</td><td>{nm(engine.meta.courseById[sel.meta.course_id])}</td><td className="nv-sugg--pencil">{sel.ai.courses[0] ? `${nm(engine.meta.courseById[sel.ai.courses[0].id])} · ${t('suggest.courseShared', { n: sel.ai.courses[0].shared })}` : t('review.meta.none')}</td></tr>
                  <tr><td>{t('suggest.concepts')}</td><td>{(sel.meta.concept_ids || []).map((k: string) => (ui === 'zh' ? K[k]?.label_zh : K[k]?.label_en)).join(ui === 'zh' ? '、' : ', ') || '—'}</td><td>{sel.ai.concepts.length ? t('review.meta.byGlossary', { concepts: sel.ai.concepts.map((c) => (ui === 'zh' ? K[c.id]?.label_zh : K[c.id]?.label_en)).join(ui === 'zh' ? '、' : ', ') }) : t('review.meta.none')}{sel.ai.meaning?.length ? <><br /><span className="nv-sugg__meaning">{t('review.meta.byMeaning', { concepts: sel.ai.meaning.map((c) => (ui === 'zh' ? K[c.id]?.label_zh : K[c.id]?.label_en)).join(ui === 'zh' ? '、' : ', ') })}</span></> : null}</td></tr>
                  <tr><td>{t('viewer.field.type')}</td><td>{t(`type.${sel.meta.type}`)}</td><td>{t(`type.${sel.ai.type}`)} · {t('suggest.illustrative')}</td></tr>
                  <tr><td>{t('viewer.field.license')}</td><td><LicenseBadge id={sel.meta.license_id} /></td><td>{t('review.meta.licenseAi')}</td></tr>
                </tbody></table>
                <p className="title-s" style={{ margin: '14px 0 6px' }}>{t('review.similar')}</p>
                {sel.similar.length === 0 ? <p className="body-s">—</p> : <table className="nv-table" style={{ width: '100%' }}><thead><tr><th>{t('review.similar.passage')}</th><th>{t('review.similar.where')}</th><th>{t('review.similar.score')}</th><th>{t('review.similar.verdict')}</th></tr></thead>
                  <tbody>{sel.similar.map((x, i) => <tr key={i}><td lang="zh-Hant">{d.resources[x.rid]?.meta.title_zh || x.rid}</td><td>{t(x.ref.startsWith('slide') ? 'ref.slide' : 'ref.page', { n: x.ref.split(' ')[1] })}</td><td className="nv-num">{x.score.toFixed(2)}</td><td>{x.score >= (x.method === 'semantic' ? DUP_SEMANTIC : 0.92) ? t('dup.flag') : t('dup.ok')}</td></tr>)}</tbody></table>}
                <p className="body-s" style={{ color: 'var(--text-tertiary)' }}>{!sel.similar.length ? t('review.similar.notRun') : sel.similar[0].method === 'semantic' ? t('dup.semantic') : t('review.similar.placeholder')}</p>
                {flagChip(sel)}
                {sel.status === 'pending' && <>
                  <p className="title-s" style={{ margin: '14px 0 6px' }}>{t('review.checklist')} <span className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('review.checklistCount', { done: checks.filter(Boolean).length })}</span></p>
                  {checks.map((c, i) => <label key={i} className="flex items-start gap-2 body-s" style={{ marginBottom: 6, cursor: 'pointer' }}>
                    <Checkbox.Root className={`nv-check${c ? ' is-checked' : ''}`} checked={c} data-checked={c || undefined} onCheckedChange={(v) => setChecks(checks.map((x, j) => (j === i ? v === true : x)))} aria-label={t(`review.check.${i + 1}`)}><Checkbox.Indicator><Icon name="Check" size={14} /></Checkbox.Indicator></Checkbox.Root>{t(`review.check.${i + 1}`)}</label>)}
                </>}
                {sel.status === 'rejected' && sel.reason && <p className="nv-banner nv-banner--restricted">{t('review.rejectReason')}: {sel.reason}</p>}
              </div>
            </div>
            {sel.status === 'pending' && <div className="flex flex-wrap items-center gap-3" style={{ marginTop: 16, padding: 14, background: 'var(--ink-25)', borderRadius: 'var(--radius-md)' }}>
              <select id="reject-reason" className="nv-input" value={reason} onChange={(e) => setReason(e.target.value)} aria-label={t('review.rejectReason')}><option value="">{t('review.rejectReason')}</option>{reasons.map((r) => <option key={r} value={r}>{r}</option>)}</select>
              <button type="button" className="nv-btn nv-btn--danger" disabled={!reason} onClick={reject} title={!reason ? t('review.reasonRequired') : undefined}>{t('review.reject')}</button>
              <span className="body-s" style={{ flex: '1 1 200px', color: 'var(--text-secondary)' }}>{t('review.approveNote')}</span>
              <button type="button" className="nv-btn nv-btn--primary" disabled={!checks.every(Boolean)} onClick={approve}>{t('review.approve')}</button>
              {!checks.every(Boolean) && <span className="body-s">{t('review.checklistCount', { done: checks.filter(Boolean).length })}</span>}
            </div>}
            {sel.status === 'approved' && <Link className="nv-btn nv-btn--secondary" style={{ marginTop: 12 }} to={`/r/${sel.id}`}>{t('viewer.tab.info')}</Link>}
          </section>}
        </div>)}
      </Tabs.Content>
      </Tabs.Root>
    </main>);
}
