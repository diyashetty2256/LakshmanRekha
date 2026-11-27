import { useState } from "react";
import {
  Bike,
  CarFront,
  Clock3,
  Footprints,
  Info,
  MapPin,
  Moon,
  Navigation,
  Sun,
  TriangleAlert,
} from "lucide-react";
import Button from "../components/Button.jsx";
import InputField from "../components/InputField.jsx";
import MapView from "../components/MapView.jsx";
import { api } from "../lib/api.js";

const modes = [
  { id: "walk", label: "Walk", Icon: Footprints },
  { id: "bike", label: "Bike", Icon: Bike },
  { id: "car", label: "Car", Icon: CarFront },
];
const factors = ["Lighting", "Incident reports", "Isolation", "Help proximity", "Crowd activity"];

function RouteCard({ route, index, selected, onSelect }) {
  return (
    <article className={`route-card${selected ? " route-card--selected" : ""}`}>
      <button
        type="button"
        className="route-card__select"
        onClick={onSelect}
        aria-pressed={selected}
      >
        <span className="route-card__topline">
          <span className="route-card__identity">
            <span className="route-card__index">0{index + 1}</span>
            <span className="route-card__name">{route.name || "Route option"}</span>
          </span>
          <span className="safety-token safety-token--unknown">
            <span className="safety-token__dot" />
            Safety unknown
          </span>
        </span>
        <span className="route-card__stats">
          <span><Clock3 size={15} aria-hidden="true" />{route.duration}</span>
          <span><Navigation size={14} aria-hidden="true" />{route.distance}</span>
        </span>
        <span className="route-card__why">
          {route.reason || "Road-route estimate. Verified safety information is not available."}
        </span>
      </button>
    </article>
  );
}

