import { footer } from "@/lib/content";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="site-footer reveal">
      <div className="grain" aria-hidden="true" />
      <div className="wrap sf-row">
        <div className="sf-col">
          <Logo variant="white" />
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
