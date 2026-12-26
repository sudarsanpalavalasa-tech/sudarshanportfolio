import { Project, projects } from './data';
import { href, navigate } from './router';
import { Cta } from './Cta';

const Placeholder = () => <div className="shot">Screenshot not uploaded yet</div>;

function Badges({ items }: { items: string[] }) {
  return <ul className="badges">{items.length
    ? items.map(t => <li key={t}>{t}</li>)
    : <li>Technologies to be added</li>}</ul>;
}

function Links({ p }: { p: Project }) {
  return <>
    {p.github
      ? <a className="btn" href={p.github} target="_blank" rel="noreferrer">GitHub</a>
      : <button className="btn" disabled>GitHub link pending</button>}
    {p.demo && <a className="btn" href={p.demo} target="_blank" rel="noreferrer">Live Demo</a>}
  </>;
}

export function ProjectCards() {
  return (
    <div className="work">
      {projects.map((p, i) => {
        const no = String(i + 1).padStart(2, '0');
        return (
          <article className="block tile" key={p.slug}>
            <div className="media">
              {p.image
                ? <img src={p.image} alt={`Illustration for ${p.title}`} loading="lazy" />
                : <><b className="hollow" aria-hidden="true">{no}</b><span>Screenshot not uploaded yet</span></>}
            </div>
            <div>
              {p.image && <small className="note">Illustration, not a screenshot</small>}
              <p className="index"><span>{no}</span><span>{p.status}</span></p>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <p className="tags">{p.tech.length ? p.tech.join(' / ') : 'Technologies to be added'}</p>
              <div className="actions">
                <Cta href={href(`/projects/${p.slug}`)} onClick={navigate} label="View Project" />
                {p.github ? <Cta href={p.github} external label="GitHub" /> : <span className="pending">GitHub link pending</span>}
                {p.demo && <Cta href={p.demo} external label="Live Demo" />}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function ProjectPage({ slug }: { slug: string }) {
  const p = projects.find(x => x.slug === slug);
  if (!p) return <NotFound />;
  return (
    <main className="wrap page">
      <a href={href('/')} onClick={navigate}>← Back to portfolio</a>
      <h1>{p.title}</h1>
      <span className="status">{p.status}</span>
      <Badges items={p.tech} />
      {p.image ? <img className="shot" src={p.image} alt={`Illustration for ${p.title}`} /> : <Placeholder />}
      {p.image && <small className="muted">Illustration, not a screenshot</small>}
      {p.details.map(([heading, body]) => (
        <section className="card" key={heading}>
          <h2>{heading}</h2>
          <p className={body ? '' : 'muted'}>{body ?? 'Details to be added.'}</p>
        </section>
      ))}
      <div className="row"><Links p={p} /></div>
    </main>
  );
}

export function NotFound() {
  return (
    <main className="wrap page">
      <h1>404</h1>
      <p>That page does not exist.</p>
      <a className="btn primary" href={href('/')} onClick={navigate}>Go home</a>
    </main>
  );
}
