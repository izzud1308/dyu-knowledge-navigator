import { Link, NavLink, useLocation } from 'react-router-dom';
import * as Menu from '@radix-ui/react-dropdown-menu';
import { Icon } from '../ui/Icon';
import { useT } from '../../i18n/t';
import { useSettings } from '../../store/settings';
import { useData } from '../../data/store';
import { useSubmissions } from '../../store/submissions';

const AVATAR: Record<string, string> = { reviewer: 'nv-avatar nv-avatar--reviewer', coordinator: 'nv-avatar nv-avatar--coordinator' };
export function TopBar() {
  const t = useT(); const { ui, setUi, persona, setPersona } = useSettings();
  const personas = useData((s) => s.personaList);
  const loc = useLocation();
  const p = personas.find((x) => x.id === persona);
  const roles: string[] = p?.roles || [];
  const nav: [string, string][] = [['/search', 'nav.search'], ['/explore', 'nav.explore'], ['/contribute/1', 'nav.contribute'], ['/me/collections', 'nav.myspace']];
  if (roles.includes('reviewer')) nav.push(['/review', 'nav.review']);
  if (roles.includes('coordinator')) nav.push(['/insights', 'nav.coverage']);
  const pendingN = useSubmissions((s) => s.items.filter((x) => x.status === 'pending').length);
  const showQuick = loc.pathname !== '/' && loc.pathname !== '/search';
  const initials = p ? t(`persona.${p.id}.name`).slice(0, 1) : '';
  return (
    <header className="nv-topbar">
      <Link className="nv-wordmark" to="/"><span className="nv-seal">知</span><span className="nv-wordmark__text"><span className="nv-wordmark__zh">大葉知識導航</span><span className="nv-wordmark__en">DYU Knowledge Navigator</span></span></Link>
      <nav className="nv-nav" aria-label={t('nav.label')}>
        {nav.map(([to, k]) => <NavLink key={to} to={to} className={({ isActive }) => `nv-nav__item${isActive || (to === '/search' && loc.pathname.startsWith('/r/')) || (to === '/contribute/1' && loc.pathname.startsWith('/contribute')) || (to === '/me/collections' && loc.pathname.startsWith('/me')) || (to === '/explore' && /^\/(explore|course|concept)/.test(loc.pathname)) ? ' is-active' : ''}`}>{t(k)}{k === 'nav.review' && pendingN > 0 && <span className="nv-nav__count">{pendingN}</span>}</NavLink>)}
      </nav>
      <div className="nv-topbar__right">
        {showQuick && <Link className="nv-quicksearch" to="/search" aria-label={t('quick.label')}><Icon name="Search" /><span className="nv-quicksearch__label">{t('quick.label')}</span><kbd className="nv-kbd">{t('quick.kbd')}</kbd></Link>}
        <span className="nv-seg" role="group" aria-label={t('lang.label')}>
          <button type="button" className={`nv-seg__opt${ui === 'zh' ? ' is-active' : ''}`} aria-pressed={ui === 'zh'} onClick={() => setUi('zh')}>中</button>
          <button type="button" className={`nv-seg__opt${ui === 'en' ? ' is-active' : ''}`} aria-pressed={ui === 'en'} onClick={() => setUi('en')}>EN</button>
        </span>
        {p && <Menu.Root>
          <Menu.Trigger asChild><button type="button" className="nv-persona" aria-label={t('persona.menu')}>
            <span className={AVATAR[roles[0]] || 'nv-avatar'}>{initials}</span>
            <span className="max-lg:hidden"><span className="nv-persona__name" style={{ display: 'block' }}>{t(`persona.${p.id}.name`)}</span><span className="nv-persona__role">{t(`persona.${p.id}.role`)}</span></span>
            <Icon name="ChevronDown" size={14} /></button></Menu.Trigger>
          <Menu.Portal><Menu.Content className="nv-menu" align="end" sideOffset={6} style={{ zIndex: 50, minWidth: 300 }}>
            <Menu.RadioGroup value={persona} onValueChange={setPersona}>
              {personas.map((x) => <Menu.RadioItem key={x.id} value={x.id} className="nv-menu__item">
                <span><b>{t(`persona.${x.id}.name`)}</b><br /><span className="body-s" style={{ color: 'var(--text-secondary)' }}>{t(`persona.${x.id}.role`)}</span></span>
                <Menu.ItemIndicator style={{ marginLeft: 'auto' }}><Icon name="Check" /></Menu.ItemIndicator></Menu.RadioItem>)}
            </Menu.RadioGroup>
            <Menu.Separator className="nv-rule" />
            <Menu.Item asChild className="nv-menu__item"><Link to="/settings">{t('persona.settings')}</Link></Menu.Item>
          </Menu.Content></Menu.Portal>
        </Menu.Root>}
        <Link className="nv-demo" to="/about" title={t('demo.badgeTitle')}><Icon name="FlaskConical" size={14} />{t('demo.badge')}</Link>
      </div>
    </header>);
}
// Phone tab bar (UI_SPEC.md §14): shown below 768px instead of the top navigation
export function TabBar() {
  const t = useT(); const loc = useLocation();
  const tabs: [string, string, string][] = [['/search', 'tab.search', 'Search'], ['/explore', 'tab.explore', 'Network'], ['/contribute/1', 'tab.contribute', 'PenLine'], ['/me/collections', 'tab.me', 'User']];
  return <nav className="nv-tabbar nv-tabbar--fixed" aria-label={t('nav.label')}>
    {tabs.map(([to, k, ic]) => <NavLink key={to} to={to} className={({ isActive }) => `nv-tabbar__item${isActive || (to === '/search' && (loc.pathname === '/' || loc.pathname.startsWith('/r/'))) ? ' is-active' : ''}`}><Icon name={ic} size={20} />{t(k)}</NavLink>)}
  </nav>;
}
