import { createRoot } from 'react-dom/client';
import App from './App';

declare global {
	interface Window {
		gtag?: (...args: unknown[]) => void;
	}
}

const container = document.getElementById('root');
if (!container) throw new Error('Root container missing');
const root = createRoot(container);
root.render(<App />);


