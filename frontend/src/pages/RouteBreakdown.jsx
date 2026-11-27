import { ArrowLeft, Users, Lightbulb, MapPin, ShieldCheck, Siren, Waves } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import Button from "../components/Button.jsx";
import MapView from "../components/MapView.jsx";
import { demoRoutes } from "../data/demoRoutes.js";

const factors = [
  { title: "Lighting", Icon: Lightbulb },
  { title: "Incident reports", Icon: Siren },
  { title: "Isolation", Icon: Waves },
  { title: "Help proximity", Icon: ShieldCheck },
  { title: "Crowd activity", Icon: Users },
];

export default function RouteBreakdown() {
  const { id } = useParams();
  const route = demoRoutes.find((item) => item.id === id);

  if (!route) return <Navigate to="/app" replace />;

  return (
    <section className="detail-page page-width">
      <Link to="/app" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> Back to routes</Link>
      <div className="page-heading detail-heading">
        <div>
          <p className="eyebrow"><span className="eyebrow__index">02</span> ROUTE CONTEXT</p>
          <h1>What we can verify.</h1>
          <p className="page-heading__description">No safety score is available for this route preview.</p>
        </div>
        <span className="safety-token safety-token--unknown"><span className="safety-token__dot" /> Safety unknown</span>
      </div>

      <div className="detail-layout">
        <div className="breakdown-card hud-frame">
          <div className="breakdown-card__heading">
            <div><p className="eyebrow">FIVE-FACTOR DETAILS</p><h2>Safety context checks</h2></div>
            <span className="breakdown-card__time">NO VERIFIED DATA</span>
          </div>
          <div className="breakdown-list">
            {factors.map(({ title, Icon }) => (
              <article className="breakdown-item" key={title}>
                <span className="breakdown-item__icon"><Icon size={18} aria-hidden="true" /></span>
                <div className="breakdown-item__copy">
                  <div className="breakdown-item__title"><h3>{title}</h3><strong>Not available</strong></div>
                  <p>This prototype does not have a verified data source for this factor.</p>
                  <div className="breakdown-meter breakdown-meter--unknown" aria-label={`${title}: data unavailable`}><span /></div>
                </div>
              </article>
            ))}
          </div>
          <p className="preview-disclaimer">
            This experience does not include an authoritative crime, incident, lighting, or help-point dataset. Do not use it as emergency guidance.
          </p>
          <Button to="/guardian/demo-trip" state={{ routeId: route.id }} className="trip-start-button detail-start">
            Open Guardian preview <span aria-hidden="true">→</span>
          </Button>
          <Link className="detail-back-mobile" to="/app">Compare routes <span aria-hidden="true">→</span></Link>
        </div>
        <div className="detail-map hud-frame">
          <MapView selectedRoute={route.id} />
          <p>Map preview · Route and safety data not loaded.</p>
        </div>
      </div>
    </section>
  );
}
