// About this demo (UI_SPEC.md §13): what is real and what is simulated. The semantic row follows the model's real state.
import { Link } from 'react-router-dom';
import { Icon } from '../components/ui/Icon';
import { useT } from '../i18n/t';
import { useModel } from '../search/model';

const STATUS_CLS: Record<string, string> = { real: 'nv-badge nv-badge--open', sim: 'nv-badge nv-badge--simulated', off: 'nv-badge nv-badge--license' };
export default function About() {
  const t = useT(); const m = useModel();
  return (
    <main id="main" className="nv-container" style={{ padding: '40px var(--space-8) 64px', maxWidth: 880 }}>
      <h1 className="display-l" style={{ margin: 0 }}>{t('about.title')}</h1>
      <p className="body-l" style={{ margin: '16px 0' }}>{t('about.lead')}</p>
      <div className="nv-banner" style={{ marginBottom: 28 }}><Icon name="FlaskConical" />{t('about.amber')}</div>
      <h2 className="title-l">{t('about.table')}</h2>
      <div className="nv-panel" style={{ overflowX: 'auto' }}><table className="nv-table" style={{ width: '100%' }}>
        <thead><tr><th>{t('about.col.feature')}</th><th>{t('about.col.status')}</th><th>{t('about.col.how')}</th></tr></thead>
        <tbody>{Array.from({ length: 11 }, (_, i) => i + 1).map((i) => {
          // row 1 (multilingual semantic search) reads 未啟用 when the model cannot load here (CLAUDE.md rule 8b)
          const st = i === 1 && m.status === 'failed' ? 'off' : t(`about.row.${i}.status`);
          return <tr key={i}><td>{t(`about.row.${i}.feature`)}</td><td><span className={STATUS_CLS[st]}>{t(`about.status.${st}`)}</span></td><td>{t(`about.row.${i}.how`)}</td></tr>;
        })}</tbody></table></div>
      <h2 className="title-l" style={{ marginTop: 32 }}>{t('about.how')}</h2>
      <ol className="nv-about-how">{[1, 2, 3, 4, 5].map((i) => <li key={i} className="nv-panel"><span className="nv-step__num">{i}</span><span className="body-s">{t(`about.how.${i}`)}</span></li>)}</ol>
      <p className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('state.permissionNote')}</p>
      <div className="nv-banner" role="note" style={{ marginTop: 12 }}><Icon name="Lock" /><span className="body-s">{t('about.enforcement')}</span></div>
      <h2 className="title-l" style={{ marginTop: 32 }}>{t('about.sources')}</h2>
      {['units', 'materials', 'openstax', 'people'].map((k) => <p key={k} className="body">{t(`about.sources.${k}`)}</p>)}
      <h2 className="title-l" style={{ marginTop: 32 }}>{t('about.privacy')}</h2>
      <p className="body">{t('about.privacy.body')}</p>
      <h2 className="title-l" style={{ marginTop: 32 }}>{t('about.participant')}</h2>
      <p className="body">{t('about.participant.body')}</p>
      <p className="body-s" style={{ marginTop: 32, color: 'var(--text-tertiary)' }}>{t('footer.note')} <Link className="nv-link" to="/settings">{t('footer.settings')}</Link></p>
    </main>);
}
