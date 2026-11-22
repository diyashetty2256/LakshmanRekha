import { ArrowLeft, ChevronRight, Lightbulb, MapPin, ShieldCheck } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import Button from "../components/Button.jsx";
import MapView from "../components/MapView.jsx";
import { demoRoutes } from "../data/demoRoutes.js";

const breakdown = [
  {
    id: "lighting",
    title: "Street lighting",
    value: "Great",
    detail: "Most of this sample route follows well-lit streets.",
    score: 88,
    Icon: Lightbulb,
  },
  {
    id: "help",
    title: "Nearby help",
    value: "2 police stations",
    detail: "Two sample help points are close to the route.",
    score: 74,
    Icon: ShieldCheck,
  },
  {
    id: "isolation",
    title: "Isolation gaps",
    value: "1 stretch",
    detail: "One quieter stretch may feel more isolated after dark.",
    score: 43,
    Icon: MapPin,
  },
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
          <p className="eyebrow">SAFETY BREAKDOWN · SAMPLE DATA</p>
          <h1>Why this route?</h1>
          <p className="page-heading__description">{route.reason}</p>
        </div>
        <span className={`route-score route-score--${route.rating.toLowerCase()} route-score--large`}>
          <span className="route-score__number">{route.score}</span>
          <span>· {route.rating}</span>
        </span>
      </div>

      <div className="detail-layout">
        <div className="breakdown-card">
          <div className="breakdown-card__heading">
            <div><p className="eyebrow">PLAIN-ENGLISH DETAILS</p><h2>What to expect along the way</h2></div>
            <span className="breakdown-card__time">{route.duration} <span aria-hidden="true">·</span> {route.distance}</span>
          </div>
          <div className="breakdown-list">
            {breakdown.map(({ id: itemId, title, value, detail, score, Icon }) => (
              <article className="breakdown-item" key={itemId}>
                <span className="breakdown-item__icon"><Icon size={18} aria-hidden="true" /></span>
                <div className="breakdown-item__copy">
                  <div className="breakdown-item__title"><h3>{title}</h3><strong>{value}</strong></div>
                  <p>{detail}</p>
                  <div className="breakdown-meter" role="meter" aria-label={`${title} context`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={score}>
                    <span style={{ width: `${score}%` }} />
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="preview-disclaimer">These indicators are illustrative only. They are not verified live conditions or a promise of safety.</p>
          <Button to="/guardian/demo-trip" state={{ routeId: route.id }} className="trip-start-button detail-start">
            Start Safe Trip <span aria-hidden="true">→</span>
          </Button>
          <Link className="detail-back-mobile" to="/app">Compare all routes <ChevronRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="detail-map">
          <MapView selectedRoute={route.id} />
          <p>Map preview · Route and help points are sample data.</p>
        </div>
      </div>
    </section>
  );
}
