import { useEffect, useRef, useState } from "react";
import { ArrowLeft, CircleAlert, Dog, MapPin, ShieldAlert, TriangleAlert, Upload } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button.jsx";
import MapView from "../components/MapView.jsx";
import {api} from "../lib/api.js";

const categories = [
  { id: "dark", label: "Dark street", description: "A poorly lit path or block.", Icon: CircleAlert },
  { id: "harassment", label: "Harassment", description: "Unwanted attention or behavior.", Icon: ShieldAlert },
  { id: "isolated", label: "Isolated area", description: "A quiet or empty stretch.", Icon: MapPin },
  { id: "dogs", label: "Stray dogs", description: "Loose or aggressive dogs nearby.", Icon: Dog },
];

const severityLabels = ["LOW", "LOW", "MEDIUM", "HIGH", "HIGH"];

export default function Report() {
  const dialogRef = useRef(null);
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState("");
  const [severity, setSeverity] = useState(0);
  const [notice, setNotice] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [photoName, setPhotoName] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    const focusable = () => [...dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])')]
      .filter((element) => element.getClientRects().length > 0);
    const first = dialog.querySelector(step === 1 ? ".category-option" : ".severity-option");
    (first || focusable()[0])?.focus();
    function handleDialogKeys(event) {
      if (event.key === "Escape") {
        navigate("/app");
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem?.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem?.focus();
      }
    }
    window.addEventListener("keydown", handleDialogKeys);
    return () => window.removeEventListener("keydown", handleDialogKeys);
  }, [navigate, step]);

  async function submitReport(event) {
    event.preventDefault();
    if (!category || !severity) return;
    setNotice("");
    try {
      await api("/reports", {
        method: "POST",
        body: JSON.stringify({ category, severity: severityLabels[severity - 1].toLowerCase() }),
      });
      setSubmitted(true);
      setNotice("Report submitted. It is saved for admin review.");
    } catch (error) {
      setNotice(error.message);
    }
  }

  return (
    <section className="report-page page-width">
      <div className="report-map" aria-label="Sample map behind report form"><MapView selectedRoute="safest" /></div>
      <div ref={dialogRef} className="report-sheet" role="dialog" aria-modal="true" aria-labelledby="report-title">
        <Link to="/app" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> Back to map</Link>
        <div className="report-sheet__heading">
          <span className="report-sheet__icon"><TriangleAlert size={20} aria-hidden="true" /></span>
          <div>
            <p className="eyebrow">ANONYMOUS COMMUNITY REPORT</p>
            <h1 id="report-title">{submitted ? "Thanks for looking out." : "Report a hazard."}</h1>
            <p>{submitted ? notice : "Two quick steps. No name or exact location is collected."}</p>
          </div>
        </div>

        {!submitted && (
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
                  {Array.from({ length: 5 }, (_, index) => index + 1).map((level) => (
                    <button
                      type="button"
                      key={level}
                      className={`severity-option severity-option--${level <= 2 ? "low" : level === 3 ? "medium" : "high"}${severity === level ? " severity-option--selected" : ""}`}
                      aria-pressed={severity === level}
                      aria-label={`Severity ${level} of 5`}
                      onClick={() => setSeverity(level)}
                    >
                      <strong>{level}</strong>
                    </button>
                  ))}
                </div>
                <p className="severity-caption">
                  <span>1 · LOW</span><span>3 · MEDIUM</span><span>5 · HIGH</span>
                </p>
                <label className="photo-upload">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(event) => setPhotoName(event.target.files?.[0]?.name || "")}
                  />
                  <Upload size={17} aria-hidden="true" />
                  <span><strong>{photoName || "Add a photo (optional)"}</strong><small>Preview only · photos are not sent or stored</small></span>
                </label>
                <div className="report-privacy-note">
                  <span className="anonymous-indicator" aria-hidden="true">✓</span>
                  <span><strong>ANONYMOUS REPORTING IS ON</strong><small>Reports are always submitted without your name or exact location.</small></span>
                </div>
                {notice && <p className="inline-notice" role="alert">{notice}</p>}
                <Button type="submit" className="report-submit" disabled={!severity}>
                  Submit anonymous report <span aria-hidden="true">→</span>
                </Button>
              </fieldset>
            )}
          </form>
        )}

        {submitted && (
          <div className="report-confirmation" role="status">
            <p><strong>Thank you.</strong> Your report has been saved for review. This is not an emergency service.</p>
            <Button to="/app" variant="outline">Back to route map</Button>
          </div>
        )}
      </div>
    </section>
  );
}
