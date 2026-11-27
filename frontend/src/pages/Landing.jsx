import { ArrowDown, ArrowRight, Clock3, MapPin, Radio, Shield, ShieldAlert } from "lucide-react";
import Button from "../components/Button.jsx";

const cards = [
  {
    index: "01",
    Icon: MapPin,
    title: "Plan the real route",
    copy: "Compare road distance and estimated travel time before you head out.",
  },
  {
    index: "02",
    Icon: ShieldAlert,
    title: "Share local context",
    copy: "Send an anonymous hazard report for a moderator to review.",
  },
  {
    index: "03",
    Icon: Shield,
    title: "Keep a check-in close",
    copy: "Explore the Guardian trip preview and its check-in controls.",
  },
];

export default function Landing() {
  return (
    <div className="landing-page">
      <section className="hero page-width">
        <div className="hero__copy">
          <div className="hero__kicker"><span className="live-dot" /> FIELD SYSTEM · PREVIEW BUILD</div>
          <h1>Make a plan.<br /><span>Stay in the know.</span></h1>
          <p className="hero__description">
            SafeRoute puts your journey, community context, and check-in tools in one place.
            No guesswork dressed up as a safety score.
          </p>
          <div className="hero__actions">
            <Button to="/app" className="button--large">Open route desk <ArrowRight size={17} /></Button>
            <a className="text-link" href="#how-it-works">How it works <ArrowDown size={15} /></a>
          </div>
          <div className="hero__trust">
            <span className="hero__trust-icon"><Radio size={16} /></span>
            <span>Road routing is connected. Safety data is not verified.</span>
          </div>
        </div>

        <div className="hero-visual hud-frame" aria-label="Illustrated retro map and route display">
          <div className="hero-visual__grid" />
          <div className="hero-visual__label"><span className="live-dot" /> NAVIGATION DISPLAY <span>R-01</span></div>
          <svg className="hero-visual__map" viewBox="0 0 520 390" fill="none" aria-hidden="true">
            <path d="M37 69 155 32l94 31 117-30 123 38v276l-113 16-110-34-117 32-112-40V69Z" fill="#19264A" stroke="#43516F" strokeWidth="2" />
            <path d="m137 52 15 91-25 76 25 139m96-295-14 92 20 61-20 110m112-293 3 81 27 81-13 111M54 129l105-11 88 20 101-26 124 17M47 229l107-10 95 19 105-18 126 21M65 324l107-27 79 17 102-17 108 20" stroke="#43516F" strokeWidth="2" />
            <path d="M102 302c43-34 34-66 89-79 45-11 61-32 84-68 20-31 50-48 103-45" stroke="#F97316" strokeWidth="16" strokeLinecap="round" opacity=".22" />
            <path d="M102 302c43-34 34-66 89-79 45-11 61-32 84-68 20-31 50-48 103-45" stroke="#FBBF24" strokeWidth="4" strokeLinecap="round" strokeDasharray="7 7" />
            <circle cx="102" cy="302" r="13" fill="#FBBF24" stroke="#0B132B" strokeWidth="5" />
            <circle cx="378" cy="110" r="19" fill="#F97316" stroke="#0B132B" strokeWidth="4" />
            <path d="M378 103v14m-7-7h14" stroke="#0B132B" strokeWidth="2" strokeLinecap="square" />
            <circle cx="245" cy="222" r="17" fill="#0B132B" stroke="#FBBF24" strokeWidth="3" />
            <path d="m245 213 2.8 6.1 6.7.7-5 4.5 1.4 6.6-5.9-3.4-5.8 3.4 1.2-6.6-4.9-4.5 6.7-.7 2.8-6.1Z" fill="#FBBF24" />
          </svg>
          <div className="map-callout map-callout--start"><span className="map-callout__pin map-callout__pin--start" /><span><b>ORIGIN POINT</b><small>Waiting for route search</small></span></div>
          <div className="map-callout map-callout--haven"><span className="map-callout__pin map-callout__pin--haven"><Shield size={14} /></span><span><b>SAFETY DATA</b><small>Not available in preview</small></span></div>
          <div className="hero-visual__caption"><Clock3 size={14} /> ETA & DISTANCE ESTIMATES</div>
        </div>
        <div className="hero-telemetry">
          <div>          <span className="telemetry-label">ROUTE STATUS</span><strong>STANDING BY</strong></div>
          <div><span className="telemetry-label">GPS LINK</span><strong>NOT CONNECTED</strong></div>
          <div><span className="telemetry-label">SAFETY SCORE</span><strong className="telemetry-unknown">NO DATA</strong></div>
        </div>
      </section>

      <section className="intro-strip">
        <div className="page-width intro-strip__inner">
          <span className="intro-strip__line" />
          <p>Clear signals. <strong>No made-up certainty.</strong></p>
          <span className="intro-strip__note">A ROUTE PREVIEW, NOT EMERGENCY GUIDANCE</span>
        </div>
      </section>

      <section className="section page-width" id="how-it-works">
        <div className="section-heading">
          <div><p className="eyebrow">TOOLS AT YOUR SIDE</p><h2>One calm place to plan.</h2></div>
          <p>Use what’s here today, and see plainly where the prototype’s data ends.</p>
        </div>
        <div className="feature-grid">
          {cards.map(({ index, Icon, title, copy }) => (
            <article className="feature-card hud-frame" key={index}>
              <span className="feature-card__index">{index} / 03</span>
              <span className="feature-card__icon"><Icon size={20} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{copy}</p>
              <span className="feature-card__rule" />
            </article>
          ))}
        </div>
      </section>

      <section className="how-section">
        <div className="page-width how-section__inner">
          <div className="how-section__heading">
            <p className="eyebrow eyebrow--light">THREE QUICK STEPS</p>
            <h2>Start with<br />what you know.</h2>
            <p>Route comparisons use real road routing. Other context remains clearly marked until verified data is available.</p>
            <Button to="/app" variant="light">Open route desk <ArrowRight size={16} /></Button>
          </div>
          <div className="steps-list">
            {[
              ["01", "Enter your route", "Set an origin and destination."],
              ["02", "Compare estimates", "Check travel time and distance."],
              ["03", "Add local context", "Report a hazard or explore check-in mode."],
            ].map(([number, title, description]) => (
              <article className="step" key={number}>
                <span className="step__number">{number}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
                <ArrowRight className="step__icon" size={18} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-cta page-width">
        <div className="closing-cta__icon"><MapPin size={24} /></div>
        <div><p className="eyebrow">READY WHEN YOU ARE</p><h2>Let’s map your next move.</h2></div>
        <Button to="/app">Start planning <ArrowRight size={16} /></Button>
      </section>
    </div>
  );
}
