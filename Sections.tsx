import { FormEvent, ReactNode, useEffect, useRef } from 'react';
import { certifications, education, experience, profile, skills } from './data';
import { ProjectCards } from './Projects';
import { useReveal } from './reveal';
import { GitHubRepos } from './GitHubRepos';

function Section({ id, title, children }: { id: string; title?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('seen'); io.disconnect(); }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <section ref={ref} id={id} className="wrap section reveal">{title && <h2>{title}</h2>}{children}</section>;
}

// The server endpoint does not exist yet, so this opens the visitor's mail app
// and never reports a message as sent.
function Contact() {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get('message')}\n\nFrom: ${f.get('name')} <${f.get('email')}>`;
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(String(f.get('subject')))}&body=${encodeURIComponent(body)}`;
  };
  return (
    <form className="card form" onSubmit={submit}>
      <label>Full name<input name="name" required maxLength={100} autoComplete="name" /></label>
      <label>Email address<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
      <label>Subject<input name="subject" required maxLength={150} /></label>
      <label>Message<textarea name="message" required maxLength={3000} rows={6} /></label>
      <button className="btn primary">Open in email app</button>
      <small className="muted">This opens your email app. Or write to <a href={`mailto:${profile.email}`}>{profile.email}</a>.</small>
    </form>
  );
}

// The list is repeated once so the loop has no visible seam.
function Marquee() {
  const all = [...new Set(Object.values(skills).flat())];
  return (
    <div className="marquee" aria-hidden="true">
      <div>{[...all, ...all].map((s, i) => <span key={i}>{s}</span>)}</div>
    </div>
  );
}

export function Sections() {
  useReveal();
  return (
    <main>
      <Marquee />
      <Section id="about" title="About Me">
        <div className="card">{profile.about.map(p => <p key={p}>{p}</p>)}</div>
      </Section>
      <Section id="skills" title="Skills">
        <div className="skillgrid">{Object.entries(skills).map(([group, list], i) => (
          <div className="block skill" key={group}>
            <span className="index">{String(i + 1).padStart(2, '0')}</span>
            <h3>{group}</h3>
            <ul>{list.map(x => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}</div>
      </Section>
      <Section id="projects" title="Projects"><ProjectCards /></Section>
      <Section id="github"><GitHubRepos /></Section>
      <Section id="experience" title="Experience">
        {experience.map(x => (
          <div className="bento" key={x.company}>
            <article className="block accent">
              <b className="hollow" aria-hidden="true">{x.startYear}</b>
              <span className="index">01</span>
              <h3>{x.position} — {x.company}</h3>
            </article>
            <div className="block cream"><p className="big">{x.duration}</p></div>
            <div className="block matte"><p>{x.description ?? 'Responsibilities and technologies to be added.'}</p></div>
          </div>
        ))}
      </Section>
      <Section id="education" title="Education">
        {education.map(x => (
          <div className="bento flip" key={x.institution}>
            <article className="block matte">
              <b className="hollow" aria-hidden="true">{x.endYear}</b>
              <span className="index">01</span>
              <h3>{x.degree}</h3>
            </article>
            <div className="block accent"><p className="big">{x.when}</p></div>
            <div className="block cream"><p>{x.institution}</p></div>
          </div>
        ))}
      </Section>
      <Section id="certifications" title="Certifications">
        <div className="grid">{certifications.map(c => (
          <div className="card" key={c.title}>
            <h3>{c.title}</h3><p>{c.organization}</p>
            {c.url ? <a href={c.url} target="_blank" rel="noreferrer">View credential</a> : <p className="muted">Certificate not uploaded yet</p>}
          </div>
        ))}</div>
      </Section>
      <Section id="resume" title="Resume">
        {profile.resumeUrl
          ? <div className="row"><a className="btn primary" href={profile.resumeUrl} target="_blank" rel="noreferrer">View Resume</a><a className="btn" href={profile.resumeUrl} download>Download PDF</a></div>
          : <p className="muted">The resume has not been uploaded yet.</p>}
      </Section>
      <Section id="contact" title="Contact">
        <Contact />
        <div className="row links"><a href={profile.github}>GitHub ↗</a><a href={profile.linkedin}>LinkedIn ↗</a></div>
      </Section>
    </main>
  );
}
