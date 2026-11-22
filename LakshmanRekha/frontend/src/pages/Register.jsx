import { useState } from "react";
import { Eye, EyeOff, ShieldCheck, UserRoundPlus } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import InputField from "../components/InputField.jsx";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const password = String(data.get("password") || "");
    const confirmation = String(data.get("confirmPassword") || "");
    const contactName = String(data.get("contactName") || "").trim();
    const contactPhone = String(data.get("contactPhone") || "").trim();
    const nextErrors = {};

    if (name.length < 2) nextErrors.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    if (password.length < 8) nextErrors.password = "Use at least 8 characters.";
    if (!confirmation || confirmation !== password) nextErrors.confirmPassword = "Passwords must match.";
    if (data.get("terms") !== "on") nextErrors.terms = "Please accept the terms to continue.";
    if (contactName && !contactPhone) nextErrors.contactPhone = "Add a phone number or clear the contact name.";
    if (!contactName && contactPhone) nextErrors.contactName = "Add a contact name or clear the phone number.";
    if (contactPhone && !/^\+?[\d ()-]{7,20}$/.test(contactPhone)) nextErrors.contactPhone = "Enter a valid phone number.";

    setErrors(nextErrors);
    setNotice("");
    if (Object.keys(nextErrors).length === 0) {
      setNotice("This preview does not create accounts or save contacts. Nothing was sent or stored.");
    }
  }

  return (
    <section className="auth-page page-width">
      <div className="auth-city" aria-hidden="true">
        <span className="auth-city__route" />
        <span className="auth-city__point auth-city__point--one" />
        <span className="auth-city__point auth-city__point--two" />
      </div>
      <div className="auth-card auth-card--register">
        <Link to="/app" className="auth-brand">
          <span className="brand__mark"><ShieldCheck size={19} aria-hidden="true" /></span>
          <span>SafeRoute</span>
        </Link>
        <p className="eyebrow">A LITTLE MORE PEACE OF MIND</p>
        <h1>Let’s make a plan.</h1>
        <p className="auth-card__intro">Create an account and choose someone to keep in your corner.</p>

        <form className="auth-form auth-form--register" onSubmit={handleSubmit} noValidate>
          <InputField id="register-name" name="name" label="Full name" placeholder="Your name" autoComplete="name" error={errors.name} />
          <InputField id="register-email" name="email" label="Email address" type="email" placeholder="you@example.com" autoComplete="email" error={errors.email} />
          <InputField
            id="register-password"
            name="password"
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="At least 8 characters"
            autoComplete="new-password"
            error={errors.password}
            action={
              <button type="button" className="password-toggle" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((visible) => !visible)}>
                {showPassword ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                <span>{showPassword ? "Hide" : "Show"}</span>
              </button>
            }
          />
          <InputField
            id="register-confirm-password"
            name="confirmPassword"
            label="Confirm password"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Enter it again"
            autoComplete="new-password"
            error={errors.confirmPassword}
            action={
              <button type="button" className="password-toggle" aria-label={showConfirmPassword ? "Hide confirmation" : "Show confirmation"} onClick={() => setShowConfirmPassword((visible) => !visible)}>
                {showConfirmPassword ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                <span>{showConfirmPassword ? "Hide" : "Show"}</span>
              </button>
            }
          />

          <section className="contact-setup" aria-labelledby="contact-setup-title">
            <div className="contact-setup__heading">
              <span className="contact-setup__icon"><UserRoundPlus size={17} aria-hidden="true" /></span>
              <div>
                <h2 id="contact-setup-title">Add a trusted contact</h2>
                <p>Optional · one person to keep in your corner.</p>
              </div>
            </div>
            <div className="contact-setup__fields">
              <InputField id="trusted-contact-name" name="contactName" label="Their name" placeholder="Contact name" autoComplete="off" error={errors.contactName} />
              <InputField id="trusted-contact-phone" name="contactPhone" label="Phone number" type="tel" placeholder="+1 555 010 1234" autoComplete="tel" error={errors.contactPhone} />
            </div>
          </section>

          <div className="terms-field">
            <label className="checkbox-label" htmlFor="register-terms">
              <input id="register-terms" name="terms" type="checkbox" />
              <span>I agree to the <span className="terms-copy">terms and conditions</span>.</span>
            </label>
            {errors.terms && <span className="sr-field__message sr-field__message--error" role="alert">{errors.terms}</span>}
          </div>
          {notice && <p className="inline-notice" role="status">{notice}</p>}
          <Button type="submit" className="auth-submit">Continue</Button>
        </form>
        <Link className="auth-skip" to="/app">Skip for now · explore sample routes <span aria-hidden="true">→</span></Link>
        <p className="auth-card__switch">Already have an account? <Link to="/login">Sign in</Link></p>
        <p className="auth-preview-note">Preview only · Accounts and contacts are not saved.</p>
      </div>
    </section>
  );
}
