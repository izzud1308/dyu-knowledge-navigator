// Home (UI_SPEC.md §3), first cut: the hero search field, the mode line and the four example queries.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '../components/ui/Icon';
import { useT } from '../i18n/t';
import { useModel, modelPct } from '../search/model';
import { ConsentCard } from '../components/search/ConsentCard';
import { SearchMode } from '../components/search/SearchMode';

export default function Home() {
  const t = useT(); const nav = useNavigate();
  const [q, setQ] = useState('');
  const m = useModel();
  const go = (text: string) => nav(`/search?q=${encodeURIComponent(text)}`);
  const [l1, l2] = t('home.title').split(/／| \/ /);
  return (
    <main id="main" className="flex-1">
      <section className="nv-container" style={{ padding: 'clamp(40px,8vw,88px) var(--space-8) 48px', maxWidth: 880 }}>
        <h1 className="display-xl" style={{ margin: 0 }}>{l1}<br />{l2}</h1>
        <p className="body-l" style={{ color: 'var(--text-secondary)', margin: '16px 0 28px', maxWidth: 640 }}>{t('home.lead')}</p>
        <form className="nv-searchfield" role="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) go(q.trim()); }}>
          <Icon name="Search" size={20} />
          <input className="nv-searchfield__input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search.placeholder')} aria-label={t('search.submit')} enterKeyHint="search" />
          <button type="submit" className="nv-searchfield__go" aria-label={t('search.submit')}><Icon name="ArrowRight" size={20} /></button>
        </form>
        <p className="body-s" style={{ margin: '12px 0 0', color: 'var(--text-secondary)' }}>
          {m.status === 'ready' ? <span className="nv-mode"><span className="nv-mode__dot" />{t('mode.hybridReady')}</span>
            : m.status === 'loading' ? <span className="nv-mode nv-mode--loading"><span className="nv-mode__dot" />{t('mode.loading', { pct: modelPct(m) })}<span className="nv-mode__bar"><span style={{ width: `${modelPct(m)}%` }} /></span>{t('mode.loadingHint')}</span>
            : <SearchMode listMode={null} />}
        </p>
        <div style={{ marginTop: 16, maxWidth: 640 }}><ConsentCard /></div>
        <div className="flex flex-wrap items-center gap-2" style={{ marginTop: 28 }}>
          <span className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('home.try')}</span>
          {[1, 2, 3, 4].map((i) => <button key={i} type="button" className="nv-qchip" onClick={() => go(t(`home.try.${i}`))}>{t(`home.try.${i}`)}</button>)}
        </div>
      </section>
      <footer className="nv-container body-s" style={{ padding: '24px var(--space-8) 40px', color: 'var(--text-tertiary)', borderTop: '1px solid var(--border-hairline)' }}>
        {t('footer.note')} <Link className="nv-link" to="/about">{t('footer.about')}</Link> · <Link className="nv-link" to="/settings">{t('footer.settings')}</Link>
      </footer>
    </main>);
}
