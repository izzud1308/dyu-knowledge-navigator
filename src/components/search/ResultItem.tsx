// One result row, in the fixed order of UI_SPEC.md §4 (type icon, title, reference, meta, excerpt, why, footer).
import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { Icon, TYPE_ICON } from '../ui/Icon';
import { useT } from '../../i18n/t';
import { useSettings } from '../../store/settings';
import { tpl } from '../common/tpl';
import { ProvenanceBadge, LicenseBadge, AccessBadge, CrossLangBadge } from '../common/Badges';
import { RefTag } from './RefTag';
import { Rich } from './Rich';
import { TAU } from '../../search/config';
import type { Row } from '../../search/engine';
import { useCollections } from '../../store/collections';
import { useData } from '../../data/store';
import { toast } from '../ui/Toast';
import { citation } from '../../search/cite';

// Meaning meter (hybrid only): 0–4 bars from the e5 similarity relative to the evidence threshold τ
export const meterBars = (sim: number) => Math.max(0, Math.min(4, Math.round((sim - (TAU - 0.05)) / 0.025)));

export const ResultItem = forwardRef<HTMLElement, { row: Row; q: string; selected: boolean; pos: number; count: number; onSelect: () => void }>(
  function ResultItem({ row: r, q, selected, pos, count, onSelect }, ref) {
    const t = useT(); const ui = useSettings((s) => s.ui);
    const save = useCollections((s) => s.save); const colls = useCollections((s) => s.collections); const data = useData();
    const href = `/r/${r.rid}?p=${r.number}&q=${encodeURIComponent(q)}`;
    const person = r.person ? r.person.split(' / ')[ui === 'zh' ? 0 : 1] ?? r.person : null;
    const langKey = r.lang === 'en' ? 'lang.content.en' : r.lang === 'mixed' ? 'lang.content.mixed' : 'lang.content.zh';
    const others = r.matching.filter((n) => n !== r.number);
    const sep = ui === 'zh' ? '、' : ', ';
    return (
      <article ref={ref} className={`nv-result${selected ? ' is-selected' : ''}`} aria-label={t('a11y.resultPos', { i: pos, n: count })} onClick={onSelect} data-rid={r.rid}>
        <div className="nv-result__head"><span className="nv-result__type"><Icon name={TYPE_ICON[r.type] || 'FileText'} /></span>
          <Link className="nv-result__title" to={href} lang="zh-Hant">{r.title}</Link></div>
        <div className="nv-result__aside"><RefTag unit={r.unit} n={r.number} total={r.total} to={href} /></div>
        <div className="nv-result__body">
          <div className="nv-meta">
            {(r.unitName || r.courseName) && <span className="nv-meta__item"><Icon name="GraduationCap" />{ui === 'zh' ? r.unitName || r.courseName : r.unitNameEn || r.courseNameEn}</span>}
            {r.semester && <span className="nv-meta__item"><Icon name="Calendar" />{r.semester}</span>}
            <span className="nv-meta__item"><Icon name="Languages" />{t(langKey)}</span>
            {person && <span className="nv-meta__item"><Icon name={r.provenance === 'original_demo' ? 'PenLine' : 'User'} />{r.type === 'note' ? t('meta.studentNote', { author: person }) : person}</span>}
          </div>
          <p className="nv-excerpt" lang={r.lang === 'en' ? 'en' : 'zh-Hant'}><Rich text={r.snippet.text} highlight={r.snippet.highlights} /></p>
          {(r.why.concepts.length > 0 || r.why.terms.length > 0 || r.why.sim != null) && (
            <div className="nv-why"><span className="nv-why__label">{t('why.label')}</span>
              {r.why.concepts.slice(0, 2).map((c) => <Link key={c.id} className="nv-signal" to={`/concept/${c.id}`}>{tpl(t('why.concept'), { name: <b>{ui === 'zh' ? c.zh : c.en.toLowerCase()}</b> })}</Link>)}
              {r.why.terms.length > 0 && <span className="nv-signal">{tpl(t('why.term'), { term: <>{r.why.terms.slice(0, 3).map((w, i) => <span key={w}>{i ? sep : ''}<b>{w}</b></span>)}</> })}</span>}
              {r.why.sim != null && meterBars(r.why.sim) > 0 && <span className="nv-signal" aria-label={t('a11y.meter', { n: meterBars(r.why.sim) })}>
                {t('why.meaning')}<span className="nv-meter" aria-hidden>{[1, 2, 3, 4].map((i) => <i key={i} className={i <= meterBars(r.why.sim!) ? 'on' : ''} />)}</span></span>}
            </div>)}
          <div className="nv-result__foot">
            <ProvenanceBadge value={r.provenance} /><LicenseBadge id={r.license} /><AccessBadge value={r.access} />{r.why.crossLang && <CrossLangBadge />}
            {others.length > 0 && <Link className="nv-result__more" to={`/r/${r.rid}?p=${others[0]}&q=${encodeURIComponent(q)}`} style={{ marginLeft: 6 }}>{t('results.moreMatches', { n: others.length })}</Link>}
            <span className="nv-result__actions">
              <button className="nv-btn nv-btn--ghost nv-btn--sm" type="button" onClick={(e) => { e.stopPropagation(); const cid = save({ rid: r.rid, unit: r.unit, number: r.number }); const c = colls.find((x) => x.id === cid); toast(t('toast.saved', { collection: c?.nameKey ? t(c.nameKey) : c?.name || t('me.collections') })); }}><Icon name="Bookmark" />{t('action.save')}</button>
              <button className="nv-btn nv-btn--ghost nv-btn--sm" type="button" onClick={async (e) => { e.stopPropagation(); const rec = data.resources[r.rid]; if (!rec) return; try { await navigator.clipboard.writeText(citation(t, ui, rec.meta, data.engine?.meta.courseById[rec.meta.course_id], r.unit, r.number)); toast(t('viewer.cite.copied')); } catch { /* clipboard refused */ } }}><Icon name="Quote" />{t('action.cite')}</button>
              <Link className="nv-btn nv-btn--ghost nv-btn--sm" to={`/r/${r.rid}?p=${r.number}&tab=related`} onClick={(e) => e.stopPropagation()}><Icon name="Layers" />{t('action.similar')}</Link>
            </span>
          </div>
        </div>
      </article>);
  });