export default function Home() {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [mode, setMode] = useState("walk");
  const [travelTime, setTravelTime] = useState("night");
  const [routes, setRoutes] = useState([]);
  const [selected, setSelected] = useState(0);
  const [notice, setNotice] = useState("");
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [showHud, setShowHud] = useState(false);

  async function handleSearch(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!origin.trim()) nextErrors.origin = "Enter a starting point.";
    if (!destination.trim()) nextErrors.destination = "Enter a destination.";
    setErrors(nextErrors);
    setNotice("");
    if (Object.keys(nextErrors).length) return;

    setBusy(true);
    try {
      const data = await api("/routes/search", {
        method: "POST",
        body: JSON.stringify({ origin, destination, travelMode: mode }),
      });
      setRoutes(data.routes);
      setSelected(0);
      setNotice(data.notice || "");
    } catch (error) {
      setNotice(error.message);
    } finally {
      setBusy(false);
    }
  }

  const active = routes[selected];

  return (
    <section className="planner-page page-width">
      <div className="page-heading planner-heading">
        <div>
          <p className="eyebrow"><span className="eyebrow__index">01</span> ROUTE PLANNING DESK</p>
          <h1>Find your way.<br /><span>Know what we know.</span></h1>
          <p className="page-heading__description">
            Compare real road routes with clear travel estimates. Safety data is not verified yet.
          </p>
        </div>
        <span className="preview-tag"><span aria-hidden="true" /> ROUTE ESTIMATES ONLY</span>
      </div>

      <form className="search-panel hud-frame" onSubmit={handleSearch} noValidate>
        <div className="search-panel__topline">
          <p className="eyebrow">SET YOUR DESTINATION</p>
          <span className="search-panel__step">A → B</span>
        </div>
        <div className="search-locations">
          <InputField
            id="route-origin"
            label="From"
            value={origin}
            onChange={(event) => setOrigin(event.target.value)}
            placeholder="Your starting point"
            icon={<MapPin size={17} />}
            error={errors.origin}
            autoComplete="off"
          />
          <span className="search-locations__connector" aria-hidden="true" />
          <InputField
            id="route-destination"
            label="To"
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
            placeholder="Where are you headed?"
            icon={<MapPin size={17} />}
            error={errors.destination}
            autoComplete="off"
          />
        </div>
        <div className="search-panel__controls">
          <div className="search-control-group">
            <span className="control-caption">TRAVEL MODE</span>
            <div className="segmented-control" role="group" aria-label="Travel mode">
              {modes.map(({ id, label, Icon }) => (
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
          </div>
          <div className="search-control-group">
            <span className="control-caption">PLANNING TIME</span>
            <div className="segmented-control time-control" role="group" aria-label="Planning time">
              <button
                type="button"
                className={`segment${travelTime === "day" ? " segment--active" : ""}`}
                aria-pressed={travelTime === "day"}
                aria-label="Day, 2:00 PM"
                onClick={() => setTravelTime("day")}
              >
                <Sun size={15} aria-hidden="true" /><span>Day<small className="segment__time">2:00 PM</small></span>
              </button>
              <button
                type="button"
                className={`segment${travelTime === "night" ? " segment--active" : ""}`}
                aria-pressed={travelTime === "night"}
                aria-label="Night, 11:00 PM"
                onClick={() => setTravelTime("night")}
              >
                <Moon size={15} aria-hidden="true" /><span>Night<small className="segment__time">11:00 PM</small></span>
              </button>
            </div>
          </div>
          <Button type="submit" className="search-submit" disabled={busy}>
            {busy ? "Finding routes…" : "Find routes"} <span aria-hidden="true">→</span>
          </Button>
        </div>
        <p className="search-panel__note">Day / night is a planning reminder only; verified time-based safety weighting is not available.</p>
        {notice && <p className="inline-notice" role="status">{notice}</p>}
      </form>

      <div className="planner-layout">
        <section className="map-stage hud-frame" aria-label="Route map and report hazard">
          <div className="module-heading">
            <div>            <p className="eyebrow">MAP DISPLAY</p><h2>Route radar</h2></div>
            <span className="map-stage__coordinates">MAP CENTER · DEMO</span>
          </div>
          <MapView routeCoordinates={active?.coordinates} originLabel={origin} destinationLabel={destination} />
          <Button to="/report" variant="danger-soft" className="map-report">
            <TriangleAlert size={16} aria-hidden="true" /> Report a hazard
          </Button>
          <div className="map-key">
            <span><i className="map-key__safe" /> Route estimate</span>
            <span><i className="map-key__help" /> Start / end</span>
            <span className="map-key__note">Map tiles by OpenStreetMap</span>
          </div>
        </section>

        <section className="route-panel hud-frame" aria-labelledby="route-options-title">
          <div className="route-panel__heading">
            <div><p className="eyebrow">YOUR OPTIONS</p><h2 id="route-options-title">Compare routes</h2></div>
            <span className="route-panel__mode">{modes.find((item) => item.id === mode)?.label}</span>
          </div>
          {routes.length ? (
            <div className="route-list">
              {routes.map((route, index) => (
                <RouteCard
                  key={route.id || index}
                  route={route}
                  index={index}
                  selected={selected === index}
                  onSelect={() => setSelected(index)}
                />
              ))}
            </div>
          ) : (
            <div className="route-empty">
              <span className="route-empty__icon"><Navigation size={22} aria-hidden="true" /></span>
              <h3>Your routes will appear here</h3>
              <p>Enter a start and destination to compare road distance and estimated travel time.</p>
              <span className="route-empty__hint"><Info size={14} aria-hidden="true" />Safety scores are not available in this preview.</span>
            </div>
          )}
          {active && (
            <Button
              to="/guardian/demo-trip"
              state={{ routeId: active.id, route: active, origin, destination }}
              className="trip-start-button"
            >
              Start Guardian trip <span aria-hidden="true">→</span>
            </Button>
          )}
          <p className="route-panel__disclaimer">
            Route metrics are estimates. This prototype has no verified crime, incident, lighting, or help-point dataset.
          </p>
        </section>
      </div>

      <button
        type="button"
        className={`guardian-hud-toggle${showHud ? " guardian-hud-toggle--open" : ""}`}
        aria-expanded={showHud}
        aria-controls="guardian-hud-panel"
        onClick={() => setShowHud((shown) => !shown)}
      >
        <span className="guardian-hud-toggle__orb"><ActivityIcon /></span>
        <span><strong>Guardian HUD</strong><small>{showHud ? "Context factors" : "Tap for context breakdown"}</small></span>
        <span className="guardian-hud-toggle__arrow" aria-hidden="true">{showHud ? "−" : "+"}</span>
      </button>
      {showHud && (
        <aside className="guardian-hud-panel hud-frame" id="guardian-hud-panel">
          <div className="module-heading">
            <div><p className="eyebrow">FIVE-FACTOR CHECK</p><h2>Safety context</h2></div>
            <span className="safety-token safety-token--unknown"><span className="safety-token__dot" /> Not verified</span>
          </div>
          <p className="guardian-hud-panel__intro">These factors are shown for transparency. No scores are calculated without a verified data source.</p>
          <div className="factor-list">
            {factors.map((factor) => (
              <div className="factor-row" key={factor}>
                <span>{factor}</span>
                <span className="factor-row__track"><i /></span>
                <strong>NO DATA</strong>
              </div>
            ))}
          </div>
        </aside>
      )}
    </section>
  );
}

function ActivityIcon() {
  return <Clock3 size={17} aria-hidden="true" />;
}
