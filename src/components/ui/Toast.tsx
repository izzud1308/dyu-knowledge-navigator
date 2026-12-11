// One aria-live region for short confirmations (CLAUDE_CODE_HANDOFF.md §3.1: no toast library).
import { create } from 'zustand';
import { Icon } from './Icon';
const useToast = create<{ text: string; n: number }>(() => ({ text: '', n: 0 }));
let timer: ReturnType<typeof setTimeout> | undefined;
export function toast(text: string) {
  useToast.setState((s) => ({ text, n: s.n + 1 }));
  clearTimeout(timer); timer = setTimeout(() => useToast.setState({ text: '' }), 2600);
}
export function ToastRegion() {
  const { text } = useToast();
  return <div aria-live="polite" role="status" style={{ position: 'fixed', left: '50%', bottom: 'calc(var(--tabbar-height) + 16px)', transform: 'translateX(-50%)', zIndex: 60, pointerEvents: 'none' }}>
    {text && <div className="nv-panel flex items-center gap-2" style={{ padding: '10px 14px', boxShadow: 'var(--shadow-3)' }}><Icon name="Check" />{text}</div>}
  </div>;
}
