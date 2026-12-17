import { ArrowUpRight, Compass } from "lucide-react";

const footerLinks = [
  ["Vision & Mission", "#mission"],
  ["How It Works", "#how-it-works"],
  ["Safety", "#safety"],
  ["Weekend Escapes", "#escapes"],
  ["Early Access", "#waitlist"],
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="wordmark footer-wordmark" href="#top" aria-label="Kithva home"><span className="wordmark-icon"><Compass aria-hidden="true" /></span><span>Kithva</span></a>
          <p>Real people. Committed plans. Effortless weekend travel.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          {footerLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="footer-links">
          <a href="mailto:rbhoyar729@gmail.com">Say hello: rbhoyar729@gmail.com <ArrowUpRight aria-hidden="true" /></a>
          <a href="https://www.linkedin.com/in/raj-bhoyar/" target="_blank" rel="noreferrer" aria-label="Kithva on LinkedIn"><span className="linkedin-mark" aria-hidden="true">in</span> LinkedIn <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
      <div className="footer-bottom"><span>© 2026 Kithva. Built with care in India.</span><a href="#top">Back to top ↑</a></div>
    </footer>
  );
}
