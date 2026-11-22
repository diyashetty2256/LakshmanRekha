import { useState } from "react";
import {
  Bike,
  CarFront,
  Clock3,
  Footprints,
  MapPin,
  Navigation,
  TriangleAlert,
} from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import InputField from "../components/InputField.jsx";
import MapView from "../components/MapView.jsx";
import { demoRoutes as routeOptions } from "../data/demoRoutes.js";

const travelModes = [
  { id: "walk", label: "Walk", Icon: Footprints },
  { id: "bike", label: "Bike", Icon: Bike },
  { id: "car", label: "Car", Icon: CarFront },
];

function RouteCard({ route, selected, onSelect }) {
  return (
    <article className={`route-card${selected ? " route-card--selected" : ""}`}>
      <button
        type="button"
        className="route-card__select"
        onClick={onSelect}
        aria-pressed={selected}
        aria-label={`${route.name}, ${route.score} · ${route.rating}, ${route.duration}, ${route.distance}. Select this route.`}
      >
        <span className="route-card__topline">
          <span className="route-card__name">{route.name}{route.id === "safest" && <span className="recommend-label">RECOMMENDED</span>}</span>
          <span className={`route-score route-score--${route.rating.toLowerCase()}`}>
            <span className="route-score__number">{route.score}</span>
            <span>· {route.rating}</span>
          </span>
        </span>
        <span className="route-card__stats">
          <span><Clock3 size={15} aria-hidden="true" />{route.duration}</span>
          <span><Navigation size={14} aria-hidden="true" />{route.distance}</span>
        </span>
        <span className="route-card__why"><span>Why this route?</span> {route.reason}</span>
      </button>
      <Link className="route-card__breakdown" to={`/route/${route.id}`}>
        View Safety Breakdown <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

export default function Home() {
  const [origin, setOrigin] = useState("Seven Dials, London");
  const [destination, setDestination] = useState("Covent Garden");
  const [mode, setMode] = useState("walk");
  const [timeOfDay, setTimeOfDay] = useState("now");
  const [selectedRoute, setSelectedRoute] = useState("safest");
  const [notice, setNotice] = useState("");
  const [errors, setErrors] = useState({});

  function handleSearch(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!origin.trim()) nextErrors.origin = "Enter a starting point.";
    if (!destination.trim()) nextErrors.destination = "Enter a destination.";
    if (origin.trim() && destination.trim() && origin.trim().toLowerCase() === destination.trim().toLowerCase()) {
      nextErrors.destination = "Choose a different destination.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSelectedRoute("safest");
      setNotice("Sample routes refreshed. Live directions and safety data are not connected in this preview.");
    } else {
      setNotice("");
    }
  }

  return (
    <section className="planner-page page-width">
      <div className="page-heading planner-heading">
        <div>
          <p className="eyebrow">YOUR WAY HOME, WITH MORE CONTEXT</p>
          <h1>Choose the way that feels right.</h1>
          <p className="page-heading__description">Compare sample routes by safety, time and distance.</p>
        </div>
        <span className="preview-tag"><span aria-hidden="true" /> DEMO DATA</span>
      </div>

      <form className="search-panel" onSubmit={handleSearch} noValidate>
        <div className="search-locations">
          <InputField
            id="route-origin"
            label="From"
            type="text"
            value={origin}
            onChange={(event) => setOrigin(event.target.value)}
            icon={<MapPin size={17} />}
            error={errors.origin}
            autoComplete="off"
          />
          <span className="search-locations__connector" aria-hidden="true" />
          <InputField
            id="route-destination"
            label="To"
            type="text"
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
            icon={<MapPin size={17} />}
            error={errors.destination}
            autoComplete="off"
          />
        </div>
        <div className="search-panel__controls">
          <div className="segmented-control" role="group" aria-label="Travel mode">
            {travelModes.map(({ id, label, Icon }) => (
              <button
                type="button"
                key={id}
                className={`segment${mode === id ? " segment--active" : ""}`}
                aria-pressed={mode === id}
                onClick={() => setMode(id)}
              >
                <Icon size={16} aria-hidden="true" />{label}
              </button>
            ))}
          </div>
          <div className="segmented-control segmented-control--time" role="group" aria-label="Departure time">
            <button type="button" className={`segment${timeOfDay === "now" ? " segment--active" : ""}`} aria-pressed={timeOfDay === "now"} onClick={() => setTimeOfDay("now")}>
              <Clock3 size={15} aria-hidden="true" />Now <span>11:11 PM</span>
            </button>
            <button type="button" className={`segment${timeOfDay === "day" ? " segment--active" : ""}`} aria-pressed={timeOfDay === "day"} onClick={() => setTimeOfDay("day")}>
              Day <span>2:00 PM</span>
            </button>
          </div>
          <Button type="submit" className="search-submit"><span>Update routes</span></Button>
        </div>
        {notice && <p className="inline-notice" role="status">{notice}</p>}
      </form>

      <div className="planner-layout">
        <section className="map-stage" aria-label="Route map and report hazard">
          <MapView selectedRoute={selectedRoute} />
          <Button to="/report" variant="danger-soft" className="map-report">
            <TriangleAlert size={17} aria-hidden="true" /> Report Hazard
          </Button>
          <div className="map-key" aria-label="Map route labels">
            <span><i className="map-key__safe" aria-hidden="true" /> Safe · selected</span>
            <span><i className="map-key__help" aria-hidden="true" /> Nearby help</span>
          </div>
        </section>

        <section className="route-panel" aria-labelledby="route-options-title">
          <div className="route-panel__heading">
            <div>
              <p className="eyebrow">3 OPTIONS · {timeOfDay === "now" ? "NIGHT ROUTES" : "DAY ROUTES"}</p>
              <h2 id="route-options-title">Compare your routes</h2>
            </div>
            <span className="route-panel__mode">{travelModes.find((item) => item.id === mode)?.label}</span>
          </div>
          <div className="route-list">
            {routeOptions.map((route) => (
              <RouteCard
                key={route.id}
                route={route}
                selected={selectedRoute === route.id}
                onSelect={() => setSelectedRoute(route.id)}
              />
            ))}
          </div>
          <p className="route-panel__disclaimer">Scores are sample data—not a guarantee of safety.</p>
          <Button
            to={`/guardian/demo-trip`}
            state={{ routeId: selectedRoute }}
            className="trip-start-button desktop-start-button"
          >
            Start Safe Trip <span aria-hidden="true">→</span>
          </Button>
        </section>
      </div>

      <div className="mobile-action-bar">
        <Button to="/guardian/demo-trip" state={{ routeId: selectedRoute }} className="trip-start-button">
          Start Safe Trip <span aria-hidden="true">→</span>
        </Button>
        <p>Preview only · GPS sharing is off</p>
      </div>
    </section>
  );
}
