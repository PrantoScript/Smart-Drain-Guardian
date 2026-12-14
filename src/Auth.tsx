
import { useState } from "react";

type UserRole = "citizen" | "admin";

type AuthProps = {
  onLogin: (role: UserRole) => void;
  onBack: () => void;
};

export default function Auth({ onLogin, onBack }: AuthProps) {
  const [mode, setMode] = useState<"citizen" | "admin">("citizen");
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const password = String(data.get("password") || "");
    const email = String(data.get("email") || "");

    if (!isLogin && password !== data.get("confirmPassword")) {
      setError("Passwords do not match.");
      return;
    }

    if (mode === "admin") {
      if (
        email === "admin@drainguardian.com" &&
        password === "admin123"
      ) {
        onLogin("admin");
      } else {
        setError("Invalid demo admin credentials.");
      }
      return;
    }

    onLogin("citizen");
  }

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <div className="brand">🌊 SMART DRAIN GUARDIAN</div>

        <div className="visual-content">
          <span className="eyebrow">
            SMART CITY • SMART FUTURE
          </span>

          <h1>Protecting Our Cities, One Drain at a Time.</h1>

          <p>
            Intelligent drainage monitoring and AI-assisted risk
            awareness for a cleaner, safer urban future.
          </p>

          <div className="visual-tags">
            <span>AI Monitoring</span>
            <span>Smart Reporting</span>
            <span>Risk Awareness</span>
          </div>
        </div>

        <p className="visual-footer">
          © 2026 Smart Drain Guardian
        </p>
      </div>

      <div className="auth-form-side">
        <div className="auth-card">
          <button
            type="button"
            className="auth-back-button"
            onClick={onBack}
          >
            ← Back to Home
          </button>

          <div className="mobile-brand">
            🌊 Smart Drain Guardian
          </div>

          <span className="eyebrow">
            WELCOME TO SMART DRAIN GUARDIAN
          </span>

          <h2>
            {mode === "admin"
              ? "Administrator Login"
              : isLogin
              ? "Welcome Back!"
              : "Create Citizen Account"}
          </h2>

          <p className="auth-subtitle">
            {mode === "admin"
              ? "Authorized administrator access only."
              : isLogin
              ? "Sign in to continue to your dashboard."
              : "Join us in building cleaner, safer cities."}
          </p>

          <div className="auth-tabs">
            <button
              type="button"
              className={mode === "citizen" ? "selected" : ""}
              onClick={() => {
                setMode("citizen");
                setIsLogin(true);
                setError("");
              }}
            >
              Citizen
            </button>

            <button
              type="button"
              className={mode === "admin" ? "selected" : ""}
              onClick={() => {
                setMode("admin");
                setIsLogin(true);
                setError("");
              }}
            >
              Admin
            </button>
          </div>

          {mode === "citizen" && (
            <div className="auth-switch">
              <span>
                {isLogin
                  ? "Login to your account"
                  : "Create a new account"}
              </span>

              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError("");
                }}
              >
                {isLogin ? "Sign Up" : "Login"}
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {!isLogin && mode === "citizen" && (
              <label>
                Full Name
                <input
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  required
                />
              </label>
            )}

            <label>
              Email Address
              <input
                name="email"
                type="email"
                placeholder="name@example.com"
                required
              />
            </label>

            <label>
              Password
              <div className="password-field">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  minLength={6}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </label>

            {!isLogin && mode === "citizen" && (
              <label>
                Confirm Password
                <input
                  name="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  required
                />
              </label>
            )}

            {error && (
              <p className="auth-error">{error}</p>
            )}

            <button className="submit-auth" type="submit">
              {mode === "admin"
                ? "Admin Sign In →"
                : isLogin
                ? "Sign In →"
                : "Create Account →"}
            </button>
          </form>

          {mode === "admin" && (
            <p className="auth-security">
              🔒 Restricted administrator access
            </p>
          )}

          {mode === "citizen" && (
            <p className="auth-security">
              🔒 Citizen access to Smart Drain Guardian
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
