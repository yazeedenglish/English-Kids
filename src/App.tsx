import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { HomePage } from './pages/HomePage';
import { VocabularyPage } from './pages/VocabularyPage';
import { useLocalStorage } from './hooks/useLocalStorage';
import { SITE_CONFIG } from './config/site';

export function App() {
  const [muted, setMuted] = useLocalStorage<boolean>('english-kids-muted-v1', false);
  const [darkMode, setDarkMode] = useLocalStorage<boolean>('english-kids-dark-v1', false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#FFFDF5] transition-colors duration-300 dark:bg-slate-950">
        <Header
          muted={muted}
          onToggleMute={() => setMuted((m) => !m)}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
        />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage muted={muted} />} />
            <Route path="/vocabulary" element={<VocabularyPage muted={muted} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <footer className="border-t border-amber-100 bg-white/70 py-4 text-center text-xs font-bold text-slate-400 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-500">
          <span>{SITE_CONFIG.footerAr}</span>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
