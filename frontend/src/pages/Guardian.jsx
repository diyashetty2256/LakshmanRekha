import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, Clock3, MapPin, Share2, ShieldAlert, ShieldCheck } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import Button from "../components/Button.jsx";
import MapView from "../components/MapView.jsx";
import { demoRoutes } from "../data/demoRoutes.js";

function formatTime(seconds) {
  return `00:${String(seconds).padStart(2, "0")}`;
}

export default function Guardian() {
  const location = useLocation();
  const routeId = location.state?.routeId || "safest";
  const route = location.state?.route || demoRoutes.find((item) => item.id === routeId) || demoRoutes[0];
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [checkedIn, setCheckedIn] = useState(false);
  const [checkinVisible, setCheckinVisible] = useState(true);
  const [showSosNotice, setShowSosNotice] = useState(false);
  const [shareMessage, setShareMessage] = useState("");
  const safeButtonRef = useRef(null);
  const dismissButtonRef = useRef(null);
  const liveUrl = `${window.location.origin}/live/sr-preview`;

  useEffect(() => {
    if (checkedIn || !checkinVisible || secondsLeft === 0) return undefined;
    const timerId = window.setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000);
    return () => window.clearTimeout(timerId);
  }, [checkedIn, checkinVisible, secondsLeft]);

  useEffect(() => {
    if (secondsLeft === 0) setCheckinVisible(false);
  }, [secondsLeft]);

  useEffect(() => {
    if (!checkinVisible) return undefined;
    safeButtonRef.current?.focus();
    function handleCheckinKeys(event) {
      if (event.key === "Escape") {
        setSecondsLeft(0);
        setCheckinVisible(false);
      }
      if (event.key === "Tab") {
        const first = safeButtonRef.current;
        const last = dismissButtonRef.current;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    }
    window.addEventListener("keydown", handleCheckinKeys);
    return () => window.removeEventListener("keydown", handleCheckinKeys);
  }, [checkinVisible]);

  async function shareLink() {
    setShareMessage("");
    try {
      await navigator.clipboard.writeText(liveUrl);
      setShareMessage("Sample link copied. It does not share your live location.");
    } catch {
      setShareMessage("Copy was unavailable. The sample link is shown below so you can copy it manually.");
    }
  }

  function confirmSafe() {
    setCheckedIn(true);
    setCheckinVisible(false);
  }

  function dismissCheckin() {
    setSecondsLeft(0);
    setCheckinVisible(false);
  }

  return (
    <section className="guardian-page page-width">
      <Link to="/app" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> Back to route options</Link>
      <div className="guardian-heading">
        <div>
          <p className="eyebrow">GUARDIAN MODE · PREVIEW</p>
          <h1>Your trip, with someone in your corner.</h1>
        </div>
        <span className="preview-tag"><span aria-hidden="true" /> GPS NOT CONNECTED</span>
      </div>

      <div className="guardian-layout">
        <div className="guardian-map">
          <MapView
            selectedRoute={route.id}
            routeCoordinates={route.coordinates}
            originLabel={location.state?.origin || "Start"}
            destinationLabel={location.state?.destination || "Destination"}
          />
          <div className="guardian-map__status">
            <span className="status-dot" aria-hidden="true" />
            <span><strong>Sample trip</strong><small>Location sharing is off</small></span>
          </div>
        </div>

        <aside className="guardian-side">
          <article className="checkin-card" aria-live="polite">
            <div className="checkin-card__top">
              <span className="checkin-card__icon">{checkedIn ? <Check size={21} aria-hidden="true" /> : <Clock3 size={21} aria-hidden="true" />}</span>
              <span className="checkin-timer">{checkedIn ? "DONE" : formatTime(secondsLeft)}</span>
            </div>
            <p className="eyebrow">{checkedIn ? "CHECK-IN COMPLETE · PREVIEW" : "30-SECOND CHECK-IN · PREVIEW"}</p>
            <h2>{checkedIn ? "Glad you checked in." : "Are you OK?"}</h2>
            <p>{checkedIn ? "This confirmation stays in this browser only." : secondsLeft === 0 ? "Timer ended in preview. No one was notified." : "Tap below to confirm you’re okay. No check-in is sent to anyone."}</p>
            {!checkedIn && (
              <Button type="button" className="safe-checkin-button" onClick={() => setCheckedIn(true)}>
                <ShieldCheck size={19} aria-hidden="true" /> I’m Safe
              </Button>
            )}
          </article>

          <div className="guardian-share">
            <div><h2>Share a live link</h2><p>Share controls are a preview; no GPS data is attached.</p></div>
            <Button type="button" variant="outline" className="share-button" onClick={shareLink}>
              <Share2 size={17} aria-hidden="true" /> Share Live Link
            </Button>
            <label className="share-url-label" htmlFor="guardian-share-link">Sample share link</label>
            <input id="guardian-share-link" className="share-url" readOnly value={liveUrl} onFocus={(event) => event.target.select()} />
            {shareMessage && <p className="share-status" role="status">{shareMessage}</p>}
          </div>

          <div className="trip-summary">
            <span className="safety-token safety-token--unknown"><span className="safety-token__dot" /> Safety unknown</span>
            <p><MapPin size={15} aria-hidden="true" /> {route.duration} <span aria-hidden="true">·</span> {route.distance}</p>
          </div>
        </aside>
      </div>

      {showSosNotice && (
        <div className="sos-notice" role="alert">
          <ShieldAlert size={20} aria-hidden="true" />
          <div><strong>Emergency services are not connected.</strong><p>If you need urgent help, call your local emergency number directly.</p></div>
          <button type="button" onClick={() => setShowSosNotice(false)}>Dismiss</button>
        </div>
      )}
      {checkinVisible && (
        <section className="checkin-overlay" role="dialog" aria-modal="true" aria-labelledby="checkin-overlay-title">
          <div className="checkin-overlay__card">
            <p className="eyebrow">30-SECOND CHECK-IN · PREVIEW ONLY</p>
            <span className="checkin-overlay__timer" aria-live="off">{formatTime(secondsLeft)}</span>
            <h2 id="checkin-overlay-title">Are you OK?</h2>
            <p>This timer is only on this screen. No one is tracking this trip or waiting for your response.</p>
            <button type="button" ref={safeButtonRef} className="button safe-checkin-button" onClick={confirmSafe}>
              <ShieldCheck size={21} aria-hidden="true" /> I’m Safe
            </button>
            <button type="button" ref={dismissButtonRef} className="checkin-overlay__dismiss" onClick={dismissCheckin}>
              Not right now
            </button>
          </div>
        </section>
      )}
      <div className="sos-dock">
        <button type="button" className="sos-button" onClick={() => setShowSosNotice(true)}>
          <ShieldAlert size={21} aria-hidden="true" /> SOS Emergency
        </button>
        <p>Not connected to emergency services in this preview.</p>
      </div>
    </section>
  );
}
