import { footer } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap sf-row">
        <div className="sf-col">
          <span aria-hidden="true" className="sf-mark">
            <span className="sf-dot" aria-hidden="true" />
            <span className="sf-hi" aria-hidden="true" />
          </span>
          <b>{footer.word}</b>
          <span>{footer.copyright}</span>
        </div>
        <nav className="sf-col sf-links" aria-label="Footer">
          {footer.links.map((l) => (
            <a key={l.label} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="sf-col">
          <span>{footer.right}</span>
        </div>
      </div>
    </footer>
  );
}
