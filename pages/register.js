import { useRouter } from "next/router";
import { useState } from "react";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
    campus: "",
    course: "",
    gender: "",
    agree: false
  });
  const [error, setError] = useState("");
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setServerError("");
    setSuccess("");

    // Intentionally weak client validation (hidden edge cases for QA)
    if (!form.name || !form.email) {
      setError("Name and email are required on UI.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        // Intentional bug: phone is sent as phone_number, backend expects phone
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone_number: form.phone,
          dob: form.dob,
          campus: form.campus,
          course: form.course,
          gender: form.gender,
          agree: form.agree
        })
      });

      if (res.ok) {
        const data = await res.json();
        setSuccess("Student registered successfully (but please verify on dashboard).");
        setTimeout(() => {
          router.push("/dashboard");
        }, 1200);
      } else if (res.status === 400) {
        const data = await res.json();
        setServerError(data.message || "Validation failed on server.");
      } else {
        setServerError("Unexpected server error.");
      }
    } catch (err) {
      setServerError("Network error while submitting form.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="app-shell">
      <div className="card card-wide" data-testid="register-card">
        <div className="header">
          <h1>Student Registration</h1>
          <div className="header-nav">
            <button
              className="button button-secondary"
              type="button"
              onClick={() => router.push("/dashboard")}
              data-testid="register-back-dashboard"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
        <p style={{ fontSize: 13, color: "#4b5563" }}>
          Fill out the form below. Some validations are intentionally incomplete.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">
              Full Name <span style={{ color: "#b91c1c" }}>*</span>
            </label>
            <input
              id="name"
              data-testid="register-name"
              type="text"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="John Doe"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">
              Email Address <span style={{ color: "#b91c1c" }}>*</span>
            </label>
            <input
              id="email"
              data-testid="register-email"
              type="email"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="john@example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Mobile Number</label>
            <input
              id="phone"
              data-testid="register-phone"
              type="text"
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="+1 555-0100"
            />
          </div>

          <div className="form-group">
            <label htmlFor="dob">Date of Birth</label>
            <input
              id="dob"
              data-testid="register-dob"
              type="date"
              value={form.dob}
              onChange={(e) => updateField("dob", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="campus">Campus</label>
            <select
              id="campus"
              data-testid="register-campus"
              value={form.campus}
              onChange={(e) => updateField("campus", e.target.value)}
            >
              <option value="">Select campus</option>
              <option value="North Campus">North Campus</option>
              <option value="South Campus">South Campus</option>
              <option value="Online">Online</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="course">Course</label>
            <select
              id="course"
              data-testid="register-course"
              value={form.course}
              onChange={(e) => updateField("course", e.target.value)}
            >
              <option value="">Select course</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Business">Business</option>
              <option value="Design">Design</option>
            </select>
          </div>

          <div className="form-group">
            <label>Gender</label>
            <div>
              <label style={{ marginRight: 12 }}>
                <input
                  type="radio"
                  name="gender"
                  data-testid="register-gender-male"
                  value="Male"
                  checked={form.gender === "Male"}
                  onChange={(e) => updateField("gender", e.target.value)}
                />{" "}
                Male
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  data-testid="register-gender-female"
                  value="Female"
                  checked={form.gender === "Female"}
                  onChange={(e) => updateField("gender", e.target.value)}
                />{" "}
                Female
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>
              <input
                type="checkbox"
                data-testid="register-agree"
                checked={form.agree}
                onChange={(e) => updateField("agree", e.target.checked)}
              />{" "}
              I accept the terms &amp; conditions
            </label>
          </div>

          {error && (
            <div className="error-text" data-testid="register-error">
              {error}
            </div>
          )}
          {serverError && (
            <div className="error-text" data-testid="register-server-error">
              {serverError}
            </div>
          )}
          {success && (
            <div
              style={{ color: "#166534", fontSize: 13, marginBottom: 8 }}
              data-testid="register-success"
            >
              {success}
            </div>
          )}

          <button
            className="button"
            type="submit"
            disabled={submitting}
            data-testid="register-submit"
          >
            {submitting ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}
