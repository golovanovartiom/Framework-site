import { useEffect, useState } from 'react';
import { TABS } from './data.js';

// Текущая вкладка берётся из адреса после #, например #/specs
const read = () => {
  const p = location.hash.slice(1) || '/';
  return TABS.some((t) => t.path === p) ? p : '/';
};

export default function useRoute() {
  const [path, setPath] = useState(read);

  useEffect(() => {
    const onHash = () => {
      setPath(read());
      scrollTo({ top: 0, behavior: 'instant' });
    };
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);

  return path;
}
