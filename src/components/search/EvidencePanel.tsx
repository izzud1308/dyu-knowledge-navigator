// 來源摘錄: verbatim sentences from permitted passages, never generated or translated (AI_ARCHITECTURE.md §6 Mode A).
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../ui/Icon';
import { useT } from '../../i18n/t';
import { useSettings } from '../../store/settings';
import { Rich } from './Rich';
import { tpl } from '../common/tpl';
import type { SearchView } from '../../search/engine';

export function EvidencePanel({ view }: { view: SearchView }) {
  const t = useT(); const ui = useSettings((s) => s.ui);
  const [hover, setHover] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const allZh = view.evidence.every((e) => e.lang !== 'en');
  const q = (s: string, lang: string) => (lang === 'en' ? `“${s}”` : `「${s}」`);
  const copy = async () => {
    const text = view.evidence.map((e) => `${q(e.text, e.lang)} [${e.source}]`).join('\n') + '\n\n' +
      view.evidenceSources.map((s, i) => `${i + 1}. ${s.title}`).join('\n');
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* clipboard refused */ }
  };
  const to = (rid: string, n: number) => `/r/${rid}?p=${n}&q=${encodeURIComponent(view.q)}`;
  return (
    <section className="nv-evidence" aria-labelledby="ev-h">
      <div className="nv-evidence__head"><Icon name="Quote" size={14} /><h2 id="ev-h" className="nv-evidence__title" style={{ margin: 0 }}>{t('evidence.title')}</h2>
        <button className="nv-btn nv-btn--ghost nv-btn--sm" style={{ marginLeft: 'auto' }} type="button" onClick={copy}><Icon name={copied ? 'Check' : 'Copy'} />{copied ? t('toast.citeCopied') : t('evidence.copy')}</button></div>
      <p className="nv-evidence__note"><Icon name="Info" size={14} />{t((ui === 'en' && allZh ? 'evidence.noteLang' : 'evidence.note') + (view.evidenceSources.length === 1 ? 'One' : ''), { n: view.evidenceSources.length })}</p>
      <div className="nv-evidence__list">
        {view.evidence.map((e, i) => (
          <p key={i} className="nv-evidence__item" style={{ margin: 0 }} lang={e.lang}>{q('', e.lang).slice(0, 1)}<Rich text={e.text} />{q('', e.lang).slice(1)}
            <Link className={`nv-cite${hover === e.source ? ' is-hover' : ''}`} to={to(e.rid, e.number)} onMouseEnter={() => setHover(e.source)} onMouseLeave={() => setHover(null)}>{e.source}</Link></p>))}
      </div>
      <div className="nv-evidence__sources">
        {view.evidenceSources.map((s, i) => (
          <Link key={s.rid} className={`nv-source${hover === i + 1 ? ' is-hover' : ''}`} to={to(s.rid, s.refs[0].number)}>
            <span className="nv-cite">{i + 1}</span><span className="nv-source__title" lang="zh-Hant">{s.title}</span>
            <span className="nv-ref" style={{ pointerEvents: 'none' }}>{tpl(t(s.refs[0].unit === 'slide' ? 'ref.slide' : s.refs[0].unit === 'section' ? 'ref.section' : 'ref.page'), { n: <span className="nv-ref__num">{s.refs.map((r) => r.number).join(ui === 'zh' ? '、' : ', ')}</span> })}</span></Link>))}
      </div>
    </section>);
}
