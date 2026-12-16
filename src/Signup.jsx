import { useState } from "react";
import InputField from "./InputField";
import IceBackground from "./IceBackground";
import "./Login.css";

function Signup({ onGoToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function validate() {
    const newErrors = {};

    if (name.trim() === "") {
      newErrors.name = "Enter your full name.";
    }

    if (email.trim() === "") {
      newErrors.email = "Enter your email address.";
    } else if (!email.includes("@")) {
      newErrors.email = "Enter a valid email, like name@example.com.";
    }

    if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    if (confirmPassword !== password) {
      newErrors.confirmPassword = "Passwords do not match.";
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
      <section className="brand-panel">
        <IceBackground />
        <h1 className="logo">Rock Cans</h1>
        <p className="tagline">Create an account and get cold drinks and ice in minutes.</p>
      </section>

      <section className="form-panel">
        <form className="login-card" onSubmit={handleSubmit} noValidate>
          <h2>Create account</h2>
          <p className="subtext">It takes less than a minute.</p>

          <InputField
            label="Full name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            error={errors.name}
          />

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
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            error={errors.password}
          />

          <InputField
            label="Confirm password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Type the password again"
            error={errors.confirmPassword}
          />

          <label className="check">
            <input
              type="checkbox"
              checked={ageConfirmed}
              onChange={(e) => setAgeConfirmed(e.target.checked)}
            />
            I confirm I am of legal drinking age
          </label>
          {errors.age && <p className="error-text">{errors.age}</p>}

          <button type="submit" className="btn">Create account</button>

          {success && (
            <p className="success-text">Account created. You can log in now.</p>
          )}

          <p className="switch-text">
            Already have an account?{" "}
            <button type="button" className="link-btn" onClick={onGoToLogin}>
              Log in
            </button>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Signup;