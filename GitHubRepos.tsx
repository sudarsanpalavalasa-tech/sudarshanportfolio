import { useEffect, useState } from 'react';
import { profile } from './data';
import { CountUp } from './CountUp';
import { Cta } from './Cta';

interface Repo { id: number; name: string; description: string | null; language: string | null;
  stargazers_count: number; forks_count: number; html_url: string }

const KEY = 'gh-repos';
const TTL = 60 * 60 * 1000; // Unauthenticated GitHub allows 60 requests per hour per IP.

async function loadRepos(): Promise<Repo[]> {
  try {
    const hit = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    if (hit && Date.now() - hit.at < TTL) return hit.data;
  } catch { /* storage unavailable */ }
  const res = await fetch(`https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=100`);
  if (!res.ok) throw new Error(String(res.status));
  const data: Repo[] = await res.json();
  try { localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), data })); } catch { /* ignore */ }
  return data;
}

export function GitHubRepos() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { loadRepos().then(setRepos, () => setFailed(true)); }, []);

  return <>
    <div className="block banner">
      <h2>GitHub</h2>
      <div>
        {failed ? <p>GitHub is unavailable right now.</p>
          : !repos ? <p role="status">Loading repositories…</p>
          : !repos.length ? <p>No public repositories yet.</p>
          : <p className="stat"><b>{repos.length === 100 ? '100+' : <CountUp to={repos.length} />}</b> public repositories</p>}
        <Cta href={profile.github} external label="View GitHub" />
      </div>
    </div>
    {!!repos?.length && (
      <div className="repos">
        {repos.slice(0, 6).map((r, i) => (
          <a className="block repo" key={r.id} href={r.html_url} target="_blank" rel="noreferrer">
            <span className="index">{String(i + 1).padStart(2, '0')}</span>
            <h3>{r.name}</h3>
            <p>{r.description ?? 'No description'}</p>
            <small>{r.language ?? '—'} · ★ <CountUp to={r.stargazers_count} /> · Forks <CountUp to={r.forks_count} /></small>
          </a>
        ))}
      </div>
    )}
  </>;
}
