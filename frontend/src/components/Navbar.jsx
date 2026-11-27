import { Activity, MapPinned, Shield, Siren, UserRound } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/app", label: "Route desk", Icon: MapPinned, end: true },
  { to: "/report", label: "Report", Icon: Siren },
  { to: "/guardian/demo-trip", label: "Guardian", Icon: Shield },
];

export default function Navbar() {
  return (
    <>
      <div className="radar-ticker" role="status">
        <div className="radar-ticker__inner page-width">
          <span className="radar-ticker__signal" aria-hidden="true" />
          <span className="radar-ticker__label">RADAR PREVIEW</span>
          <span className="radar-ticker__message">ROUTE DESK ONLINE</span>
          <span className="radar-ticker__divider" aria-hidden="true">/</span>
          <span className="radar-ticker__time">SAFETY DATA · NOT VERIFIED</span>
          <span className="radar-ticker__note">PREVIEW SIGNAL</span>
        </div>
      </div>
      <header className="site-header">
        <div className="site-header__top page-width">
          <Link className="brand" to="/app" aria-label="SafeRoute route desk">
            <span className="brand__mark"><Activity size={19} aria-hidden="true" /></span>
            <span className="brand__lockup">
              <span className="brand__name">SafeRoute</span>
              <span className="brand__edition">FIELD NAVIGATION SYSTEM</span>
            </span>
          </Link>
          <nav className="primary-nav" aria-label="Main navigation">
            {links.map(({ to, label, Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) => `nav-link${isActive ? " nav-link--active" : ""}`}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
          <NavLink to="/login" className="header-account">
            <UserRound size={15} aria-hidden="true" />
            <span>Sign in</span>
          </NavLink>
        </div>
      </header>
    </>
  );
}
