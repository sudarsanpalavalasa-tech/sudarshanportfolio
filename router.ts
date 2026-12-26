import { MouseEvent, useEffect, useState } from 'react';

// Real paths when hosted; hash paths when the preview is opened as a local file.
const useHash = location.protocol !== 'http:' && location.protocol !== 'https:';

export const href = (path: string) => (useHash ? `#${path}` : path);

const current = () => (useHash ? location.hash.slice(1) || '/' : location.pathname);

export function navigate(e: MouseEvent<HTMLAnchorElement>) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || useHash) return;
  e.preventDefault();
  history.pushState(null, '', e.currentTarget.getAttribute('href'));
  dispatchEvent(new PopStateEvent('popstate'));
}

export function useRoute() {
  const [path, setPath] = useState(current);
  useEffect(() => {
    const update = () => { setPath(current()); scrollTo(0, 0); };
    addEventListener('popstate', update);
    addEventListener('hashchange', update);
    return () => { removeEventListener('popstate', update); removeEventListener('hashchange', update); };
  }, []);
  return path;
}

export const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
