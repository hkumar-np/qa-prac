// Simple in-memory dummy data.
// Note: This will reset on each serverless cold start, which is fine for QA exercises.

let STUDENTS = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    campus: "North Campus",
    course: "Computer Science",
    dob: "2000-04-12",
    createdAt: "2025-01-10 10:15:00"
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    campus: "South Campus",
    course: "Business",
    dob: "1999-11-03",
    createdAt: "2025-01-11 09:45:00"
  },
  {
    id: 3,
    name: "Carla Mendes",
    email: "carla@example.com",
    campus: "Online",
    course: "Design",
    dob: "2001-07-21",
    createdAt: "2025-01-12 14:30:00"
  }
];

export default function handler(req, res) {
  // Simulate slow database call (performance issue)
  const start = Date.now();
  while (Date.now() - start < 600) {
    // busy wait
  }

  if (req.method === "GET") {
    return res.status(200).json({ students: STUDENTS });
  }

  if (req.method === "POST") {
    const {
      name,
      email,
      phone, // backend expects phone, but frontend sends phone_number (intentional bug)
      dob,
      campus,
      course,
      gender,
      agree
    } = req.body || {};

    // Server-side validation (more strict than UI)
    if (!name || !email || !campus || !course) {
      return res
        .status(400)
        .json({ message: "Name, email, campus and course are required." });
    }

    if (email && !email.includes("@")) {
      return res.status(400).json({ message: "Invalid email format." });
    }

    if (phone && phone.length < 8) {
      return res.status(400).json({ message: "Phone must be at least 8 digits." });
    }

    if (!agree) {
      return res
        .status(400)
        .json({ message: "You must accept terms & conditions." });
    }

    const newId = STUDENTS.length ? STUDENTS[STUDENTS.length - 1].id + 1 : 1;

    const newStudent = {
      id: newId,
      name,
      email,
      campus,
      course,
      dob: dob || "",
      // hidden edge case: phone is never stored due to mismatch
      createdAt: new Date().toISOString().slice(0, 19).replace("T", " ")
    };

    STUDENTS.push(newStudent);

    // Intentional minor bug: response doesn't echo all fields back
    return res.status(201).json({
      message: "Student created",
      student: newStudent
    });
  }

  return res.status(405).json({ message: "Method not allowed" });
}
