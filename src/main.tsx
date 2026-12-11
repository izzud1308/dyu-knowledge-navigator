import 'katex/dist/katex.min.css';
import './styles/index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';
import { loadData } from './data/store';
import { scheduleModel } from './search/model';
import './app/testHooks';

loadData();
scheduleModel();
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
