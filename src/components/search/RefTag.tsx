import { Link } from 'react-router-dom';
import { Icon } from '../ui/Icon';
import { useT } from '../../i18n/t';
import { tpl } from '../common/tpl';

export function RefTag({ unit, n, total, to }: { unit: string; n: number; total?: number; to: string }) {
  const t = useT();
  if (unit === 'record') return null;
  const key = unit === 'slide' ? 'ref.slide' : unit === 'section' ? 'ref.section' : 'ref.page';
  return <Link className="nv-ref" to={to}><Icon name={unit === 'slide' ? 'Presentation' : 'FileText'} />
    {tpl(t(key), { n: <span className="nv-ref__num">{n}</span> })}
    {total ? <span className="nv-ref__of">{t('ref.of', { total })}</span> : null}</Link>;
}
