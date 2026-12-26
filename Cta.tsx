import { MouseEvent } from 'react';

export function Cta({ href, label, external, onClick }: { href: string; label: string; external?: boolean; onClick?: (e: MouseEvent<HTMLAnchorElement>) => void }) {
  return (
    <a className="cta" href={href} onClick={onClick} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      <i aria-hidden="true">→</i><span>{label}</span>
    </a>
  );
}
