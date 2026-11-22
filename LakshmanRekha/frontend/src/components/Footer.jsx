import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width site-footer__inner">
        <Link to="/app" className="footer-brand">SafeRoute <span>·</span> Travel with more context.</Link>
        <p>Preview experience. Routes, reports, accounts and live location are not connected to services.</p>
      </div>
    </footer>
  );
}
