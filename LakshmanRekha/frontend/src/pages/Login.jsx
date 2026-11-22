import { useState } from "react";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import InputField from "../components/InputField.jsx";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") || "").trim();
    const password = String(data.get("password") || "");
    const nextErrors = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    if (!password) nextErrors.password = "Enter your password.";

    setErrors(nextErrors);
    setNotice("");
    if (Object.keys(nextErrors).length === 0) {
      setNotice("Sign-in is not connected in this preview. No account was accessed.");
    }
  }

  return (
    <section className="auth-page page-width">
      <div className="auth-city" aria-hidden="true">
        <span className="auth-city__route" />
        <span className="auth-city__point auth-city__point--one" />
        <span className="auth-city__point auth-city__point--two" />
      </div>
      <div className="auth-card">
        <Link to="/app" className="auth-brand">
          <span className="brand__mark"><ShieldCheck size={19} aria-hidden="true" /></span>
          <span>SafeRoute</span>
        </Link>
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Let’s get you there.</h1>
        <p className="auth-card__intro">Sign in to pick up where your next journey begins.</p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <InputField
            id="login-email"
            name="email"
            label="Email address"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            error={errors.email}
          />
          <InputField
            id="login-password"
            name="password"
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="Your password"
            autoComplete="current-password"
            error={errors.password}
            action={
              <button
                type="button"
                className="password-toggle"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((visible) => !visible)}
              >
                {showPassword ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                <span>{showPassword ? "Hide" : "Show"}</span>
              </button>
            }
          />
          {notice && <p className="inline-notice" role="status">{notice}</p>}
          <Button type="submit" className="auth-submit">Continue</Button>
        </form>

        <p className="auth-card__switch">New to SafeRoute? <Link to="/register">Create an account</Link></p>
        <p className="auth-preview-note">Preview only · Your sign-in details are not sent or stored.</p>
        <Link className="auth-skip" to="/app">Explore sample routes without signing in <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
