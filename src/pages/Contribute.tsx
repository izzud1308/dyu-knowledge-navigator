// Contribution wizard (UI_SPEC.md §9; P0-08). Everything runs in this browser: extraction (pdf.js), suggestions
// (dictionary aliases, shared course concepts), duplicate check (semantic vectors when the model is ready, otherwise a
// labelled TF-IDF placeholder) and the submission record. License and access are never suggested or preselected.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import * as Checkbox from '@radix-ui/react-checkbox';
import { create } from 'zustand';
import { Icon } from '../components/ui/Icon';
import { useT } from '../i18n/t';
import { useSettings } from '../store/settings';
import { useData } from '../data/store';
import { DUP_SEMANTIC } from '../search/config';
import { useModel, embedRaw, consentAndStart } from '../search/model';
import { useSubmissions, type Submission } from '../store/submissions';
import { extractFile, ExtractError, type Extracted } from '../contribute/extract';
import { suggest, examWords } from '../contribute/suggest';
import { tokenize } from '../search/core.mjs';
import { documentSegments, pageText, suggestConcepts } from '../ai/semantic.mjs';
import { loadConceptVectors } from '../ai/conceptVectors';
import { CONCEPT_FLOOR, CONCEPT_MARGIN, CONCEPT_K } from '../ai/config';

type Lic = 'ccby' | 'ccbync' | 'internal' | 'private';
const LIC: Record<Lic, { id: string; access: string }> = { ccby: { id: 'CC-BY-4.0', access: 'public' }, ccbync: { id: 'CC-BY-NC-4.0', access: 'public' }, internal: { id: 'DYU-INTERNAL', access: 'dyu_internal' }, private: { id: 'ALL-RIGHTS-RESERVED', access: 'private' } };
type Draft = {
  file: Extracted | null; concepts: Record<string, 'pencil' | 'ink' | 'rejected'>; course: string | null; courseConfirmed: boolean;
  type: string; lang: string; title: string; titleEdited: boolean; semester: string; desc: string; license: Lic | null; name: string;
  att: [boolean, boolean, boolean]; similar: Submission['similar'] | null; submittedId: string | null;
  // concept suggestions by meaning (D-78): null until computed; made only when the semantic model is ready
  meaning: NonNullable<Submission['ai']['meaning']> | null; meaningBusy: boolean;
};
const empty = (): Draft => ({ file: null, concepts: {}, course: null, courseConfirmed: false, type: 'note', lang: 'zh-Hant', title: '', titleEdited: false, semester: '', desc: '', license: null, name: '', att: [false, false, false], similar: null, meaning: null, meaningBusy: false, submittedId: null });
const useDraft = create<Draft & { set: (p: Partial<Draft>) => void; clear: () => void }>((set) => ({ ...empty(), set: (p) => set(p), clear: () => set(empty()) }));

function cosineTfIdf(a: string, b: string, idf: (t: string) => number) {
  const vec = (s: string) => { const m = new Map<string, number>(); for (const t of tokenize(s)) m.set(t, (m.get(t) || 0) + idf(t)); return m; };
  const x = vec(a), y = vec(b); let dot = 0, nx = 0, ny = 0;
  for (const [k, v] of x) { nx += v * v; const w = y.get(k); if (w) dot += v * w; }
  for (const v of y.values()) ny += v * v;
  return nx && ny ? dot / Math.sqrt(nx * ny) : 0;
}

// Title suggestion: a Markdown page title if there is one; otherwise the longest of the first three lines (a PDF's first
// line is often a section label such as 「為什麼要做」, and the note's title follows it)
const suggestTitle = (ex: Extracted) => ex.pages[0]?.title && ex.kind !== 'pdf' ? ex.pages[0].title
  : (ex.pages[0]?.text.split('\n').slice(0, 3).sort((a, b) => b.length - a.length)[0] || '').slice(0, 60);

