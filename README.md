# QA Practical – Student Registration (Serverless on Vercel)

This is a small **Next.js (serverless) app** designed specifically for **QA practical assignments**.

It includes:

- Login page
- Dashboard with student list
- Student registration form
- Serverless API endpoints (`/api/login`, `/api/students`)
- Dummy in-memory "database"
- **Intentional**:
  - UI bugs
  - Functional bugs
  - Performance issues
  - Hidden edge cases
  - Automation-friendly selectors (`data-testid`)

> Share only the deployed URL + assignment PDF with candidates.  
> Keep this repository + README as your internal reference.

---

## 1. Tech Stack

- Next.js 14 (pages router)
- React 18
- Serverless API routes (Vercel compatible)

---

## 2. How to Run Locally

```bash
npm install
npm run dev
```

App will run on: `http://localhost:3000`

---

## 3. Deploying to Vercel

1. Create a new GitHub repo.
2. Push this project.
3. Go to Vercel, "New Project" → Import your repo.
4. Use default Next.js settings.
5. Deploy.

No environment variables required.

---

## 4. App Overview

### 4.1 Login Page (`/`)

- Hard-coded valid credentials (for candidate to discover):
  - **Email:** `qa.tester@example.com`
  - **Password:** `Password123`
- API: `POST /api/login`
- Intentional quirks:
  - API returns **200** on success but UI treats **201** as success.
  - Artificial delay (~800ms) to simulate slow authentication.
  - Error messages are generic.

**Automation selectors:**

- `data-testid="login-email"`
- `data-testid="login-password"`
- `data-testid="login-submit"`
- `data-testid="login-error"`

---

### 4.2 Dashboard (`/dashboard`)

- Fetches from `GET /api/students`
- Allows:
  - Search by name/email
  - Campus filter dropdown
- Shows:
  - Name, email, campus, course, dob, createdAt

Intentional performance issue:

- A heavy loop in `useMemo` recalculated on multiple dependencies.

Intentional logic bug:

- Sorting by `createdAt` as string (not by ID / proper date), may lead to unexpected order.

Selectors:

- `data-testid="dashboard-card"`
- `data-testid="dashboard-search"`
- `data-testid="dashboard-campus-filter"`
- `data-testid="dashboard-table"`
- `data-testid="dashboard-row"`

---

### 4.3 Registration Form (`/register`)

Fields:

- Name (required)
- Email (required)
- Phone
- DOB
- Campus (dropdown)
- Course (dropdown)
- Gender (radio)
- Terms checkbox

Client validation (intentionally weak):

- Only checks name + email required.
- No client-side validation for campus, course, phone length, terms.

Server validation (stricter):

- Requires: `name`, `email`, `campus`, `course`
- Valid email format
- `phone` min length
- `agree` must be true

**Intentional bug:**

- Frontend sends `phone_number` but backend expects `phone`.  
  → Phone-related validation never triggers, and phone is never stored.

Selectors:

- `data-testid="register-name"`
- `data-testid="register-email"`
- `data-testid="register-phone"`
- `data-testid="register-dob"`
- `data-testid="register-campus"`
- `data-testid="register-course"`
- `data-testid="register-gender-male"`
- `data-testid="register-gender-female"`
- `data-testid="register-agree"`
- `data-testid="register-submit"`

---

## 5. API Endpoints

### `POST /api/login`

- Request: `{ "email": string, "password": string }`
- Success:
  - `200` + `{ message, user }`
- Failure:
  - `401` + `{ message: "Unauthorized" }`
- Performance: 800ms busy wait.

### `GET /api/students`

- Returns `{ students: [...] }`
- Performance: 600ms busy wait.

### `POST /api/students`

- Expects:
  - `name`, `email`, `phone`, `dob`, `campus`, `course`, `gender`, `agree`
- Intentional mismatch with frontend (`phone` vs `phone_number`).

---

## 6. Using This for a QA Practical

You can ask candidates to:

1. **Write test scenarios** for:
   - Login
   - Registration form
   - Dashboard filters

2. **Write detailed test cases** for Student Registration (UI + validation + API).

3. **Identify bugs**:
   - UI issues
   - Functional issues
   - API/validation mismatches
   - Performance problems

4. **Do API testing** with Postman for:
   - `/api/login`
   - `/api/students` (GET + POST)

5. **Write bug reports** with:
   - Steps to reproduce
   - Actual vs expected
   - Severity & priority

6. (Optional) **Automation task**:
   - Use Cypress / Playwright / Selenium to:
     - Login
     - Navigate to dashboard
     - Open registration form
     - Submit valid/invalid data
     - Verify behaviour on dashboard

---

You can adjust or add more bugs as you like.  
This project is intentionally simple but realistic enough to evaluate a **4-year QA engineer**.
