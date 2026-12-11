// The search mode indicator (UI_COPY.md mode.*). It describes the list on screen: 混合檢索 only when that list used
// embeddings (CLAUDE_CODE_HANDOFF.md §6). While the model downloads, the bar shows real byte progress.
import { useT } from '../../i18n/t';
import { useModel, modelPct } from '../../search/model';

export function SearchMode({ listMode, short = false }: { listMode: 'hybrid' | 'lexical' | null; short?: boolean }) {
  const t = useT();
  const m = useModel();
  if (listMode === 'hybrid') return <span className="nv-mode" role="status"><span className="nv-mode__dot" />{t(short ? 'mode.hybridShort' : 'mode.hybrid')}</span>;
  if (m.status === 'loading') {
    const pct = modelPct(m);
    return <span className="nv-mode nv-mode--loading" role="status"><span className="nv-mode__dot" />{t('mode.loading', { pct })}
      <span className="nv-mode__bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}><span style={{ width: `${pct}%` }} /></span>
      {!short && t('mode.loadingNow')}</span>;
  }
  if (m.status === 'preparing') return <span className="nv-mode nv-mode--loading" role="status"><span className="nv-mode__dot" />{t('mode.preparing')}{!short && <> · {t('mode.loadingNow')}</>}</span>;
  const key = m.status === 'failed' ? 'mode.failed' : m.status === 'off' ? 'mode.off' : 'mode.lexical';
  return <span className="nv-mode nv-mode--keyword" role="status"><span className="nv-mode__dot" />{t(key)}</span>;
}
