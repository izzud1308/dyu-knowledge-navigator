// P1-4: an exception while rendering a page shows a bilingual recovery screen instead of a blank app.
// The header and tab bar stay usable; the boundary resets when the route changes (App passes the path as `key`).
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Icon } from '../ui/Icon';
import { useT } from '../../i18n/t';

function Fallback({ error, onReset }: { error: Error; onReset: () => void }) {
  const t = useT();
  return (
    <main id="main" className="nv-container" style={{ padding: '48px var(--space-8)' }}>
      <div className="nv-empty" role="alert">
        <span className="nv-empty__mark"><Icon name="TriangleAlert" /></span>
        <p className="nv-empty__title">{t('error.title')}</p>
        <p className="nv-empty__body">{t('error.body')}</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="nv-btn nv-btn--primary" onClick={() => window.location.reload()}>{t('error.reload')}</button>
          <a className="nv-btn nv-btn--secondary" href="#/" onClick={onReset}>{t('error.home')}</a>
        </div>
        <details className="body-s" style={{ color: 'var(--text-tertiary)' }}>
          <summary>{t('error.detail')}</summary>
          <code style={{ whiteSpace: 'pre-wrap' }}>{String(error?.message || error)}</code>
        </details>
      </div>
    </main>);
}

export class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error('[navigator] page error', error, info.componentStack); }
  render() {
    return this.state.error ? <Fallback error={this.state.error} onReset={() => this.setState({ error: null })} /> : this.props.children;
  }
}
