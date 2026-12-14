import { useEffect, useRef, useState } from 'react';
import { TABS } from './data.js';
import useRoute from './useRoute.js';
import Header from './components/Header.jsx';
import Lightbox from './components/Lightbox.jsx';
import HomePage from './pages/HomePage.jsx';
import SpecsPage from './pages/SpecsPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import RequestPage from './pages/RequestPage.jsx';

const PAGES = {
  '/': HomePage,
  '/specs': SpecsPage,
  '/gallery': GalleryPage,
  '/request': RequestPage,
};

export default function App() {
  const path = useRoute();
  const [photo, setPhoto] = useState(null);
  const [toast, setToast] = useState('');
  const timer = useRef();

  const showToast = (text) => {
    setToast(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 2600);
  };

  useEffect(() => {
    setPhoto(null);
    const tab = TABS.find((t) => t.path === path);
    document.title = (path === '/' ? '' : tab.title + ' — ') + 'Porsche 911 Carrera S — Гараж';
  }, [path]);

  const Page = PAGES[path];

  return (
    <>
      <Header path={path} />
      <main key={path}>
        <Page onOpen={setPhoto} onSent={showToast} />
      </main>
      <footer>© 2026 Гараж. Характеристики: Porsche, цена и курс ориентировочные.</footer>
      <Lightbox index={photo} setIndex={setPhoto} />
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
