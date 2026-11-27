import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, ShieldCheck, Signal } from "lucide-react";
import MapView from "../components/MapView.jsx";

export default function Live() {
  const { token } = useParams();
  const isPreviewLink = token === "sr-preview";

  return (
    <section className="live-page page-width">
      <Link to="/app" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> SafeRoute</Link>
      <div className="live-card">
        <div className="live-card__heading">
          <span className="live-card__icon"><ShieldCheck size={23} aria-hidden="true" /></span>
          <div><p className="eyebrow">SHARED JOURNEY · {isPreviewLink ? "DEMO" : "UNAVAILABLE"}</p><h1>{isPreviewLink ? "A trip is being shared with you." : "This shared link isn’t available."}</h1></div>
        </div>
        {isPreviewLink ? (
          <>
            <div className="shared-status">
              <div><span className="status-dot" aria-hidden="true" /><strong>Sample shared journey</strong></div>
              <span className="safety-token safety-token--unknown"><span className="safety-token__dot" /> Safety unknown</span>
              <div className="shared-status__gps"><Signal size={17} aria-hidden="true" /><span><strong>GPS preview · off</strong><small>No live location is shared in this demo.</small></span></div>
              <div className="shared-status__gps"><MapPin size={17} aria-hidden="true" /><span><strong>ETA unavailable</strong><small>No live trip is connected to this link.</small></span></div>
            </div>
            <MapView selectedRoute="safest" className="live-map" />
            <div className="shared-note"><MapPin size={16} aria-hidden="true" /><p>Sample trip only · No person’s location is being tracked.</p></div>
          </>
        ) : (
          <p className="live-unavailable">Check with the sender for a valid link. This preview does not resolve real trip tokens.</p>
        )}
      </div>
    </section>
  );
}
