import {
  ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, ChevronUp, Upload, Plus, Square, CheckSquare, Flag, BookMarked, Bookmark, BookOpen, Building2, Calendar, Check, ChevronDown, Copy, EyeOff, FileText, FlaskConical,
  FlaskRound, GraduationCap, Info, Landmark, Languages, Layers, Library, ListChecks, Lock, NotebookPen, PenLine, Plug,
  Presentation, Quote, Search, User, X, Network, RefreshCw, Trash2, TriangleAlert, type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, ChevronUp, Upload, Plus, Square, CheckSquare, Flag, BookMarked, Bookmark, BookOpen, Building2, Calendar, Check, ChevronDown, Copy, EyeOff, FileText, FlaskConical,
  FlaskRound, GraduationCap, Info, Landmark, Languages, Layers, Library, ListChecks, Lock, NotebookPen, PenLine, Plug,
  Presentation, Quote, Search, User, X, Network, RefreshCw, Trash2, TriangleAlert,
};
// Every icon: stroke 1.75, decorative unless labelled (CLAUDE_CODE_HANDOFF.md §3.4)
export function Icon({ name, size = 16, label }: { name: string; size?: 14 | 16 | 20; label?: string }) {
  const C = ICONS[name] ?? Info;
  return <C size={size} strokeWidth={1.75} aria-hidden={label ? undefined : true} aria-label={label} className={`nv-icon${size !== 16 ? ` nv-icon--${size}` : ''}`} />;
}
export const TYPE_ICON: Record<string, string> = {
  slides: 'Presentation', note: 'NotebookPen', exercises: 'ListChecks', lab: 'FlaskRound', study_guide: 'BookMarked',
  glossary: 'Languages', textbook: 'Library', oer: 'BookOpen',
};
