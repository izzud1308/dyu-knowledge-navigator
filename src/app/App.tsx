import { useEffect } from 'react';
import { HashRouter, Route, Routes, Outlet, useLocation, useSearchParams } from 'react-router-dom';
import { TopBar, TabBar } from '../components/common/TopBar';
import { useSettings } from '../store/settings';
import { useT } from '../i18n/t';
import Home from '../pages/Home';
import SearchPage from '../pages/Search';
import Settings from '../pages/Settings';
import About from '../pages/About';
import ResourcePage from '../pages/Resource';
import ConceptPage from '../pages/Concept';
import CoursePage from '../pages/Course';
import ExplorePage from '../pages/Explore';
import { ToastRegion } from '../components/ui/Toast';

function Layout() {
  const t = useT();
  const ui = useSettings((s) => s.ui); const setUi = useSettings((s) => s.setUi); const reduce = useSettings((s) => s.reduceMotion);
  const [params] = useSearchParams();
  const loc = useLocation();
  useEffect(() => { document.documentElement.lang = ui === 'zh' ? 'zh-Hant-TW' : 'en'; }, [ui]);
  useEffect(() => { const u = params.get('ui'); if (u === 'en' || u === 'zh') setUi(u); }, [params, setUi]);
  useEffect(() => { document.documentElement.dataset.motion = reduce ? 'reduce' : ''; }, [reduce]);
  useEffect(() => { window.scrollTo(0, 0); }, [loc.pathname]);
  return (<div className="nv-app">
    <a className="nv-sr nv-focus" href="#main">{t('a11y.skip')}</a>
    <TopBar />
    <Outlet />
    <TabBar />
    <ToastRegion />
  </div>);
}
function NotBuilt() {
  const t = useT();
  return <main id="main" className="nv-container" style={{ padding: '48px var(--space-8)' }}><div className="nv-empty"><p className="nv-empty__title">{t('dev.notBuilt')}</p></div></main>;
}
export default function App() {
  return (<HashRouter><Routes><Route element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="search" element={<SearchPage />} />
    <Route path="settings" element={<Settings />} />
    <Route path="about" element={<About />} />
    <Route path="r/:id" element={<ResourcePage />} />
    <Route path="concept/:id" element={<ConceptPage />} />
    <Route path="course/:id" element={<CoursePage />} />
    <Route path="explore" element={<ExplorePage />} />
    <Route path="explore/:college" element={<ExplorePage />} />
    <Route path="explore/:college/:unit" element={<ExplorePage />} />
    <Route path="*" element={<NotBuilt />} />
  </Route></Routes></HashRouter>);
}
