import { useEffect, useState } from 'react';
import { profile } from './data';
import { Particles } from './Particles';
import { scrollToId } from './router';

function useTyping(words: string[]) {
  const [state, set] = useState({ word: 0, length: words[0].length, deleting: false });
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const full = words[state.word];
    const atEnd = !state.deleting && state.length === full.length;
    const t = setTimeout(() => set(s => {
      if (atEnd) return { ...s, deleting: true };
      if (s.deleting && s.length === 0) return { word: (s.word + 1) % words.length, length: 0, deleting: false };
      return { ...s, length: s.length + (s.deleting ? -1 : 1) };
    }), atEnd ? 1800 : state.deleting ? 30 : 60);
    return () => clearTimeout(t);
  }, [state, words]);
  return words[state.word].slice(0, state.length);
}

export function Hero() {
  const typed = useTyping(profile.roles);
  return (
    <header className="hero" id="home">
      <Particles />
      <div className="wrap hero-grid">
        <div className="enter">
          <p className="muted">{profile.location}</p>
          <h1>{profile.name.split(' ').map(w => <span key={w}>{w} </span>)}</h1>
          <p className="typing"><span aria-hidden="true">{typed}<i className="caret" /></span><span className="sr">{profile.title}</span></p>
          <p className="lead">{profile.intro}</p>
          <div className="row">
            <button className="btn primary" onClick={() => scrollToId('contact')}>Hire Me</button>
            <button className="btn" onClick={() => scrollToId('projects')}>View Projects</button>
            {profile.resumeUrl
              ? <a className="btn" href={profile.resumeUrl} download>Download Resume</a>
              : <button className="btn" disabled>Resume not uploaded yet</button>}
          </div>
          <div className="row links">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </div>
        <div className="avatar">
          {profile.photoUrl
            ? <img src={profile.photoUrl} alt={profile.name} />
            : <span>Profile photo<br />placeholder</span>}
        </div>
      </div>
    </header>
  );
}
