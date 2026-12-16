import { useState } from "react";
import InputField from "./InputField";
import IceBackground from "./IceBackground";
import "./Login.css";

function Login({ onGoToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function validate() {
    const newErrors = {};

    if (email.trim() === "") {
      newErrors.email = "Enter your email address.";
    } else if (!email.includes("@")) {
      newErrors.email = "Enter a valid email, like name@example.com.";
    }

    if (password === "") {
      newErrors.password = "Enter your password.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    if (!ageConfirmed) {
      newErrors.age = "Confirm you are of legal drinking age to continue.";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    setSuccess(Object.keys(newErrors).length === 0);
  }

  return (
    <main className="page">
      {/* Left side: ice scene */}
      <section className="brand-panel">
        <IceBackground />
        <h1 className="logo">Rock Cans</h1>
        <p className="tagline">Cold drinks and ice, at your door in minutes.</p>
      </section>

      {/* Right side: login form */}
      <section className="form-panel">
        <form className="login-card" onSubmit={handleSubmit} noValidate>
          <h2>Log in</h2>
          <p className="subtext">Welcome back. Your order is a few taps away.</p>

          <InputField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            error={errors.email}
          />

          <InputField
            label="Password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Your password"
            error={errors.password}
          />

          <label className="check">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
            />
            Show password
          </label>

          <label className="check">
            <input
              type="checkbox"
              checked={ageConfirmed}
              onChange={(e) => setAgeConfirmed(e.target.checked)}
            />
            I confirm I am of legal drinking age
          </label>
          {errors.age && <p className="error-text">{errors.age}</p>}

          <button type="submit" className="btn">Log in</button>

          {success && (
            <p className="success-text">Logged in. Welcome to Rock Cans!</p>
          )}

          <p className="switch-text">
            New here?{" "}
            <button type="button" className="link-btn" onClick={onGoToSignup}>
              Create an account
            </button>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Login;