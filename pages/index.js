import { useState } from "react";
import { useRouter } from "next/router";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("qa.tester@example.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      // Intentional bug: treats 201 as success but API returns 200 on success
      if (res.status === 201) {
        router.push("/dashboard");
      } else if (res.status === 401) {
        setError("Invalid credentials. Please try again.");
      } else {
        setError("Something went wrong. Try again later.");
      }
    } catch (err) {
      setError("Network error occurred.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <div className="card" data-testid="login-card">
        <h1>QA Portal Login</h1>
        <p style={{ fontSize: 13, color: "#4b5563" }}>
          Use this demo portal for QA practical assignment.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Username (Email)</label>
            <input
              id="email"
              type="text"
              data-testid="login-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="qa.tester@example.com"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Secret Code</label>
            <input
              id="password"
              type="password"
              data-testid="login-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          {error && (
            <div className="error-text" data-testid="login-error">
              {error}
            </div>
          )}
          <button
            className="button"
            data-testid="login-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>
        <p style={{ marginTop: 12, fontSize: 12 }}>
          Hint: There is exactly one valid login combination.
        </p>
      </div>
    </div>
  );
}
