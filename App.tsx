import { useEffect, useState } from 'react';
import { href, navigate, scrollToId, useRoute } from './router';
import { profile, projects } from './data';
import { useCardMotion } from './motion';
import { Hero } from './Hero';
import { Sections } from './Sections';
import { NotFound, ProjectPage } from './Projects';

const nav = ['about', 'skills', 'projects', 'experience', 'education', 'certifications', 'resume', 'contact'];

function initialTheme() {
  try { const t = localStorage.getItem('theme'); if (t) return t; } catch { /* ignore */ }
  return 'dark';
}

export default function App() {
  const path = useRoute();
  useCardMotion();
  const [theme, setTheme] = useState(initialTheme);
  const [open, setOpen] = useState(false);
  const slug = path.match(/^\/projects\/([\w-]+)\/?$/)?.[1];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* ignore */ }
  }, [theme]);

  useEffect(() => {
    const p = projects.find(x => x.slug === slug);
    document.title = p ? `${p.title} | ${profile.name}` : `${profile.name} | ${profile.title}`;
  }, [slug]);

  const go = (id: string) => {
    setOpen(false);
    if (path === '/') return scrollToId(id);
    if (href('/') === '/') { history.pushState(null, '', '/'); dispatchEvent(new PopStateEvent('popstate')); }
    else location.hash = '/';
    setTimeout(() => scrollToId(id), 300);
  };

  return <>
    <div className="progress" aria-hidden="true" />
    <nav className="nav" aria-label="Main">
      <a className="brand" href={href('/')} onClick={navigate}>SP<b>.</b></a>
      <div id="menu" className={open ? 'menu open' : 'menu'}>
        {nav.map(id => <button key={id} onClick={() => go(id)}>{id[0].toUpperCase() + id.slice(1)}</button>)}
      </div>
      <button className="icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? '☀' : '☾'}</button>
      <button className="icon burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label="Menu">☰</button>
    </nav>
    {path === '/' ? <><Hero /><Sections /></> : slug ? <ProjectPage slug={slug} /> : <NotFound />}
    <footer className="wrap muted">© {new Date().getFullYear()} {profile.name}</footer>
  </>;
}
