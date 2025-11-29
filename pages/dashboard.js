import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [campusFilter, setCampusFilter] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    setLoading(true);
    fetch("/api/students")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data.students || []);
      })
      .finally(() => setLoading(false));
  }, []);

  // Intentional performance issue: heavy computation on every render
  const expandedRows = useMemo(() => {
    const hugeArray = [];
    for (let i = 0; i < students.length * 500; i++) {
      hugeArray.push(i * 2);
    }
    return hugeArray.length;
  }, [students, campusFilter, search]); // campusFilter/search don't need to be here

  const filtered = useMemo(() => {
    let result = [...students];

    if (campusFilter) {
      result = result.filter((s) => s.campus === campusFilter);
    }

    if (search) {
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.email.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Intentional bug: sorts by wrong field (createdAt string instead of numeric id)
    result.sort((a, b) => (a.createdAt > b.createdAt ? 1 : -1));

    return result;
  }, [students, campusFilter, search]);

  return (
    <div className="app-shell">
      <div className="card card-wide" data-testid="dashboard-card">
        <div className="header">
          <h1>Student Dashboard</h1>
          <div className="header-nav">
            <Link href="/register" legacyBehavior>
              <a className="button" data-testid="dashboard-add-student">
                Register Student
              </a>
            </Link>
            <Link href="/" legacyBehavior>
              <a className="button button-secondary" data-testid="dashboard-logout">
                Logout
              </a>
            </Link>
          </div>
        </div>

        <p style={{ fontSize: 13, color: "#4b5563" }}>
          This list is intentionally small but can be filtered and searched. Some
          behaviours may not match expected business rules.
        </p>

        <div style={{ display: "flex", gap: 8, marginTop: 8, marginBottom: 8 }}>
          <input
            type="text"
            placeholder="Search by name or email"
            data-testid="dashboard-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ flex: 1, padding: 8, borderRadius: 4, border: "1px solid #ddd" }}
          />
          <select
            data-testid="dashboard-campus-filter"
            value={campusFilter}
            onChange={(e) => setCampusFilter(e.target.value)}
            style={{ padding: 8, borderRadius: 4, border: "1px solid #ddd" }}
          >
            <option value="">All campuses</option>
            <option value="North Campus">North Campus</option>
            <option value="South Campus">South Campus</option>
            <option value="Online">Online</option>
          </select>
        </div>

        {loading ? (
          <p>Loading students...</p>
        ) : (
          <>
            <table className="table" data-testid="dashboard-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student Name</th>
                  <th>Email</th>
                  <th>Campus</th>
                  <th>Course</th>
                  <th>DOB</th>
                  <th>Created At</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s, index) => (
                  <tr key={s.id} data-testid="dashboard-row">
                    <td>{index + 1}</td>
                    <td>{s.name}</td>
                    <td>{s.email}</td>
                    <td>{s.campus}</td>
                    <td>{s.course}</td>
                    <td>{s.dob}</td>
                    <td>{s.createdAt}</td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} style={{ textAlign: "center", fontSize: 13 }}>
                      No students found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            <p style={{ marginTop: 8, fontSize: 11 }}>
              Debug metric (for performance analysis): expandedRows = {expandedRows}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
