// My Space (UI_SPEC.md §11; P1-04, P1-05): collections with an optional due date and to-dos (D-25), search history and
// the user's submissions with their review status. Everything stays in this browser.
import { useState } from 'react';
import { Link, NavLink, useNavigate, useParams } from 'react-router-dom';
import { Icon, TYPE_ICON } from '../components/ui/Icon';
import { useT } from '../i18n/t';
import { useSettings } from '../store/settings';
import { useData } from '../data/store';
import { useCollections } from '../store/collections';
import { useSubmissions } from '../store/submissions';
import { RefTag } from '../components/search/RefTag';
import { LicenseBadge } from '../components/common/Badges';

const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

export default function MySpace() {
  const t = useT(); const ui = useSettings((s) => s.ui); const persona = useSettings((s) => s.persona); const navTo = useNavigate();
  const { section = 'collections', id } = useParams();
  const d = useData(); const engine = d.engine;
  const c = useCollections();
  const allSubs = useSubmissions((s) => s.items);
  const subs = allSubs.filter((x) => x.meta.contributor_id === persona && !x.seed);
  const withdraw = useSubmissions((s) => s.withdraw);
  const [noteEdit, setNoteEdit] = useState<string | null>(null); const [noteText, setNoteText] = useState('');
  const [todo, setTodo] = useState('');
  const [editing, setEditing] = useState<'name' | 'due' | null>(null); const [draft, setDraft] = useState('');
  const name = (x: { nameKey?: string; name?: string }) => (x.nameKey ? t(x.nameKey) : x.name || t('me.newName'));
  // close an open editor when another collection is opened
  const [openId, setOpenId] = useState<string | undefined>(id);
  if (openId !== id) { setOpenId(id); setEditing(null); }
  const open = section === 'collections' ? c.collections.find((x) => x.id === id) || c.collections[0] : undefined;
  const nm = (x: any) => (x ? (ui === 'zh' ? x.name_zh : x.name_en) : '');
  const steps = t('me.sub.status').split(/／| \/ /);

  const subCard = (s: (typeof subs)[number]) => {
    const st = s.status === 'approved' ? 2 : s.status === 'rejected' ? 3 : 1;
    return (
      <div key={s.id} className="nv-panel" style={{ padding: 14, marginBottom: 10 }}>
        <b className="body" lang="zh-Hant">{s.meta.title_zh}</b>
        <p className="body-s flex flex-wrap items-center gap-2" style={{ margin: '4px 0 8px', color: 'var(--text-secondary)' }}>{nm(engine?.meta.courseById[s.meta.course_id])} <LicenseBadge id={s.meta.license_id} /></p>
        <ol className="flex flex-wrap items-center gap-2 body-s" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {(st === 3 ? [steps[0], steps[3]] : steps.slice(0, 3)).map((x, i) => { const done = st === 3 ? true : i < st; const cur = st !== 3 && i === st; return (
            <li key={x} className="flex items-center gap-1" style={{ color: cur ? 'var(--text-primary)' : done ? 'var(--jade-800)' : 'var(--text-tertiary)', fontWeight: cur ? 600 : 400 }}>{done ? <Icon name="Check" size={14} /> : cur ? '●' : '○'} {x}{i < (st === 3 ? 1 : 2) && <span style={{ color: 'var(--text-tertiary)' }}> →</span>}</li>); })}
        </ol>
        {s.status === 'rejected' && s.reason && <p className="nv-banner nv-banner--restricted" style={{ marginTop: 8 }}>{t('review.rejectReason')}: {s.reason}</p>}
        {s.status === 'approved' && <Link className="nv-link body-s" to={`/r/${s.id}`}>{t('viewer.tab.info')}</Link>}
        {s.status === 'pending' && <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" style={{ marginTop: 8 }} onClick={() => withdraw(s.id)}>{t('me.sub.withdraw')}</button>}
      </div>);
  };

  return (
    <main id="main" className="nv-container nv-myspace" style={{ padding: '24px var(--space-8) 56px' }}>
      <nav aria-label={t('me.title')}>
        <p className="title-m" style={{ margin: '0 0 10px' }}>{t('me.title')}</p>
        <p className="title-s" style={{ margin: '8px 0 4px', color: 'var(--text-secondary)' }}>{t('me.collections')}</p>
        {c.collections.map((x) => <NavLink key={x.id} to={`/me/collections/${x.id}`} className={() => `nv-miller__item${open?.id === x.id ? ' is-selected' : ''}`}>
          <span>{name(x)}</span><span className="body-s" style={{ color: x.due && x.due < today() ? 'var(--rust-700)' : 'var(--text-tertiary)' }}>{x.due ? t('me.due', { date: x.due }) : t('me.items', { n: x.items.length })}</span></NavLink>)}
        <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" onClick={() => { const nid = c.add(t('me.newName')); navTo(`/me/collections/${nid}`); }}><Icon name="Plus" />{t('me.newCollection')}</button>
        <NavLink to="/me/history" className={({ isActive }) => `nv-miller__item${isActive ? ' is-selected' : ''}`} style={{ marginTop: 10 }}>{t('me.history')}</NavLink>
        <NavLink to="/me/submissions" className={({ isActive }) => `nv-miller__item${isActive ? ' is-selected' : ''}`}>{t('me.submissions')} <span className="body-s">{subs.length}</span></NavLink>
        <p className="body-s" style={{ marginTop: 12, color: 'var(--text-tertiary)' }}>{t('me.localNote')}</p>
      </nav>

      <section style={{ minWidth: 0 }}>
        {section === 'collections' && (!open ? <div className="nv-empty"><p className="nv-empty__title">{t('me.empty')}</p><Link className="nv-btn nv-btn--primary" to="/search">{t('me.emptyAction')}</Link></div> : (<>
          {editing === 'name' ? <form className="flex flex-wrap items-center gap-2" onSubmit={(e) => { e.preventDefault(); if (draft.trim()) c.rename(open.id, draft.trim()); setEditing(null); }}>
            <input className="nv-input" style={{ flex: '1 1 260px', maxWidth: 420 }} value={draft} onChange={(e) => setDraft(e.target.value)} aria-label={t('me.name')} autoFocus />
            <button type="submit" className="nv-btn nv-btn--primary nv-btn--sm">{t('action.save')}</button><button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" onClick={() => setEditing(null)}>{t('action.cancel')}</button></form>
            : <h1 className="display-m" style={{ margin: 0 }}>{name(open)}</h1>}
          {editing === 'due' && <form className="flex flex-wrap items-center gap-2" style={{ marginTop: 8 }} onSubmit={(e) => { e.preventDefault(); c.setDue(open.id, draft || null); setEditing(null); }}>
            <input type="date" className="nv-input" value={draft} onChange={(e) => setDraft(e.target.value)} aria-label={t('me.changeDue')} autoFocus />
            <button type="submit" className="nv-btn nv-btn--primary nv-btn--sm">{t('action.save')}</button>
            {open.due && <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" onClick={() => { c.setDue(open.id, null); setEditing(null); }}>{t('me.clearDue')}</button>}
            <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" onClick={() => setEditing(null)}>{t('action.cancel')}</button></form>}
          <p className="body-s flex flex-wrap items-center gap-3" style={{ margin: '6px 0 16px', color: 'var(--text-secondary)' }}>
            {open.due && <span style={{ color: open.due < today() ? 'var(--rust-700)' : undefined }}><Icon name="Calendar" size={14} /> {t('me.due', { date: open.due })}{open.due < today() ? ` · ${t('me.overdue')}` : ''}</span>}
            {!open.due && <span>{t('me.noDue')}</span>}<span>{t('me.items', { n: open.items.length })}</span><span><Icon name="Lock" size={14} /> {t('me.private')}</span>
            {!editing && <span className="flex gap-1"><button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" onClick={() => { setDraft(name(open)); setEditing('name'); }}><Icon name="PenLine" />{t('me.edit')}</button>
              <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" onClick={() => { setDraft(open.due || ''); setEditing('due'); }}><Icon name="Calendar" />{t('me.changeDue')}</button></span>}</p>
          {(open.todos.length > 0 || open.due) && <section className="nv-panel" style={{ padding: 16, marginBottom: 16 }}>
            <p className="title-s" style={{ margin: '0 0 8px' }}>{t('me.todo')} <span className="body-s" style={{ color: 'var(--text-secondary)' }}>{open.todos.filter((x) => x.done).length} / {open.todos.length}</span></p>
            <div style={{ height: 4, background: 'var(--ink-100)', borderRadius: 2, marginBottom: 8 }}><div style={{ height: 4, borderRadius: 2, background: 'var(--action)', width: `${open.todos.length ? (100 * open.todos.filter((x) => x.done).length) / open.todos.length : 0}%` }} /></div>
            {open.todos.map((x) => <label key={x.id} className="flex items-center gap-2 body" style={{ padding: '4px 0', cursor: 'pointer', color: x.done ? 'var(--text-tertiary)' : undefined, textDecoration: x.done ? 'line-through' : undefined }}>
              <input type="checkbox" checked={x.done} onChange={() => c.toggleTodo(open.id, x.id)} />{x.text.startsWith('me.') ? t(x.text) : x.text}</label>)}
            <form className="flex gap-2" style={{ marginTop: 6 }} onSubmit={(e) => { e.preventDefault(); if (todo.trim()) { c.addTodo(open.id, todo.trim()); setTodo(''); } }}>
              <input className="nv-input" style={{ flex: 1, minWidth: 0 }} value={todo} onChange={(e) => setTodo(e.target.value)} aria-label={t('me.addTodo')} placeholder={t('me.addTodo')} /><button type="submit" className="nv-btn nv-btn--secondary nv-btn--sm"><Icon name="Plus" />{t('me.addTodo')}</button></form>
          </section>}
          <section className="nv-panel">
            <p className="title-s" style={{ margin: 0, padding: '12px 16px' }}>{t('me.saved')}</p>
            {open.items.length === 0 && <p className="body" style={{ padding: '0 16px 16px' }}>{t('me.collectionEmpty')}</p>}
            {open.items.map((it) => { const r = d.resources[it.rid]; if (!r || !engine) return null; const allowed = engine.allowedFor(r.meta, persona); const k = `${it.rid}-${it.number}`; return (
              <div key={k} style={{ padding: '12px 16px', borderTop: '1px solid var(--border-hairline)' }}>
                <div className="flex items-start gap-2"><Icon name={TYPE_ICON[r.meta.type] || 'FileText'} /><Link className="title-s" style={{ flex: 1 }} to={`/r/${it.rid}?p=${it.number}`} lang="zh-Hant">{r.meta.title_zh}</Link>
                  <RefTag unit={it.unit} n={it.number} to={`/r/${it.rid}?p=${it.number}`} />
                  <button type="button" className="nv-btn nv-btn--ghost nv-btn--icon nv-btn--sm" aria-label={t('me.remove')} onClick={() => c.remove(open.id, it.rid, it.number)}><Icon name="X" size={14} /></button></div>
                <p className="body-s" style={{ margin: '2px 0 6px 24px', color: 'var(--text-secondary)' }}>{nm(engine.meta.courseById[r.meta.course_id])} · {r.meta.semester}{!allowed && <> · <Icon name="Lock" size={14} /></>}</p>
                {noteEdit === k ? <form className="flex gap-2" style={{ marginLeft: 24 }} onSubmit={(e) => { e.preventDefault(); c.setNote(open.id, it.rid, it.number, noteText); setNoteEdit(null); }}>
                  <input className="nv-input" style={{ flex: 1 }} value={noteText} onChange={(e) => setNoteText(e.target.value)} aria-label={t('me.addNote')} autoFocus /><button type="submit" className="nv-btn nv-btn--secondary nv-btn--sm">{t('me.noteSave')}</button></form>
                  : it.note ? <p className="body-s" style={{ margin: '0 0 0 24px', padding: '8px 10px', background: 'var(--ink-50)', borderRadius: 'var(--radius-md)', cursor: 'text' }} onClick={() => { setNoteEdit(k); setNoteText(it.note || ''); }}>{it.note}</p>
                  : <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" style={{ marginLeft: 16 }} onClick={() => { setNoteEdit(k); setNoteText(''); }}><Icon name="PenLine" />{t('me.addNote')}</button>}
              </div>); })}
          </section>
        </>))}
        {section === 'history' && <><h1 className="display-m" style={{ margin: '0 0 16px' }}>{t('me.history')}</h1>
          {c.history.length === 0 ? <p className="body">{t('me.historyEmpty')}</p> : <div className="nv-panel">{c.history.map((h) => <Link key={h.q} to={`/search?q=${encodeURIComponent(h.q)}`} className="flex justify-between gap-3" style={{ padding: '12px 16px', borderTop: '1px solid var(--border-hairline)' }}><span className="body">{h.q}</span><span className="body-s" style={{ color: 'var(--text-tertiary)' }}>{h.at.slice(0, 10)}</span></Link>)}</div>}</>}
        {section === 'submissions' && <><h1 className="display-m" style={{ margin: '0 0 16px' }}>{t('me.submissions')}</h1>
          {subs.length === 0 ? <div className="nv-empty"><p className="nv-empty__title">{t('me.subEmpty')}</p><Link className="nv-btn nv-btn--primary" to="/contribute/1">{t('nav.contribute')}</Link></div> : subs.map(subCard)}</>}
      </section>

      <aside className="nv-myspace__side">
        {section === 'collections' && <>
          <p className="title-s" style={{ margin: '0 0 8px' }}>{t('me.submissions')}</p>
          {subs.length === 0 ? <p className="body-s">{t('me.subEmpty')}</p> : subs.slice(0, 2).map(subCard)}
          <p className="title-s" style={{ margin: '16px 0 8px' }}>{t('me.recent')}</p>
          {c.history.slice(0, 5).map((h) => <Link key={h.q} className="nv-link body-s" style={{ display: 'block', padding: '4px 0' }} to={`/search?q=${encodeURIComponent(h.q)}`}>{h.q}</Link>)}
          {c.history.length === 0 && <p className="body-s">{t('me.historyEmpty')}</p>}
        </>}
      </aside>
    </main>);
}
