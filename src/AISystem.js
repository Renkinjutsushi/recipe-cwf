import React, { useState } from "react";
import "./AISystem.css";

const AISystem = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const encode = (data) =>
    Object.keys(data)
      .map((key) => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
      .join("&");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "ai-system-signup", email }),
      });
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-page">
      <div className="ai-card">
        <div className="ai-badge">Coming Soon</div>
        <h1 className="ai-title">The AI System</h1>
        <p className="ai-subtitle">
          A smarter way to grow your business. Be the first to know when we launch.
        </p>

        {submitted ? (
          <div className="ai-success">
            <div className="ai-success-icon">✓</div>
            <h2>You're on the list!</h2>
            <p>Thanks for signing up. We'll be in touch when we launch.</p>
          </div>
        ) : (
          <form
            name="ai-system-signup"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="ai-form"
          >
            <input type="hidden" name="form-name" value="ai-system-signup" />
            <div hidden>
              <input name="bot-field" />
            </div>
            <div className="ai-input-group">
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="ai-input"
              />
              <button type="submit" className="ai-button" disabled={loading}>
                {loading ? "Sending..." : "Notify Me"}
              </button>
            </div>
            {error && (
              <p className="ai-error">
                Something went wrong. Please try again.
              </p>
            )}
            <p className="ai-fine-print">No spam. Unsubscribe anytime.</p>
          </form>
        )}
      </div>
    </div>
  );
};

export default AISystem;
