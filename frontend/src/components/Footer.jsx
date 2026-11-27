import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width site-footer__inner">
        <Link to="/app" className="footer-brand">SAFEROUTE <span>//</span> FIELD NOTES</Link>
        <p>Preview experience · No live GPS or emergency services are connected.</p>
        <span className="footer-coordinate">© 2026 · STAY AWARE</span>
      </div>
    </footer>
  );
}