export default function ContributePage() {
  const t = useT(); const nav = useNavigate();
  const { step: stepParam = '1' } = useParams();
  const step = Math.min(6, Math.max(1, Number(stepParam) || 1));
  const ui = useSettings((s) => s.ui); const persona = useSettings((s) => s.persona);
  const d = useData(); const engine = d.engine;
  const dr = useDraft(); const set = dr.set;
  const addSub = useSubmissions((s) => s.add);
  const modelStatus = useModel((s) => s.status); const modelReady = modelStatus === 'ready';
  const [busy, setBusy] = useState(false); const [err, setErr] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const simRef = useRef<() => void>(() => {});
  useEffect(() => { if (step === 6) simRef.current(); });
  const K = engine?.meta.conceptById || {};
  const ai = useMemo(() => (engine && dr.file ? suggest(engine, dr.file.pages, d.courseConcepts) : null), [engine, dr.file, d.courseConcepts]);
  // Concept suggestions by meaning (D-78): the pages are split into paragraph-sized segments (the unit the floor was
  // calibrated on), each embedded once in the worker (one text per call) and compared with the shipped concept vectors;
  // floor and margin from src/ai/config.ts. Only suggestions: the contributor decides.
  useEffect(() => {
    const file = dr.file;
    if (step !== 3 || !modelReady || !file || dr.meaning || dr.meaningBusy) return;
    set({ meaningBusy: true });
    void (async () => {
      const cv = await loadConceptVectors(); const segs = documentSegments(file.pages); const pages = [];
      for (const [i, sg] of segs.entries()) { const vec = cv && (await embedRaw(pageText(dr.title, { title: sg.page.title, text: sg.text }))); if (!vec) break; pages.push({ id: `${sg.page.number}-${i}`, unit: 'page', number: sg.page.number, vec }); }
      const cur = useDraft.getState(); if (cur.file !== file) return;
      if (!cv || !segs.length || pages.length !== segs.length) { set({ meaningBusy: false, meaning: [] }); return; }
      const meaning = suggestConcepts(pages, cv, { floor: CONCEPT_FLOOR, margin: CONCEPT_MARGIN, k: CONCEPT_K }).map((c) => ({ id: c.id, score: c.score, page: c.at.number }));
      const added = Object.fromEntries(meaning.filter((c) => !(c.id in cur.concepts)).map((c) => [c.id, 'pencil' as const]));
      set({ meaning, meaningBusy: false, concepts: { ...cur.concepts, ...added } });
    })();
  }, [step, modelReady, dr.file]); // eslint-disable-line react-hooks/exhaustive-deps
  const conceptList = useMemo(() => {
    const m = new Map<string, { id: string; count?: number; score?: number; page?: number }>();
    for (const c of ai?.concepts || []) m.set(c.id, { id: c.id, count: c.count });
    for (const c of dr.meaning || []) m.set(c.id, { ...(m.get(c.id) || { id: c.id }), score: c.score, page: c.page });
    return [...m.values()];
  }, [ai, dr.meaning]);
  const semesters = useMemo(() => [...new Set(['115-2', '115-1', ...d.resourceList.map((r) => r.meta.semester).filter(Boolean)])].sort().reverse() as string[], [d.resourceList]);
  useEffect(() => { if (!dr.name && persona) set({ name: t(`persona.${persona}.name`) }); }, [persona]); // eslint-disable-line react-hooks/exhaustive-deps
  if (d.status !== 'ready' || !engine) return <main id="main" className="nv-container" style={{ padding: 32 }}><div className="nv-skel" style={{ height: 240 }} /></main>;
  const go = (n: number) => nav(`/contribute/${n}`);
  if (step > 1 && !dr.file) return <main id="main" className="nv-container" style={{ padding: 32 }}><div className="nv-empty"><p className="nv-empty__title">{t('wiz.noFile')}</p><Link className="nv-btn nv-btn--primary" to="/contribute/1">{t('wiz.step.1')}</Link></div></main>;
  const nm = (x: any) => (x ? (ui === 'zh' ? x.name_zh : x.name_en) : '');

  const load = async (file: File) => {
    setErr(null); setBusy(true);
    try {
      const ex = await extractFile(file);
      const s = suggest(engine, ex.pages, d.courseConcepts);
      set({ ...empty(), name: dr.name, file: ex, concepts: Object.fromEntries(s.concepts.map((c) => [c.id, 'pencil'])), course: s.courses[0]?.id || null, type: s.type, lang: s.lang, title: suggestTitle(ex) });
    } catch (e) { setErr(e instanceof ExtractError ? t(`upload.err.${e.code}`) : String((e as Error).message)); }
    setBusy(false);
  };
  const useSample = async () => { setBusy(true); const b = await (await fetch(`${import.meta.env.BASE_URL}samples/R38.pdf`)).blob(); await load(new File([b], 'R38.pdf', { type: 'application/pdf' })); };
  const accepted = Object.entries(dr.concepts).filter(([, v]) => v === 'ink').map(([k]) => k);
  const canStep3 = accepted.length > 0 && !!dr.course && dr.courseConfirmed;
  const canStep4 = !!dr.title.trim() && !!dr.semester;
  const canStep5 = !!dr.license && dr.att.every(Boolean);
  const words = dr.file ? examWords(dr.file.pages) : [];

  const runSimilar = async () => {
    if (!dr.file || dr.similar) return;
    const out: Submission['similar'] = [];
    const chunks = d.index!.chunks.filter((c) => !c.record && engine.allowedFor(c.meta, 'P-REV'));
    for (const pg of dr.file.pages) {
      let best: Submission['similar'][number] | null = null;
      const qv = modelReady && d.pv ? await embedRaw(`passage: ${dr.title} ${pg.title}\n${pg.text}`) : null;
      for (const c of chunks) {
        const sc = qv && d.pv?.[c.id] ? d.pv[c.id].reduce((s, v, i) => s + v * qv[i], 0) : cosineTfIdf(pg.text, c.text, d.index!.idf);
        if (!best || sc > best.score) best = { chunk: c.id, rid: c.rid, ref: `${c.unit} ${c.number}`, score: sc, method: qv ? 'semantic' : 'tfidf' };
      }
      if (best) out.push({ ...best, score: Math.round(best.score * 100) / 100 });
    }
    set({ similar: out });
  };
  simRef.current = () => { void runSimilar(); };

  const submit = () => {
    if (!dr.file || !ai || !dr.license) return;
    const id = `S${Date.now().toString(36).toUpperCase()}`;
    const lic = LIC[dr.license];
    const units = dr.file.pages.map((p) => ({ unit: 'page' as const, number: p.number, title: p.title, text: p.text, captions: [] }));
    const sub: Submission = {
      id, status: 'pending', units,
      meta: { id, title_zh: dr.title.trim(), title_en: '', type: dr.type, course_id: dr.course, semester: dr.semester, lang: dr.lang, concept_ids: accepted, license_id: lic.id, access: lic.access,
        provenance: 'original_demo', representation: 'full_text', external_ai_ok: false, ingest_allowed: true, author_display: `${dr.name} / ${dr.name}`, contributor_id: persona,
        submission_status: 'pending_review', synthetic_banner: false, description: dr.desc.trim() || undefined, unit_total: units.length },
      ai: dr.meaning?.length ? { ...ai, meaning: dr.meaning } : ai, attestations: { original_work: dr.att[0], no_exam_content: dr.att[1], no_personal_data: dr.att[2], agreed_policy_version: 'demo-1' },
      flags: words.length ? ['exam_keywords'] : [], similar: dr.similar || [], source: { kind: dr.file.kind, name: dr.file.name }, createdAt: new Date().toISOString(),
    };
    addSub(sub); set({ submittedId: id }); nav('/contribute/done');
  };

  const steps = [1, 2, 3, 4, 5, 6];
  const next: Record<number, { label: string; ok: boolean; why?: string; act: () => void }> = {
    1: { label: t('upload.extract'), ok: !!dr.file, why: t('wiz.noFile'), act: () => go(2) },
    2: { label: t('nav.next'), ok: !!dr.file, act: () => go(3) },
    3: { label: t('wiz.confirmContinue'), ok: canStep3, why: t('wiz.needConcept'), act: () => go(4) },
    4: { label: t('nav.next'), ok: canStep4, why: t('wiz.needTitle'), act: () => go(5) },
    5: { label: t('license.next'), ok: canStep5, why: !dr.license ? t('wiz.needLicense') : t('attest.required'), act: () => go(6) },
    6: { label: t('wiz.submit'), ok: true, act: submit },
  };
  const licParts = (k: Lic) => t(`license.${k}`).split(/・| · /);
  const preview = dr.file?.pages.map((p) => p.text).join('\n\n').slice(0, 600);

  return (
    <main id="main" className="nv-container" style={{ padding: '24px var(--space-8) 64px' }}>
      <div className="flex flex-wrap items-center gap-3"><h1 className="display-m" style={{ margin: 0 }}>{t('contrib.title')}</h1><span className="nv-badge nv-badge--simulated"><Icon name="Plug" size={14} />{t('contrib.simBadge')}</span></div>
      <p className="body" style={{ margin: '6px 0 20px', color: 'var(--text-secondary)', maxWidth: 720 }}>{t('contrib.lead')}</p>
      <div className="nv-wizard">
        <nav className="nv-wizard__steps" aria-label={t('contrib.stepOf', { n: step })}>
          <p className="body-s nv-wizard__stepof">{t('contrib.stepOf', { n: step })}</p>
          <ol className="nv-steps">{steps.map((n) => <li key={n} className={`nv-step${n === step ? ' is-current' : n < step ? ' is-done' : ''}`} aria-current={n === step ? 'step' : undefined}>
            <span className="nv-step__num">{n < step ? <Icon name="Check" size={14} /> : n}</span><span className="nv-step__title">{t(`wiz.step.${n}`)}</span></li>)}</ol>
        </nav>
        <section className="nv-wizard__body">
          <h2 className="title-l" style={{ margin: '0 0 12px' }}>{t(`wiz.step.${step}`)}</h2>
          {step === 1 && <>
            <div className="nv-panel flex flex-col items-center justify-center gap-3" style={{ padding: 32, borderStyle: 'dashed', textAlign: 'center' }}
              onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) void load(f); }}>
              <Icon name="Upload" size={20} />
              <button type="button" className="nv-btn nv-btn--secondary" onClick={() => fileInput.current?.click()}>{t('upload.drop')}</button>
              <input ref={fileInput} type="file" accept=".pdf,.md,.txt" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) void load(f); }} />
              <p className="body-s" style={{ margin: 0, color: 'var(--text-secondary)' }}>{t('upload.limits')}</p>
              <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" onClick={useSample} disabled={busy}>{t('upload.sample')}</button>
            </div>
            {busy && <p className="body-s" role="status">{t('wiz.extracting')}</p>}
            {err && <div className="nv-banner nv-banner--error" role="alert" style={{ marginTop: 12 }}>{err}</div>}
            {dr.file && <p className="body" style={{ marginTop: 12 }}><Icon name="FileText" /> {dr.file.name} · {t(dr.file.kind === 'pdf' ? 'extract.summaryNoMath' : 'extract.summary', { p: dr.file.pages.length, w: dr.file.chars, m: dr.file.math })}</p>}
          </>}
          {step === 2 && dr.file && <>
            <p className="body">{t(dr.file.kind === 'pdf' ? 'extract.summaryNoMath' : 'extract.summary', { p: dr.file.pages.length, w: dr.file.chars, m: dr.file.math })}</p>
            {dr.file.kind === 'pdf' && dr.file.math > 0 && <div className="nv-banner nv-banner--info" style={{ marginBottom: 12 }}><Icon name="Info" />{t('extract.mathWarning')}</div>}
            {dr.file.pages.map((p) => <article key={p.number} className="nv-panel" style={{ padding: 16, marginBottom: 10 }}>
              <p className="body-s" style={{ margin: '0 0 6px', color: 'var(--text-secondary)' }}>{t('extract.pageNote', { i: p.number, p: dr.file!.pages.length })}</p>
              <pre className="body-s" tabIndex={0} style={{ whiteSpace: 'pre-wrap', margin: 0, fontFamily: 'var(--font-sans)', maxHeight: 220, overflow: 'auto' }}>{p.text}</pre></article>)}
          </>}
          {step === 3 && ai && <>
            <p className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('suggest.licenseLater')}</p>
            <div className="flex items-center justify-between"><p className="title-s" style={{ margin: '12px 0 6px' }}>{t('suggest.concepts')}</p>
              <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" onClick={() => set({ concepts: Object.fromEntries(Object.entries(dr.concepts).map(([k, v]) => [k, v === 'rejected' ? v : 'ink'])) })}>{t('suggest.acceptAll')}</button></div>
            <div className="flex flex-wrap gap-2">{conceptList.filter((c) => dr.concepts[c.id] !== 'rejected').map((c) => (
              <span key={c.id} className={`nv-sugg ${dr.concepts[c.id] === 'ink' ? 'nv-sugg--ink' : 'nv-sugg--pencil'}`}>
                {dr.concepts[c.id] === 'ink' && <Icon name="Check" size={14} />}<b>{ui === 'zh' ? K[c.id].label_zh : K[c.id].label_en}</b>
                {c.count !== undefined && <span className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('suggest.aliasCount', { n: c.count })}</span>}
                {c.score !== undefined && <span className="body-s nv-sugg__meaning">{t('suggest.meaning', { p: c.page ?? 1, score: c.score.toFixed(2) })}</span>}
                {dr.concepts[c.id] !== 'ink' && <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" aria-label={t('suggest.accept', { concept: ui === 'zh' ? K[c.id].label_zh : K[c.id].label_en })} onClick={() => set({ concepts: { ...dr.concepts, [c.id]: 'ink' } })}><Icon name="Check" size={14} /></button>}
                <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" aria-label={t('suggest.reject')} onClick={() => set({ concepts: { ...dr.concepts, [c.id]: 'rejected' } })}><Icon name="X" size={14} /></button></span>))}</div>
            <p className="body-s" role="status" style={{ margin: '8px 0 0', color: 'var(--text-secondary)' }}>
              {modelReady ? (dr.meaningBusy ? t('suggest.meaning.busy') : dr.meaning && !dr.meaning.length ? t('suggest.meaning.none') : dr.meaning ? t('suggest.meaning.note') : null)
                : modelStatus === 'loading' || modelStatus === 'preparing' ? t('suggest.meaning.loading')
                : modelStatus === 'failed' ? t('suggest.meaning.failed')
                : <>{t('suggest.meaning.off')} <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" onClick={() => consentAndStart()}>{t('state.weak.semOn')}</button></>}
            </p>
            <p className="title-s" style={{ margin: '18px 0 6px' }}>{t('suggest.course')}</p>
            <div role="radiogroup" aria-label={t('suggest.course')}>{ai.courses.map((c) => { const co = engine.meta.courseById[c.id]; return (
              <label key={c.id} className={`nv-sugg ${dr.course === c.id && dr.courseConfirmed ? 'nv-sugg--ink' : 'nv-sugg--pencil'} flex items-center gap-2`} style={{ marginBottom: 6, cursor: 'pointer' }}>
                <input type="radio" className="nv-radio" name="course" checked={dr.course === c.id && dr.courseConfirmed} onChange={() => set({ course: c.id, courseConfirmed: true })} />
                <b>{nm(co)}</b><span className="body-s">{nm(engine.meta.unitById[co.unit_id])} · {t('suggest.courseShared', { n: c.shared })}</span></label>); })}
              <select className="nv-input max-w-full" aria-label={t('suggest.searchCourse')} value={ai.courses.some((c) => c.id === dr.course) ? '' : dr.course || ''} onChange={(e) => e.target.value && set({ course: e.target.value, courseConfirmed: true })} style={{ marginTop: 4 }}>
                <option value="">{t('suggest.searchCourse')}</option>{engine.atlas.courses.map((c: any) => <option key={c.id} value={c.id}>{nm(c)}</option>)}</select></div>
            <div className="flex flex-wrap gap-4" style={{ marginTop: 16 }}>
              <div className="nv-field"><span className="nv-field__label">{t('suggest.type')}</span><select className="nv-input nv-field--ai" aria-label={t('suggest.type')} value={dr.type} onChange={(e) => set({ type: e.target.value })}>{['note', 'slides', 'exercises', 'study_guide', 'lab'].map((x) => <option key={x} value={x}>{t(`type.${x}`) !== `type.${x}` ? t(`type.${x}`) : x}</option>)}</select><span className="nv-field__hint">{t('suggest.illustrative')}</span></div>
              <div className="nv-field"><span className="nv-field__label">{t('suggest.lang')}</span><select className="nv-input nv-field--ai" aria-label={t('suggest.lang')} value={dr.lang} onChange={(e) => set({ lang: e.target.value })}><option value="zh-Hant">{t('lang.content.zh')}</option><option value="en">{t('lang.content.en')}</option><option value="mixed">{t('lang.content.mixed')}</option></select><span className="nv-field__hint">{t('suggest.langBasis')}：{t('suggest.langPct', { pct: ai.zhPct })}</span></div>
            </div>
          </>}
          {step === 4 && <div className="flex flex-col gap-4">
            <label className="nv-field"><span className="nv-field__label">{t('confirm.title')}</span><input className={`nv-input${dr.titleEdited ? '' : ' nv-field--ai'}`} value={dr.title} onChange={(e) => set({ title: e.target.value, titleEdited: true })} /></label>
            <label className="nv-field"><span className="nv-field__label">{t('confirm.semester')}</span><select className="nv-input" value={dr.semester} onChange={(e) => set({ semester: e.target.value })}><option value="">—</option>{semesters.map((s) => <option key={s} value={s}>{s}</option>)}</select></label>
            <label className="nv-field"><span className="nv-field__label">{t('confirm.desc')}</span><textarea className="nv-input" rows={3} value={dr.desc} onChange={(e) => set({ desc: e.target.value })} /></label>
          </div>}
          {step === 5 && <>
            <p className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('license.note')}</p>
            <div role="radiogroup" aria-label={t('license.title')} className="grid gap-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
              {(['ccby', 'ccbync', 'internal', 'private'] as Lic[]).map((k) => { const [name, what, who] = licParts(k); return (
                <label key={k} className="nv-panel" style={{ padding: 14, cursor: 'pointer', borderColor: dr.license === k ? 'var(--brand)' : undefined, background: dr.license === k ? 'var(--bg-selected)' : undefined }}>
                  <span className="flex items-center gap-2"><input type="radio" className="nv-radio" name="lic" checked={dr.license === k} onChange={() => set({ license: k })} /><b>{name}</b></span>
                  <span className="body-s" style={{ display: 'block', marginTop: 4 }}>{what}</span><span className="body-s" style={{ display: 'block', color: 'var(--text-tertiary)' }}>{who}</span></label>); })}
            </div>
            <label className="nv-field" style={{ marginTop: 16 }}><span className="nv-field__label">{t('license.displayName')}</span><input className="nv-input" value={dr.name} onChange={(e) => set({ name: e.target.value })} /><span className="nv-field__hint">{t('license.displayNameHint')}</span></label>
            <p className="title-s" style={{ margin: '16px 0 6px' }}>{t('attest.title')}</p>
            {[0, 1, 2].map((i) => <label key={i} className="flex items-start gap-2 body" style={{ marginBottom: 8, cursor: 'pointer' }}>
              <Checkbox.Root className={`nv-check${dr.att[i] ? ' is-checked' : ''}`} checked={dr.att[i]} onCheckedChange={(v) => { const a = [...dr.att] as Draft['att']; a[i] = v === true; set({ att: a }); }} aria-label={t(`attest.${i + 1}`)} data-checked={dr.att[i] || undefined}>
                <Checkbox.Indicator><Icon name="Check" size={14} /></Checkbox.Indicator></Checkbox.Root><span>{t(`attest.${i + 1}`)}</span></label>)}
            <p className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('license.withdraw')}</p>
            <p className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('license.externalAI')}</p>
          </>}
          {step === 6 && <>
            <p className="title-s" style={{ margin: '0 0 6px' }}>{t('dup.title')}</p>
            {!dr.similar ? <div className="nv-skel" style={{ height: 80 }} /> : <div className="nv-panel" style={{ overflowX: 'auto' }}><table className="nv-table" style={{ width: '100%' }}>
              <thead><tr><th>{t('review.similar.passage')}</th><th>{t('review.similar.where')}</th><th>{t('review.similar.score')}</th><th>{t('review.similar.verdict')}</th></tr></thead>
              <tbody>{dr.similar.map((s, i) => <tr key={i}><td lang="zh-Hant">{d.resources[s.rid]?.meta.title_zh}</td><td>{t(s.ref.startsWith('slide') ? 'ref.slide' : 'ref.page', { n: s.ref.split(' ')[1] })}</td><td className="nv-num">{s.score.toFixed(2)}</td><td>{s.score >= (s.method === 'semantic' ? DUP_SEMANTIC : 0.92) ? <span className="nv-badge nv-badge--restricted">{t('dup.flag')}</span> : t('dup.ok')}</td></tr>)}</tbody></table></div>}
            <p className="body-s" style={{ color: 'var(--text-tertiary)' }}>{dr.similar?.[0]?.method === 'semantic' ? t('dup.semantic') : t('review.similar.placeholder')}</p>
            <p className="body" style={{ margin: '12px 0' }}>{words.length ? <span className="nv-badge nv-badge--restricted"><Icon name="Flag" size={14} />{t('flag.exam', { words: words.join('、') })}</span> : t('flag.none')}</p>
          </>}
          <div className="flex flex-wrap items-center gap-3" style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border-hairline)' }}>
            {step > 1 && <button type="button" className="nv-btn nv-btn--secondary" onClick={() => go(step - 1)}>{t('nav.back')}</button>}
            <button type="button" className="nv-btn nv-btn--primary" disabled={!next[step].ok} onClick={next[step].act}>{next[step].label}</button>
            {!next[step].ok && next[step].why && <span className="body-s" style={{ color: 'var(--text-secondary)' }}>{next[step].why}</span>}
          </div>
        </section>
        <aside className="nv-wizard__side">
          {step >= 3 && dr.file ? <section className="nv-panel" style={{ padding: 16 }}>
            <p className="title-s" style={{ margin: '0 0 8px' }}>{step >= 5 ? t('wiz.summary') : t('extract.pageNote', { i: 1, p: dr.file.pages.length })}</p>
            {step >= 5 ? <dl className="nv-viewer__dl">
              <dt>{t('confirm.title')}</dt><dd>{dr.title}</dd><dt>{t('viewer.field.course')}</dt><dd>{nm(engine.meta.courseById[dr.course || ''])}</dd>
              <dt>{t('confirm.semester')}</dt><dd>{dr.semester}</dd><dt>{t('suggest.concepts')}</dt><dd>{accepted.map((k) => (ui === 'zh' ? K[k].label_zh : K[k].label_en)).join(ui === 'zh' ? '、' : ', ')}</dd>
              <dt>{t('viewer.field.license')}</dt><dd>{dr.license ? licParts(dr.license)[0] : '—'}</dd></dl>
              : <p className="body-s" style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{preview}</p>}
          </section> : <p className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('suggest.privacy')}</p>}
        </aside>
      </div>
    </main>);
}

