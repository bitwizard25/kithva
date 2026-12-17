import { Compass } from "lucide-react";

const links = [
  ["Vision & Mission", "#mission"],
  ["How It Works", "#how-it-works"],
  ["Safety First", "#safety"],
  ["Weekend Escapes", "#escapes"],
  ["Early Access", "#waitlist"],
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark" href="#top" aria-label="Kithva home">
          <span className="wordmark-icon"><Compass aria-hidden="true" /></span>
          <span>Kithva</span>
        </a>
        <nav aria-label="Main navigation" className="desktop-nav">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
      </div>
    </header>
  );
}
