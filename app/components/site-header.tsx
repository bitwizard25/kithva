import { Compass } from "lucide-react";

const links = [
  ["Vision & Mission", "#mission"],
  ["How It Works", "#how-it-works"],
  ["Safety First", "#safety"],
  ["Weekend Escapes", "#escapes"],
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#top">Skip to content</a>
      <div className="header-inner">
        <a className="wordmark" href="#top" aria-label="Kithva home">
          <span className="wordmark-icon"><Compass aria-hidden="true" /></span>
          <span>Kithva</span>
        </a>
        <nav aria-label="Main navigation" className="desktop-nav">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#waitlist">Join early access</a>
      </div>
    </header>
  );
}
