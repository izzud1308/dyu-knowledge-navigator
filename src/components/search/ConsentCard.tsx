// D-71: asks before the first semantic-model download (about 135 MB; about 1 GB of memory once loaded).
import { useSyncExternalStore } from 'react';
import { Icon } from '../ui/Icon';
import { useT } from '../../i18n/t';
import { useModel, consentAndStart } from '../../search/model';

// "Not now" lasts for this visit; Settings can still turn it on. Shared, so the weak-result note on Search can take
// over the offer once the card is dismissed (P0-3) instead of showing two offers at once.
let dismissed = false; const listeners = new Set<() => void>();
const dismiss = () => { dismissed = true; listeners.forEach((f) => f()); };
export const useConsentDismissed = () => useSyncExternalStore((f) => { listeners.add(f); return () => { listeners.delete(f); }; }, () => dismissed);
export function ConsentCard({ compact = false }: { compact?: boolean }) {
  const t = useT();
  const status = useModel((s) => s.status);
  const hidden = useConsentDismissed();
  if (status !== 'consent' || hidden) return null;
  return (
    <div className="nv-banner nv-banner--semantic" role="region" aria-label={t('sem.consent.title')} style={{ alignItems: 'flex-start' }}>
      <Icon name="Info" />
      <div style={{ flex: 1 }}>
        <p className="title-s" style={{ margin: 0 }}>{t('sem.consent.title')}</p>
        {!compact && <p className="body-s" style={{ margin: '4px 0 0' }}>{t('sem.consent.body')}</p>}
        <div className="flex flex-wrap gap-2" style={{ marginTop: 10 }}>
          <button type="button" className="nv-btn nv-btn--primary nv-btn--sm" onClick={consentAndStart}>{t('sem.consent.accept')}</button>
          <button type="button" className="nv-btn nv-btn--ghost nv-btn--sm" onClick={dismiss}>{t('sem.consent.later')}</button>
        </div>
      </div>
    </div>);
}
