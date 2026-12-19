# AI Prompts Used

AI tool used: Claude (Anthropic).

**Before you submit:** replace the "What I changed or corrected" lines with your own honest notes from running and reviewing the code. The checks below are how the output was reviewed; repeat them yourself so the notes are true for your copy.

## 1. Code generation – Mongoose schemas and REST API

**Prompt:** "Create Mongoose schemas for User (name, email, password) and StudySession (subject, topic, study date, duration in minutes > 0, reminder time, status Pending/Completed default Pending, user reference) with validation. Then write Express routes for register, login and CRUD on study sessions using bcrypt and JWT. Each user must only access their own sessions."

**How the output was checked:** Read every line; tested each endpoint in Postman (register, login, create, list, update, toggle, delete); logged in as a second user and confirmed their requests for the first user's session ids return 404; confirmed a request with no token returns 401.

**What I changed or corrected:** `<write your own one-line note, e.g. "Stored studyDate as a YYYY-MM-DD string so time zones do not move a session to another day.">`

## 2. Code generation – React pages and reminder logic

**Prompt:** "Build React pages (Register, Login, Dashboard, Add/Edit Session) with React Router, useState, useEffect and form validation. On the dashboard show today's sessions, label sessions Due Now when the reminder time has arrived and Overdue for past pending sessions, and show completed vs total sessions and total minutes completed."

**How the output was checked:** Created sessions with reminder times in the past, now and the future and confirmed the labels; marked sessions Completed and checked the progress numbers by hand; tried submitting empty and invalid forms; opened `/dashboard` while logged out and confirmed the redirect to login.

**What I changed or corrected:** `<write your own one-line note>`

## 3. Debugging

**Prompt:** `<paste a real error message or problem you hit, e.g. a CORS error or "Cannot read properties of undefined", plus the related code>`

**How the output was checked:** Re-ran the app and confirmed the error was gone and nothing else broke.

**What I changed or corrected:** `<write your own one-line note>`

## 4. Documentation

**Prompt:** "Write a README.md with project description, features, technologies, setup steps, environment variable names (no real values), API endpoints and a test login."

**How the output was checked:** Followed the setup steps on a clean clone to make sure they work; confirmed no real secrets appear in the file.

**What I changed or corrected:** `<write your own one-line note>`
