import { Icon } from '../ui/Icon';
import { useT } from '../../i18n/t';

const PROV: Record<string, [string, string]> = {
  official_public: ['nv-badge--official', 'Landmark'], open_licensed: ['nv-badge--open', 'BookOpen'], original_demo: ['nv-badge--original', 'PenLine'],
  synthetic_demo: ['nv-badge--synthetic', 'FlaskConical'], simulated_integration: ['nv-badge--simulated', 'Plug'], bibliographic: ['nv-badge--open', 'Library'],
};
const ACCESS: Record<string, [string, string]> = { dyu_internal: ['nv-badge--internal', 'Building2'], course_restricted: ['nv-badge--restricted', 'Lock'], private: ['nv-badge--private', 'EyeOff'] };
export function ProvenanceBadge({ value }: { value: string }) {
  const t = useT(); const [cls, ic] = PROV[value] || ['nv-badge--original', 'Info'];
  return <span className={`nv-badge ${cls}`}><Icon name={ic} size={14} />{t(`prov.${value}`)}</span>;
}
// License ids are identifiers, shown as written (CC licenses with spaces), the same in both languages
export function LicenseBadge({ id }: { id: string }) {
  const t = useT();
  if (id === 'LINK-ONLY') return <span className="nv-badge nv-badge--license">{t('badge.linkOnly')}</span>;
  if (id === 'DYU-INTERNAL') return null; // the access badge already says it
  if (id === 'ALL-RIGHTS-RESERVED') return <span className="nv-badge nv-badge--license">{t('license.allRights')}</span>;
  return <span className="nv-badge nv-badge--license">{id.startsWith('CC') ? id.replace(/-/g, ' ').replace(/ (\d)/, ' $1').replace('CC0 1.0', 'CC0') : id}</span>;
}
export function AccessBadge({ value }: { value: string }) {
  const t = useT();
  if (value === 'public') return null;
  const [cls, ic] = ACCESS[value] || ['nv-badge--internal', 'Info'];
  return <span className={`nv-badge ${cls}`}><Icon name={ic} size={14} />{t(`access.${value}`)}</span>;
}
export function CrossLangBadge() {
  const t = useT();
  return <span className="nv-badge nv-badge--xlang"><Icon name="Languages" size={14} />{t('badge.xlang')}</span>;
}
