import { NavLink } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

const links = [
  { to: "/app", label: "Plan route", end: true },
  { to: "/report", label: "Report hazard" },
  { to: "/guardian/demo-trip", label: "Guardian mode" },
  { to: "/live/sr-preview", label: "Shared live view" },
  { to: "/admin", label: "Admin preview" },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="site-header__top page-width">
        <NavLink className="brand" to="/app" aria-label="SafeRoute — Plan route">
          <span className="brand__mark"><ShieldCheck size={19} aria-hidden="true" /></span>
          <span className="brand__name">SafeRoute</span>
          <span className="brand__edition">NIGHT ROUTES · PREVIEW</span>
        </NavLink>
        <NavLink className="header-account" to="/login">
          <span className="header-account__dot" aria-hidden="true" />
          Sign in
        </NavLink>
      </div>
      <nav className="primary-nav page-width" aria-label="Main navigation">
        {links.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `nav-link${isActive ? " nav-link--active" : ""}`}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
