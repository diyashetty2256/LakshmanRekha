import { useState } from "react";
import { ArrowLeft, CircleAlert, Dog, MapPin, ShieldAlert, TriangleAlert } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import MapView from "../components/MapView.jsx";

const categories = [
  { id: "dark", label: "Dark street", description: "A poorly lit path or block.", Icon: CircleAlert },
  { id: "harassment", label: "Harassment", description: "Unwanted attention or behavior.", Icon: ShieldAlert },
  { id: "isolated", label: "Isolated area", description: "A quiet or empty stretch.", Icon: MapPin },
  { id: "dogs", label: "Stray dogs", description: "Loose or aggressive dogs nearby.", Icon: Dog },
];

const severities = [
  { id: "low", label: "Low", description: "Worth knowing" },
  { id: "medium", label: "Medium", description: "Use extra care" },
  { id: "high", label: "High", description: "Feels unsafe now" },
];

export default function Report() {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState("");
  const [severity, setSeverity] = useState("");
  const [notice, setNotice] = useState("");

  function submitReport(event) {
    event.preventDefault();
    if (!category || !severity) return;
    setNotice("Preview only: this report was not sent, stored, or attached to your location.");
  }

  return (
    <section className="report-page page-width">
      <div className="report-map" aria-label="Sample map behind report form"><MapView selectedRoute="safest" /></div>
      <div className="report-sheet">
        <Link to="/app" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> Back to map</Link>
        <div className="report-sheet__heading">
          <span className="report-sheet__icon"><TriangleAlert size={20} aria-hidden="true" /></span>
          <div>
            <p className="eyebrow">ANONYMOUS COMMUNITY REPORT</p>
            <h1>{notice ? "Thanks for looking out." : "Report a hazard."}</h1>
            <p>{notice || "Choose what you noticed. No name or exact location is collected in this preview."}</p>
          </div>
        </div>

        {!notice && (
          <form onSubmit={submitReport}>
            <div className="step-indicator" aria-label={`Step ${step} of 2`}>
              <span className={step === 1 ? "step-indicator__active" : ""}>1 <span>What happened?</span></span>
              <i aria-hidden="true" />
              <span className={step === 2 ? "step-indicator__active" : ""}>2 <span>How serious?</span></span>
            </div>

            {step === 1 ? (
              <fieldset className="report-categories">
                <legend>Choose a category</legend>
                <div className="category-grid">
                  {categories.map(({ id, label, description, Icon }) => (
                    <button
                      type="button"
                      key={id}
                      className={`category-option${category === id ? " category-option--selected" : ""}`}
                      aria-pressed={category === id}
                      onClick={() => {
                        setCategory(id);
                        setStep(2);
                      }}
                    >
                      <Icon size={20} aria-hidden="true" />
                      <span>{label}</span>
                      <small>{description}</small>
                    </button>
                  ))}
                </div>
              </fieldset>
            ) : (
              <fieldset className="report-severity">
                <legend>How serious is it?</legend>
                <p className="selected-category">
                  {categories.find((item) => item.id === category)?.label}
                  <button type="button" onClick={() => setStep(1)}>Change category</button>
                </p>
                <div className="severity-options">
                  {severities.map(({ id, label, description }) => (
                    <button
                      type="button"
                      key={id}
                      className={`severity-option severity-option--${id}${severity === id ? " severity-option--selected" : ""}`}
                      aria-pressed={severity === id}
                      onClick={() => setSeverity(id)}
                    >
                      <strong>{label}</strong><span>{description}</span>
                    </button>
                  ))}
                </div>
                <p className="report-privacy-note">Submissions are anonymous in the planned product. This preview does not send reports.</p>
                <Button type="submit" className="report-submit" disabled={!severity}>
                  Submit Anonymously
                </Button>
              </fieldset>
            )}
          </form>
        )}

        {notice && (
          <div className="report-confirmation" role="status">
            <p><strong>Nothing was shared.</strong> Connect a reporting service before using this for real-world incidents.</p>
            <Button to="/app" variant="outline">Back to route map</Button>
          </div>
        )}
      </div>
    </section>
  );
}
