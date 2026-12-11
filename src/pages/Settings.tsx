// Settings (UI_SPEC.md §13): language, persona, semantic search status, AI explanations (off), data, accessibility.
import * as Switch from '@radix-ui/react-switch';
import { useState, type ReactNode } from 'react';
import { Icon } from '../components/ui/Icon';
import { useT } from '../i18n/t';
import { useSettings } from '../store/settings';
import { useData } from '../data/store';
import { useModel, modelPct, clearModelCache, consentAndStart } from '../search/model';
import { useSubmissions } from '../store/submissions';
import { useCollections } from '../store/collections';
import { seedSubmissions } from '../data/store';
import { toast } from '../components/ui/Toast';

function Row({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return <div className="flex flex-wrap items-start justify-between gap-4" style={{ padding: '16px 0', borderTop: '1px solid var(--border-hairline)' }}>
    <div style={{ flex: '1 1 320px' }}><p className="title-s" style={{ margin: 0 }}>{label}</p>{hint && <p className="body-s" style={{ margin: '4px 0 0', color: 'var(--text-secondary)' }}>{hint}</p>}</div>
    <div>{children}</div></div>;
}
export default function Settings() {
  const t = useT();
  const s = useSettings(); const m = useModel();
  const personas = useData((d) => d.personaList);
  const [busy, setBusy] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmData, setConfirmData] = useState<'history' | 'collections' | null>(null);
  const sections = t('set.sections').split(/／| \/ /);
  const ids = ['lang', 'persona', 'semantic', 'ai', 'data', 'a11y'];
  return (
    <main id="main" className="nv-container flex flex-wrap gap-10" style={{ padding: '32px var(--space-8) 64px' }}>
      <nav className="max-md:hidden" style={{ flex: '0 0 180px' }}><ul className="nv-list" style={{ position: 'sticky', top: 24 }}>{sections.map((x, i) => <li key={x}><a className="nv-link body" href={`#${ids[i]}`} onClick={(e) => { e.preventDefault(); document.getElementById(ids[i])?.scrollIntoView(); }}>{x}</a></li>)}</ul></nav>
      <div style={{ flex: '1 1 560px', maxWidth: 760 }}>
        <h1 className="display-m" style={{ margin: '0 0 24px' }}>{t('set.title')}</h1>
        <section id="lang" className="nv-panel" style={{ padding: '8px 20px', marginBottom: 20 }}><h2 className="title-m">{sections[0]}</h2>
          <Row label={t('set.lang.ui')} hint={t('set.lang.uiHint')}><span className="nv-seg" role="group" aria-label={t('lang.label')}>
            <button type="button" className={`nv-seg__opt${s.ui === 'zh' ? ' is-active' : ''}`} aria-pressed={s.ui === 'zh'} onClick={() => s.setUi('zh')}>中文</button>
            <button type="button" className={`nv-seg__opt${s.ui === 'en' ? ' is-active' : ''}`} aria-pressed={s.ui === 'en'} onClick={() => s.setUi('en')}>English</button></span></Row>
          <Row label={t('set.lang.results')} hint={t('set.lang.resultsHint')}><span className="nv-seg" role="group" aria-label={t('set.lang.results')}>
            {([['', 'set.lang.any'], ['zh-Hant', 'lang.content.zh'], ['en', 'lang.content.en']] as const).map(([v, k]) => <button key={v} type="button" className={`nv-seg__opt${s.resultLang === v ? ' is-active' : ''}`} aria-pressed={s.resultLang === v} onClick={() => s.setResultLang(v)}>{t(k)}</button>)}</span></Row>
        </section>
        <section id="persona" className="nv-panel" style={{ padding: '8px 20px', marginBottom: 20 }}><h2 className="title-m">{sections[1]}</h2>
          <p className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('set.persona.hint')}</p>
          <div role="radiogroup" aria-label={sections[1]}>{personas.map((p) => (
            <label key={p.id} className="flex items-center gap-3" style={{ padding: '10px 0', borderTop: '1px solid var(--border-hairline)', cursor: 'pointer' }}>
              <input type="radio" className="nv-radio" name="persona" checked={s.persona === p.id} onChange={() => s.setPersona(p.id)} />
              <span><b className="body">{t(`persona.${p.id}.name`)}</b><br /><span className="body-s" style={{ color: 'var(--text-secondary)' }}>{t(`persona.${p.id}.role`)}</span></span></label>))}</div>
          <Row label={t('set.reset')} hint={t('set.resetHint')}><button type="button" className="nv-btn nv-btn--danger nv-btn--sm" onClick={async () => {
            if (!confirmReset) { setConfirmReset(true); return; }
            const subs = await (await fetch(`${import.meta.env.BASE_URL}data/submissions.json`)).json();
            useSubmissions.getState().reset(seedSubmissions(subs.submissions)); useCollections.getState().reset(); s.setPersona('P-CHEN'); setConfirmReset(false); toast(t('set.resetDone'));
          }}>{confirmReset ? t('set.resetConfirm') : t('set.reset')}</button></Row>
        </section>
        <section id="semantic" className="nv-panel" style={{ padding: '8px 20px', marginBottom: 20 }}><h2 className="title-m">{sections[2]}</h2>
          <p className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('set.sem.hint')}</p>
          <div className="nv-panel" role="status" style={{ padding: 16, margin: '8px 0 12px', background: 'var(--bg-subtle)' }}>
            {m.status === 'ready' && <><p className="title-s flex items-center gap-1.5" style={{ margin: 0 }}><Icon name="Check" />{t('set.sem.ready')}</p><p className="body-s" style={{ margin: '4px 0 0', color: 'var(--text-secondary)' }}>{t('set.sem.size')}</p></>}
            {(m.status === 'consent' || m.status === 'idle') && <><p className="body" style={{ margin: 0 }}>{t('set.sem.notEnabled')}</p>
              <button type="button" className="nv-btn nv-btn--primary nv-btn--sm" style={{ marginTop: 10 }} onClick={consentAndStart}>{t('set.sem.enable')}</button></>}
            {m.status === 'preparing' && <p className="title-s" style={{ margin: 0 }}>{t('set.sem.preparing')}</p>}
            {m.status === 'loading' && <><p className="title-s" style={{ margin: 0 }}>{t('set.sem.loading', { pct: modelPct(m) })}</p>
              <span className="nv-mode nv-mode--loading" style={{ marginTop: 8 }}><span className="nv-mode__bar" style={{ width: 240 }}><span style={{ width: `${modelPct(m)}%` }} /></span></span></>}
            {m.status === 'failed' && <p className="body" style={{ margin: 0 }}>{t('set.sem.failed')}</p>}
            {m.status === 'off' && <p className="body" style={{ margin: 0 }}>{t('mode.off')}</p>}
            <div className="flex flex-wrap gap-2" style={{ marginTop: 12 }}>
              <button type="button" className="nv-btn nv-btn--secondary nv-btn--sm" disabled={busy || s.lexicalOnly || m.status === 'loading' || m.status === 'preparing'} onClick={async () => { setBusy(true); await clearModelCache(); consentAndStart(); setBusy(false); }}><Icon name="RefreshCw" />{t('set.sem.retry')}</button>
              <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" disabled={busy} onClick={async () => { setBusy(true); await clearModelCache(); setBusy(false); }}><Icon name="Trash2" />{t('set.sem.clear')}</button>
            </div>
          </div>
          <Row label={t('set.sem.lexicalOnly')} hint={t('set.sem.lexicalHint')}>
            <Switch.Root className={`nv-switch${s.lexicalOnly ? ' is-on' : ''}`} checked={s.lexicalOnly} onCheckedChange={s.setLexicalOnly} aria-label={t('set.sem.lexicalOnly')}><Switch.Thumb /></Switch.Root></Row>
        </section>
        <section id="ai" className="nv-panel" style={{ padding: '8px 20px', marginBottom: 20 }}><h2 className="title-m">{sections[3]}</h2>
          <Row label={t('set.ai.title')} hint={t('set.ai.hint')}><Switch.Root className="nv-switch" checked={false} disabled aria-label={t('set.ai.title')}><Switch.Thumb /></Switch.Root></Row>
          <p className="body-s" style={{ color: 'var(--text-secondary)', margin: '0 0 12px' }}>{t('set.ai.off')}</p>
        </section>
        <section id="data" className="nv-panel" style={{ padding: '8px 20px', marginBottom: 20 }}><h2 className="title-m">{sections[4]}</h2>
          <p className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('set.data.hint')}</p>
          {(['history', 'collections'] as const).map((k) => <Row key={k} label={t(`set.data.${k}`)}><button type="button" className="nv-btn nv-btn--secondary nv-btn--sm" onClick={() => {
            if (confirmData !== k) { setConfirmData(k); return; }
            if (k === 'history') useCollections.getState().clearHistory(); else useCollections.getState().clearCollections();
            setConfirmData(null); toast(t('set.data.cleared'));
          }}>{confirmData === k ? t('set.data.confirm') : t(`set.data.${k}`)}</button></Row>)}
        </section>
        <section id="a11y" className="nv-panel" style={{ padding: '8px 20px' }}><h2 className="title-m">{sections[5]}</h2>
          <Row label={t('set.a11y.sizeLabel')}><span className="nv-seg" role="group" aria-label={t('set.a11y.sizeLabel')}>
            <button type="button" className={`nv-seg__opt${!s.largeText ? ' is-active' : ''}`} aria-pressed={!s.largeText} onClick={() => s.setLargeText(false)}>{t('set.a11y.sizeStd')}</button>
            <button type="button" className={`nv-seg__opt${s.largeText ? ' is-active' : ''}`} aria-pressed={s.largeText} onClick={() => s.setLargeText(true)}>{t('set.a11y.sizeLarge')}</button></span></Row>
          <Row label={t('set.a11y.motion')}><Switch.Root className={`nv-switch${s.reduceMotion ? ' is-on' : ''}`} checked={s.reduceMotion} onCheckedChange={s.setReduceMotion} aria-label={t('set.a11y.motion')}><Switch.Thumb /></Switch.Root></Row>
        </section>
      </div>
    </main>);
}