export function ContributeDone() {
  const t = useT(); const id = useDraft((s) => s.submittedId); const clear = useDraft((s) => s.clear);
  const sub = useSubmissions((s) => s.items.find((x) => x.id === id));
  const [a, b, c] = t('done.timeline').split(' → ');
  const status = sub?.status === 'approved' ? 2 : 1;
  return (
    <main id="main" className="nv-container" style={{ padding: '40px var(--space-8)', maxWidth: 720 }}>
      <h1 className="display-m" style={{ margin: 0 }}>{t('done.title')}</h1>
      {sub && <p className="title-m" lang="zh-Hant">{sub.meta.title_zh}</p>}
      <ol className="nv-steps" style={{ margin: '16px 0' }}>{[a, b, c].map((x, i) => <li key={x} className={`nv-step${i === status ? ' is-current' : i < status ? ' is-done' : ''}`}><span className="nv-step__num">{i < status ? <Icon name="Check" size={14} /> : i + 1}</span><span className="nv-step__title">{x}</span></li>)}</ol>
      <div className="flex gap-2"><Link className="nv-btn nv-btn--primary" to="/me/submissions" onClick={clear}>{t('done.toMySpace')}</Link><Link className="nv-btn nv-btn--secondary" to="/search" onClick={clear}>{t('done.toSearch')}</Link></div>
    </main>);
}
