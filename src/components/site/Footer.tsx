import { Link } from "react-router-dom";
import { EMAIL } from "@/lib/contact";

const Footer = () => (
  <footer className="site-dark bg-background text-foreground border-t border-border pb-24 md:pb-0">
    <div className="container-tight flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
      <span className="font-display text-lg font-black">Betriebs<span className="text-foreground">helfer</span></span>
      <nav className="flex flex-wrap gap-6 text-sm text-muted-foreground">
        <Link to="/impressum" className="hover:text-foreground">Impressum</Link>
        <Link to="/datenschutz" className="hover:text-foreground">Datenschutz</Link>
        <a href={`mailto:${EMAIL}`} className="hover:text-foreground">{EMAIL}</a>
      </nav>
    </div>
  </footer>
);

export default Footer;
