# DevTrack – Internship & Job Application Tracker

A MERN-stack application for tracking internship and job applications.

## Features
- Create, view, update and delete applications
- Track status: Applied, Assessment, Interview, Offered, Rejected
- Search by company or role and filter by status
- Dashboard counts
- Server-side validation and centralized error handling
- MongoDB persistence through Mongoose

## Stack
MongoDB, Express.js, React.js, Node.js, Vite, Mongoose.

## Architecture
`React UI -> Express REST API -> Mongoose -> MongoDB`

## Prerequisites
- Node.js 20+ and npm
- MongoDB local installation OR MongoDB Atlas connection string
- VS Code

## Setup
### 1. Backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env` and set `MONGO_URI`.
```bash
npm run dev
```
Backend runs at `http://localhost:5000`.

### 2. Frontend
Open another terminal:
```bash
cd client
npm install
npm run dev
```
Open the URL printed by Vite (normally `http://localhost:5173`).

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/applications` | List applications; optional `?status=Interview&q=google` |
| GET | `/api/applications/:id` | Get one application |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |
| GET | `/api/health` | Health check |

### Example POST body
```json
{
  "company": "Frigga Cloud Labs",
  "role": "Software Developer Intern",
  "status": "Applied",
  "appliedDate": "2026-12-16",
  "location": "Remote",
  "jobUrl": "https://example.com/jobs/123",
  "notes": "MERN practical assessment"
}
```

## Testing checklist
- [ ] Create a valid application and confirm it appears after refresh
- [ ] Try submitting without a company or role
- [ ] Update the status and confirm it persists
- [ ] Search by company and role
- [ ] Filter by each status
- [ ] Delete an application
- [ ] Stop MongoDB and confirm the UI shows an understandable error
- [ ] Test invalid/non-existent IDs using Postman

## Screenshots / demo
Add screenshots to `docs/screenshots/` and embed them here before submission.
Add a deployed demo URL here if you deploy the application.

## Code0 AI development experience
**Important:** Complete this section using your actual Code0 sessions. Do not claim tasks you did not perform or results you did not verify.

Record 3–5 activities in this format:
1. **Task:** [What you asked Code0 to help with]
   - **How Code0 helped:** [Specific suggestion/code/review]
   - **Independent verification:** [What you checked or tested yourself]
   - **Outcome:** [What changed and whether it worked]

Suggested activities you can genuinely perform:
- Ask Code0 to explain the project structure and request flow; verify by tracing a request from React to Express.
- Ask Code0 to review the application schema and validation; verify missing/invalid fields through the UI and Postman.
- Ask Code0 to help implement an API endpoint; inspect the code and test success and failure responses.
- Ask Code0 to identify a frontend bug; reproduce it, apply/adjust the fix, and retest.
- Ask Code0 to suggest test cases; execute them and record actual results.

## Known limitations of this starter
- No authentication or user accounts; data is shared by anyone connected to the same database.
- No pagination yet.
- This is a learning starter. Add production security, rate limiting and deployment environment configuration before public production use.

## Submission preparation
- [ ] Replace this README's placeholders with your own screenshots and real Code0 activity notes
- [ ] Confirm `.env` is not committed
- [ ] Run the full testing checklist
- [ ] Push a public GitHub repository
- [ ] Add deployment/demo link if available
