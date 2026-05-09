import { AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { revealSection } from './animations/scrollAnimations';
import CursorFollower from './components/CursorFollower';
import FloatingParticles from './components/FloatingParticles';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import ClickHearts from './components/ClickHearts';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import HomePage from './pages/HomePage';
import LovePage from './pages/LovePage';
import MemoriesPage from './pages/MemoriesPage';
import ThanksPage from './pages/ThanksPage';
import TributePage from './pages/TributePage';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const music = useBackgroundMusic();
  const location = useLocation();

  useEffect(() => {
    const tryStart = async () => {
      try {
        if (!music.isPlaying) await music.toggleMusic();
      } catch {}
    };

    const onFirst = () => {
      tryStart();
      window.removeEventListener('pointerdown', onFirst);
      window.removeEventListener('keydown', onFirst);
    };

    window.addEventListener('pointerdown', onFirst, { once: true });
    window.addEventListener('keydown', onFirst, { once: true });

    return () => {
      window.removeEventListener('pointerdown', onFirst);
      window.removeEventListener('keydown', onFirst);
    };
  }, [music]);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoaded(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const pageRoot = document.querySelector('[data-page-root]');
    revealSection(pageRoot);
  }, [location.pathname, isLoaded]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-velvet-900 text-white">
      <ClickHearts />
      <FloatingParticles />
      <CursorFollower />
      <ScrollProgress />
      <Navbar isPlaying={music.isPlaying} onToggleMusic={music.toggleMusic} />

      <AnimatePresence>{!isLoaded && <LoadingScreen />}</AnimatePresence>

      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/love" element={<LovePage />} />
          <Route path="/memories" element={<MemoriesPage />} />
          <Route path="/tribute" element={<TributePage />} />
          <Route path="/thank-you" element={<ThanksPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}