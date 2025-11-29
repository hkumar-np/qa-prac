export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  // Simulate slow auth (performance issue)
  const start = Date.now();
  while (Date.now() - start < 800) {
    // busy wait: bad practice, intentional for QA performance analysis
  }

  const { email, password } = req.body || {};

  // Hard-coded valid credentials (for QA to discover)
  const validEmail = "qa.tester@example.com";
  const validPassword = "Password123";

  if (email === validEmail && password === validPassword) {
    // Intentional quirk: 200 OK with generic message
    return res.status(200).json({
      message: "Login successful",
      user: {
        id: 1,
        email: validEmail,
        name: "QA Tester"
      }
    });
  }

  // Weak error response (no detail)
  return res.status(401).json({ message: "Unauthorized" });
}
