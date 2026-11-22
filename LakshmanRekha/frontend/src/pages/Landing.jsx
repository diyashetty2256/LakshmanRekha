import {
  ArrowDown,
  ArrowRight,
  Clock3,
  HeartHandshake,
  MapPin,
  Navigation,
  Shield,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Button from "../components/Button.jsx";
import FeatureCard from "../components/FeatureCard.jsx";

const features = [
  {
    icon: Clock3,
    eyebrow: "Context matters",
    title: "Time-aware safety score",
    description:
      "A route can feel different after dark. See safety context designed to reflect when you travel.",
  },
  {
    icon: MapPin,
    eyebrow: "Help along the way",
    title: "Safe-haven corridor",
    description:
      "Keep nearby hospitals, police stations and other potential help points in view as you plan.",
  },
  {
    icon: HeartHandshake,
    eyebrow: "You're not alone",
    title: "Live Guardian Mode",
    description:
      "A future check-in experience to help trusted people follow your journey and know when you arrive.",
  },
];

const steps = [
  { number: "01", title: "Choose your journey", description: "Tell us where you’re starting, where you’re headed and when." },
  { number: "02", title: "Compare what matters", description: "Review route options with safety context—not distance alone." },
  { number: "03", title: "Travel with more confidence", description: "Keep helpful places and the people you trust close by." },
];

export default function Landing() {
  return (
    <>
      <section className="hero page-width">
        <div className="hero__copy">
          <div className="hero__kicker"><span className="live-dot" /> A more thoughtful way to get there</div>
          <h1>Is this route actually <span>safe right now?</span></h1>
          <p className="hero__description">
            Your journey is about more than getting there fast. SafeRoute is being built to help
            you choose a path with a little more context, care and confidence.
          </p>
          <div className="hero__actions">
            <Button to="/home" className="button--large">
              Find a Safe Route <ArrowRight size={17} />
            </Button>
            <a className="text-link" href="#how-it-works">See how it works <ArrowDown size={15} /></a>
          </div>
          <div className="hero__trust">
            <span className="hero__trust-icon"><ShieldCheck size={16} /></span>
            <span>Designed around the way you feel on the journey.</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Illustration of a thoughtfully planned route">
          <div className="hero-visual__grid" />
          <div className="hero-visual__label"><span className="live-dot" /> YOUR JOURNEY, WITH CONTEXT</div>
          <svg className="hero-visual__map" viewBox="0 0 520 390" fill="none" aria-hidden="true">
            <path d="M37 69 155 32l94 31 117-30 123 38v276l-113 16-110-34-117 32-112-40V69Z" fill="#F5F8F5" stroke="#DCE6E1" strokeWidth="2" />
            <path d="m137 52 15 91-25 76 25 139m96-295-14 92 20 61-20 110m112-293 3 81 27 81-13 111M54 129l105-11 88 20 101-26 124 17M47 229l107-10 95 19 105-18 126 21M65 324l107-27 79 17 102-17 108 20" stroke="#DFE8E3" strokeWidth="2" />
            <path d="M102 302c43-34 34-66 89-79 45-11 61-32 84-68 20-31 50-48 103-45" stroke="#BCE4D8" strokeWidth="16" strokeLinecap="round" />
            <path d="M102 302c43-34 34-66 89-79 45-11 61-32 84-68 20-31 50-48 103-45" stroke="#137E73" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 1" />
            <circle cx="102" cy="302" r="13" fill="#fff" stroke="#137E73" strokeWidth="5" />
            <circle cx="378" cy="110" r="19" fill="#137E73" />
            <path d="M378 103v14m-7-7h14" stroke="white" strokeWidth="2" strokeLinecap="round" />
            <circle cx="245" cy="222" r="17" fill="#fff" stroke="#E4A84E" strokeWidth="3" />
            <path d="m245 213 2.8 6.1 6.7.7-5 4.5 1.4 6.6-5.9-3.4-5.8 3.4 1.2-6.6-4.9-4.5 6.7-.7 2.8-6.1Z" fill="#E4A84E" />
          </svg>
          <div className="map-callout map-callout--start"><span className="map-callout__pin map-callout__pin--start" /><span><b>Your starting point</b><small>Plan from where you are</small></span></div>
          <div className="map-callout map-callout--haven"><span className="map-callout__pin map-callout__pin--haven"><Shield size={14} /></span><span><b>Help along the way</b><small>Safe-haven corridor</small></span></div>
          <div className="hero-visual__caption"><Sparkles size={14} /> A preview of what’s ahead</div>
        </div>
      </section>

      <section className="intro-strip">
        <div className="page-width intro-strip__inner">
          <span className="intro-strip__line" />
          <p>Because the <strong>best route</strong> isn’t always the shortest one.</p>
          <span className="intro-strip__note">A SAFER JOURNEY STARTS WITH A BETTER QUESTION</span>
        </div>
      </section>

      <section className="section page-width" id="features">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Built with your journey in mind</p>
            <h2>More than a line on a map.</h2>
          </div>
          <p>Little details can make a big difference to how a journey feels. We’re bringing them together in one place.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => <FeatureCard key={feature.title} {...feature} />)}
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="page-width how-section__inner">
          <div className="how-section__heading">
            <p className="eyebrow eyebrow--light">Simple by design</p>
            <h2>A little more thought<br />at every step.</h2>
            <p>SafeRoute is being built to make safety part of the plan—not an afterthought.</p>
            <Button to="/home" variant="light">Start planning <ArrowRight size={16} /></Button>
          </div>
          <div className="steps-list">
            {steps.map((step) => (
              <article className="step" key={step.number}>
                <span className="step__number">{step.number}</span>
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
                <Navigation className="step__icon" size={18} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-cta page-width">
        <div className="closing-cta__icon"><ShieldCheck size={25} /></div>
        <div><p className="eyebrow">Your next journey</p><h2>Let’s make the way there feel better.</h2></div>
        <Button to="/home">Find a Safe Route <ArrowRight size={16} /></Button>
      </section>
    </>
  );
}
