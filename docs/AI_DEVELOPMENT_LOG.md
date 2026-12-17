# AI Development Experience – Code0

**Project:** DevTrack – Internship & Job Application Tracker  
**Assessment:** Frigga Cloud Labs – Software Developer Intern  
**AI Development Tool:** Code0 VS Code Extension  
**AI Agent:** OpenAI Codex  
**Technology Stack:** MongoDB, Express.js, React.js, Node.js

---

## Overview

This document records five activities completed with Code0 / OpenAI Codex while reviewing and improving the DevTrack MERN-stack application.

The activities covered project architecture, MongoDB integration, REST API development, debugging and security, and testing/refactoring/performance review.

**Important verification note:** The activities were primarily read-only reviews and planning exercises. Where the work was not implemented or tested, this report describes it as an identified issue, recommendation, or proposed test—not as a completed fix or a passed test. No database credentials are included.

---

## Activity 01: Project Architecture and Code Understanding

### 1. Objective

The objective of this activity was to understand the existing MERN stack project architecture, identify the responsibilities of frontend and backend components, understand database connectivity, and review the overall code quality.

### 2. Prompt Given to Code0

I asked Code0 to analyze the complete DevTrack project and explain:

- Project folder structure and architecture.
- Backend files and their responsibilities.
- Frontend components and React hooks.
- MongoDB connectivity using Mongoose.
- REST API request and response flow.
- Input validation and error handling.
- Potential bugs, security issues and improvements.
- Readiness against the internship assessment requirements.

I instructed the AI agent not to modify files or execute destructive commands.

### 3. Assistance Provided by Code0

Code0 performed a read-only review of the project and provided the following findings.

**Project Architecture**
- Identified the separation between React frontend and Express backend.
- Explained the communication between React, REST APIs, Mongoose and MongoDB.
- Explained the backend startup process.
- Identified the purpose of the main project folders, package manifests, configuration files and documentation.

**Backend Analysis**
- Reviewed `server/src/server.js` and `server/src/app.js`.
- Explained the Mongoose `Application` model.
- Reviewed GET, POST, PUT and DELETE endpoints.
- Identified validation and error-handling gaps.

**Frontend Analysis**
- Reviewed `client/src/App.jsx`, `client/src/main.jsx` and `client/src/styles.css`.
- Explained React hooks including `useState`, `useEffect` and `useMemo`.
- Explained form handling, state management and API communication.

**Code Quality Review**
- Identified missing automated tests.
- Identified opportunities to improve validation.
- Highlighted security and maintainability improvements.

### 4. Important Findings

1. Incorrect request-body types could cause an internal server error in the route validation helper.
2. Invalid application status filters were silently ignored.
3. The health endpoint did not verify database connectivity.
4. Internal server error messages could expose implementation details.
5. Automated tests were not included in the project.
6. The project needed stronger URL validation and more complete test coverage.

### 5. Independent Verification

I independently checked the backend startup output and confirmed that the application successfully connected to MongoDB.

The terminal displayed:

- Connected to MongoDB.
- API running at `http://localhost:5000`.

I also reviewed the existing frontend and backend folder structure.

The Codex review itself was static code inspection. Automated tests and runtime verification of individual CRUD endpoints were not performed during this activity.

### 6. Final Outcome

The activity helped me understand the complete MERN application architecture and identify areas requiring improvement before submission.

I gained a clearer understanding of how React communicates with Express APIs and how MongoDB stores application records through Mongoose.

The review also provided a prioritized list of improvements for validation, testing, error handling, security and documentation.

### 7. Evidence

Prompt screenshot: `docs/screenshots/code0-activity-01-prompt.webp`  
Review screenshot: `docs/screenshots/code0-activity-01-review.webp`

### 8. Learning Outcome

I learned how to use an AI development assistant to understand an existing codebase, review software architecture, identify potential issues and plan improvements.

I also understood the importance of independently verifying AI-generated suggestions before implementing them.

---

## Activity 02: MongoDB Database Integration and Schema Validation

### 1. Objective

The objective of this activity was to understand the existing MongoDB integration, inspect the Mongoose schema, review database-level and API-level validation, and prepare test cases for database operations.

### 2. Prompt Given to Code0

I asked Code0 to:

- Inspect the existing MongoDB connection and explain how Mongoose connects Node.js to MongoDB.
- Identify the database and collection names where the source code allowed this.
- Explain how application records are stored and retrieved.
- Review every field in `server/src/models/Application.js`, including its data type, required property, default value and validation rules.
- Check missing fields, invalid statuses, dates, URLs, unexpected data types and duplicate-record behavior.
- Review API-level validation in the Express routes.
- Explain frontend, backend and schema validation.
- Prepare test cases and explain how to verify records in MongoDB Atlas.

I instructed Code0 not to modify files, install packages, execute destructive commands or expose database credentials. It was asked to wait for approval before implementation.

### 3. Assistance Provided by Code0

**MongoDB Connection Review**
- Reviewed `server/src/server.js`.
- Confirmed that the application reads `MONGO_URI` from the environment and calls `mongoose.connect()`.
- Explained that the API starts listening only after the initial database connection succeeds.
- Identified the collection as `applications`, based on the `Application` model and Mongoose's default collection-name pluralization.
- Determined that the database name depends on the database path in the runtime connection URI. The environment file was not opened, so the database name was not confirmed.

**Mongoose Schema Review**

The schema in `server/src/models/Application.js` contains the following fields:

| Field | Data type | Required / default | Existing rules |
|---|---|---|---|
| `company` | String | Required | Trimmed; maximum 100 characters |
| `role` | String | Required | Trimmed; maximum 120 characters |
| `status` | String | Defaults to `Applied` | Enum: Applied, Assessment, Interview, Offered, Rejected |
| `appliedDate` | Date | Required | Mongoose date casting |
| `location` | String | Defaults to empty string | Trimmed; maximum 100 characters |
| `jobUrl` | String | Defaults to empty string | No schema URL validator or length limit identified |
| `notes` | String | Defaults to empty string | Trimmed; maximum 1,000 characters |

The schema also enables automatic `createdAt` and `updatedAt` timestamps. MongoDB documents receive an `_id` by default.

**Validation Review**
- Reviewed the route-level `validatePayload()` helper in `server/src/routes/applicationRoutes.js`.
- Explained how route validation and Mongoose schema validation work together.
- Identified that the route checks required company, role and date values, and checks the supplied status and URL prefix.
- Explained that frontend checks can be bypassed by sending requests directly to the API.

### 4. Important Findings

1. The database name could not be established from the source alone because it depends on the runtime `MONGO_URI`. The credential file was intentionally not inspected.
2. The model maps to the `applications` collection through Mongoose's default naming behavior.
3. The route checks whether a date is supplied, but does not explicitly validate the date before passing it to Mongoose.
4. The URL check only checks for an `http://` or `https://` prefix; it does not validate the complete URL.
5. The route calls `.trim()` on company and role values. Unexpected types such as numbers can cause a TypeError rather than a clear validation response.
6. A `null` status is not explicitly rejected by the route's truthy-value check, and the schema does not mark status as required.
7. There is no uniqueness rule or index for duplicate applications. Whether duplicates should be blocked is a product decision, not automatically a defect.
8. The route passes the request body to the model; explicitly allowlisting accepted fields would make the API contract clearer.
9. A Mongoose date-casting error can be reported with a misleading “Invalid application ID” message because the shared handler classifies CastErrors generically.

### 5. Independent Verification

The source files and validation logic were inspected. No database credentials were viewed, and no database records were created, updated or deleted as part of this read-only review.

Code0 prepared test cases for:

- Creating a valid application.
- Submitting missing required fields.
- Submitting an invalid status, including a `null` status.
- Submitting an invalid date.
- Updating an application.
- Deleting a test application.

These were proposed test cases; they were not executed during this activity.

### 6. Final Outcome

The activity improved my understanding of how Mongoose connects the backend to MongoDB and how schemas define the structure and constraints of application records.

I learned that validation should exist at multiple levels: the frontend for immediate user feedback, the backend for API request protection, and the Mongoose schema for model-level data constraints.

The review produced a database validation improvement plan and a safe procedure for verifying CRUD operations in MongoDB Atlas.

### 7. Evidence

Prompt screenshot: `docs/screenshots/code0-activity-02-prompt.webp`  
Review screenshot: `docs/screenshots/code0-activity-02-review.webp`

### 8. Learning Outcome

I learned how MongoDB collections and documents work with Mongoose models and schemas. I also understood why backend validation is necessary even when frontend form validation is present.

---

## Activity 03: REST API Development and CRUD Operations

### 1. Objective

The objective of this activity was to understand the existing REST API architecture, review the CRUD endpoints, examine request validation and error handling, and prepare a Postman testing plan.

### 2. Prompt Given to Code0

I asked Code0 to:

- Inspect the existing Express routes and identify all available endpoints.
- Explain each endpoint's HTTP method, purpose, request body, response and status code.
- Review GET, POST, PUT/PATCH and DELETE operations.
- Explain how each operation communicates with MongoDB through Mongoose.
- Check missing fields, invalid ObjectIds, statuses, dates, URLs, empty bodies, malformed JSON and non-existent records.
- Review centralized error handling and frontend API integration.
- Prepare positive and negative Postman test cases.

I instructed Code0 to inspect the actual implementation, avoid assuming that controllers or endpoints existed, make no file changes and wait for approval before implementation.

### 3. Assistance Provided by Code0

**API Endpoint Review**

The API base path is `/api`. The frontend's local default API URL is `http://localhost:5000/api`.

| Method | Endpoint | Purpose | Successful response |
|---|---|---|---|
| GET | `/api/health` | Check whether the Express API responds | 200 |
| GET | `/api/applications` | Retrieve applications; supports optional `status` and `q` query parameters | 200 |
| GET | `/api/applications/:id` | Retrieve one application by MongoDB ObjectId | 200 |
| POST | `/api/applications` | Create an application | 201 |
| PUT | `/api/applications/:id` | Update an application | 200 |
| DELETE | `/api/applications/:id` | Delete an application | 200 |

No PATCH endpoint was identified. Unknown routes return 404.

**CRUD Implementation Review**
- **GET all:** `Application.find(filter)` retrieves matching records and sorts them by creation time.
- **GET one:** `Application.findById()` retrieves a record after checking the ID format.
- **POST:** `Application.create()` validates and creates a new document.
- **PUT:** `Application.findByIdAndUpdate()` updates a record with `new: true` and `runValidators: true`.
- **DELETE:** `Application.findByIdAndDelete()` removes a record.

The route file directly contains route logic and database calls; a separate controller file was not identified.

**Frontend Integration Review**
- The API base URL is configured through `VITE_API_URL`, with a local fallback.
- A shared `request()` helper uses the browser Fetch API.
- `loadApplications()` retrieves records and updates React state.
- `useEffect` triggers the initial data load.
- Form submission sends POST for a new application and PUT for an edit.
- Delete sends a DELETE request and reloads the list.
- Search and status filtering are performed in the frontend against the loaded records.

### 4. Important Findings

1. The project implements health, list, get-one, create, update and delete endpoints.
2. There is no PATCH endpoint.
3. Malformed MongoDB IDs are rejected with 400, while valid-looking IDs without matching records return 404.
4. Required fields are checked by the route, and Mongoose applies schema validation.
5. Invalid dates may produce a misleading “Invalid application ID” error message because date and ID cast errors are not distinguished.
6. Incorrect company or role data types can cause `.trim()` to throw before normal validation.
7. The URL check validates only the protocol prefix, not the complete URL.
8. An invalid status filter in the list endpoint is silently ignored rather than returning a validation error.
9. Unexpected server errors may expose internal error messages.
10. The health endpoint checks the API response but does not report later MongoDB disconnections.

### 5. Independent Verification

The endpoint definitions, route handlers, error middleware and frontend fetch logic were inspected.

Code0 prepared a Postman plan using a `baseUrl` variable set to `http://localhost:5000/api`. The plan covered:

- Health and list requests.
- Valid and invalid create requests.
- Retrieving one application.
- Updating an existing application.
- Deleting a dedicated test application.
- Invalid IDs and non-existent records.
- Malformed JSON and incorrect field values.

The Postman requests were proposed examples. They were not executed during this activity, and no CRUD test results are claimed.

### 6. Final Outcome

The activity helped me understand how REST API endpoints connect the React frontend to Express routes and how Mongoose performs database operations.

I gained a clearer understanding of HTTP methods, request bodies, query parameters, response formats and status codes.

The review also provided a structured Postman test plan and identified improvements needed in validation and error handling.

### 7. Evidence

Prompt screenshot: `docs/screenshots/code0-activity-03-prompt.webp`  
Review screenshot: `docs/screenshots/code0-activity-03-review.webp`

### 8. Learning Outcome

I learned how CRUD operations work in a MERN application and how HTTP requests are handled by Express before interacting with MongoDB through Mongoose.

I also learned how to prepare positive and negative API test cases using Postman.

---

## Activity 04: Debugging, Error Handling and Security Improvements

### 1. Objective

The objective of this activity was to review the backend and frontend for debugging issues, examine error handling, identify security risks and prepare fixes that could improve application reliability.

### 2. Prompt Given to Code0

I asked Code0 to:

- Inspect the Node.js and Express backend for request failures, invalid data, missing fields, MongoDB connection failures, invalid IDs and asynchronous errors.
- Inspect the React frontend for API failures, loading states, error messages, empty lists, form submission and state-management problems.
- Review environment-variable handling, credentials, error responses, input validation, user-provided data, security middleware and CORS.
- For each issue, provide its filename, line number, cause, impact, proposed solution and verification method.
- First provide analysis and proposed fixes, then wait for approval before modifying files.

I also instructed Code0 not to expose credentials, delete functionality, install unnecessary dependencies or claim that a fix was verified without testing it.

### 3. Assistance Provided by Code0

**Backend Debugging**
- Reviewed request validation in `applicationRoutes.js`.
- Reviewed centralized error handling in `app.js`.
- Reviewed database startup in `server.js`.
- Examined how invalid IDs, missing records and database errors are handled.
- Identified that listener errors, such as a port already being occupied, do not have an explicit listener error handler.

**Frontend Debugging**
- Reviewed loading and error handling in `App.jsx`.
- Examined the behavior when the backend is unavailable.
- Reviewed form submission and the possibility of repeated submissions.
- Checked default date handling and API response-shape assumptions.

**Security Review**
- Confirmed that the backend reads `MONGO_URI` from the environment rather than embedding it in the reviewed server source.
- Confirmed that `.gitignore` excludes `.env` and `.env.*`, with an exception for `.env.example`.
- Did not open or reveal the contents of `server/.env`.
- Reviewed CORS configuration and the lack of authentication and user ownership checks.
- Identified that security-header and rate-limiting middleware were not present in the inspected app configuration or backend package manifest.

### 4. Important Findings

**Backend findings**

1. **Unexpected field types:** `applicationRoutes.js` calls `.trim()` on company and role before validating their types. Numeric values can cause a TypeError and a 500 response.
2. **Incomplete URL validation:** The route checks only for an HTTP(S) prefix, so an incomplete value such as `https://` may pass.
3. **Null status:** A null status is not explicitly rejected by the route's truthy-value check.
4. **Misleading cast-error message:** `app.js` describes every CastError as an invalid application ID, including a possible invalid date.
5. **Invalid status filter:** Unknown status filters are silently ignored.
6. **Internal error exposure:** Generic error handling may return `err.message` to the client.
7. **Health reporting:** The health endpoint does not check whether MongoDB remains connected after startup.
8. **Listener errors:** `server.js` does not explicitly handle errors emitted by the HTTP listener, such as a port conflict.

**Frontend findings**

1. If the initial API request fails, the UI can display an error alert and also show “No applications found,” confusing a connection failure with a genuinely empty list.
2. Raw Fetch error messages may be too technical for users.
3. The submit button remains enabled while a request is pending, allowing repeated submissions.
4. Browser `required` validation does not reject whitespace-only text.
5. The default date uses `toISOString()`, which is based on UTC and can show the previous calendar date in some local time situations.
6. The frontend stores `result.data` without confirming that it is an array.

**Security findings**

1. The application has no authentication or per-user data ownership checks. Anyone who can reach the API may be able to access or modify the shared application records.
2. CORS is configured for the frontend origin, but CORS is not authentication and does not block direct API requests from tools such as Postman.
3. Security-header and rate-limiting middleware were not identified in the inspected configuration. These are production-hardening recommendations, not proof of an exploit.
4. The Git repository root was reported as `C:\Users\dhiva`, with DevTrack appearing as an untracked folder. The intended repository boundary should be confirmed before staging or submitting files.

### 5. Independent Verification

The backend and frontend source, package configuration and ignore rules were inspected. Environment files were not opened, and the application and tests were not run during this review.

Code0 prepared verification procedures for:

- Invalid field types and incomplete URLs.
- Missing required fields and malformed JSON.
- Invalid and non-existent application IDs.
- Initial database connection failure in an isolated local environment.
- Frontend network failures.
- Successful CRUD operations using a dedicated test record.

These were proposed checks. The identified fixes were not implemented or verified as part of this activity.

### 6. Final Outcome

The activity produced a debugging and security review of the existing application. It identified backend validation gaps, frontend feedback issues, error-message concerns and deployment-hardening considerations.

It also provided a prioritized plan to improve reliability while preserving existing application functionality.

### 7. Evidence

Prompt screenshot: `docs/screenshots/code0-activity-04-prompt.webp`  
Review screenshot: `docs/screenshots/code0-activity-04-review.webp`

### 8. Learning Outcome

I learned how to distinguish backend errors from frontend UI issues and how to investigate the cause and impact of a bug before changing code.

I also gained an understanding of environment-variable protection, CORS limitations, authentication requirements and safe error handling.

---

## Activity 05: Testing, Refactoring and Performance Optimization

### 1. Objective

The objective of this activity was to assess existing test coverage, prepare backend and frontend test cases, understand MongoDB verification, and identify practical refactoring and performance improvements.

### 2. Prompt Given to Code0

I asked Code0 to:

- Inspect the project for existing automated tests and testing scripts.
- Prepare backend API test cases for create, read, update and delete operations, including negative cases.
- Review frontend workflows such as dashboard loading, adding, editing, deleting, searching, filtering and handling API failures.
- Explain how to verify database persistence and deletion in MongoDB.
- Review code structure, duplicate logic, component size, naming, API calls and database queries.
- Identify practical React, API and MongoDB performance improvements.
- Evaluate the project against the internship assessment requirements.
- Provide a final testing checklist and known limitations.

I instructed Code0 not to modify files before approval, not to invent test results, not to expose credentials and not to claim tests passed unless they had actually been executed.

### 3. Assistance Provided by Code0

**Existing Testing Review**
- Inspected the project tree and package scripts.
- Found no automated backend or frontend test files.
- Found no test script in the inspected backend or frontend package manifests.
- Identified a manual API testing checklist in the README.
- Noted that the activity log recorded successful MongoDB startup but did not record individual CRUD endpoint tests.

**Backend Test Planning**

Code0 prepared test cases for:

1. Creating an application with valid data.
2. Creating an application with missing required fields.
3. Retrieving all applications.
4. Retrieving a non-existent application.
5. Updating an existing application.
6. Updating an application with invalid data.
7. Deleting an existing application.
8. Deleting an application using an invalid ID.

It also recommended testing malformed JSON and incorrect field types.

**Frontend Workflow Review**
- Reviewed dashboard loading.
- Reviewed add, edit and delete workflows.
- Reviewed search and status filtering.
- Reviewed empty-result behavior.
- Identified a confusing UI state when the backend request fails.
- Identified that the submit button can remain enabled during a pending request.

**MongoDB Verification**
- Explained how to inspect documents in MongoDB Atlas Data Explorer.
- Prepared steps to verify document creation, updates, deletion and rejected invalid data.
- Recommended using a dedicated test record and database rather than changing existing records.

### 4. Important Findings

1. No automated backend or frontend test files were found in the inspected project tree.
2. The README contains a manual testing checklist, but it is not evidence that the tests were executed.
3. Database CRUD persistence was not demonstrated by automated test results in the reviewed project.
4. If the initial API request fails, the frontend can show both an error and an empty-list message.
5. The submit button can remain enabled during a pending request, allowing repeated submissions.
6. `App.jsx` handles API requests, form state, modal behavior, dashboard counts and page markup. Splitting it into smaller components may improve maintainability as the application grows.
7. `styles.css` is compressed into three long lines, making it difficult to maintain.
8. The application status list is duplicated between the frontend and backend.
9. The list endpoint retrieves all matching records and the frontend filters locally. Pagination and server-side filtering would be more suitable for larger datasets.
10. After create, update and delete operations, the frontend reloads the full list. Updating local state from the returned record could reduce unnecessary requests as the dataset grows.
11. The existing use of `useMemo` for filtering and dashboard counts is reasonable for a small dataset; premature optimization is not necessary.

**Documentation accuracy clarification**

During this review, Code0 revisited the earlier concern about a top-level JSON `null` body. Because `express.json()` uses strict parsing by default, a top-level JSON `null` should be rejected by the JSON parser before reaching the route validator. That specific case should not be reported as a confirmed route-level 500 without a reproducing test. Incorrect field types such as a numeric company or role remain a separate validation concern because the route calls `.trim()` on those values.

### 5. Independent Verification

The project tree, package manifests, README, activity log and frontend/backend source were inspected.

No automated tests were run, no MongoDB Atlas CRUD operations were performed and no files were changed during this activity.

Code0 prepared a final checklist covering:

- Successful create, list, get-one, update and delete requests.
- Missing required fields.
- Invalid status, date, URL and field types.
- Malformed JSON, empty bodies and invalid IDs.
- Initial database connection failure in a local test environment.
- Frontend loading, empty, error and retry states.
- Add/edit/delete feedback and repeated submissions.
- Search and status filters.
- Recording only tests that were actually executed.

### 6. Final Outcome

The activity established the current testing and maintainability gaps in DevTrack and produced a practical testing checklist.

It also identified refactoring and performance improvements that can be introduced when needed, without unnecessarily complicating a small assessment project.

The review clarified that the application has a functional MERN structure, but automated test coverage and recorded CRUD verification are still required to demonstrate stronger assessment readiness.

### 7. Evidence

Prompt screenshot: `docs/screenshots/code0-activity-05-prompt.webp`  
Review screenshot: `docs/screenshots/code0-activity-05-review.webp`

### 8. Learning Outcome

I learned the difference between a manual testing checklist and executed test results. I also understood how to verify MongoDB persistence, identify frontend workflow issues and decide when refactoring or performance optimization is actually necessary.

---

## Overall Learning and Assessment Summary

Through these five activities, I used Code0 / OpenAI Codex as an AI development assistant to review the DevTrack application in a structured way.

The activities helped me understand:

- MERN application architecture and frontend/backend communication.
- MongoDB connectivity, Mongoose models and schema validation.
- REST API endpoints and CRUD operations.
- Request validation, error handling and security considerations.
- Manual and automated testing concepts.
- MongoDB Atlas data verification.
- Code maintainability, React component organization and performance considerations.
- The importance of independently checking AI-generated findings.

### Current Assessment Readiness

| Assessment area | Review status |
|---|---|
| Functional MERN implementation | Main frontend, backend, routes and database integration are present; full runtime behavior was not verified in these reviews. |
| Project architecture | Client and server are separated, with routes and models organized. |
| MongoDB integration | Mongoose connection and CRUD model operations are implemented; a full CRUD persistence test was not recorded. |
| Input validation | Partially implemented; stronger type, date and URL validation is recommended. |
| Error handling | Centralized middleware exists; safer and more accurate error responses are recommended. |
| Testing | Manual test plans exist; automated test files and executed test evidence were not found in the reviewed project. |
| Maintainability | Core structure is understandable; component and stylesheet refactoring may help. |
| Documentation | README and this activity report provide a starting point; actual screenshots, test results and any demo details should be checked before submission. |

### Prioritized Next Steps

1. **Strengthen backend validation:** Validate request-body shape and field types, reject invalid statuses, validate complete URLs and dates, and return field-specific client errors.
2. **Improve error handling:** Distinguish invalid IDs from invalid field values, avoid exposing internal error messages and clarify API/database health reporting.
3. **Add and execute API tests:** Cover successful CRUD operations, missing fields, invalid values, malformed requests, invalid IDs and non-existent records.
4. **Verify database persistence:** Use a dedicated test record and confirm create, update and delete operations in MongoDB Atlas.
5. **Improve frontend feedback:** Separate API failures from empty results, add a retry option and prevent repeated submissions while requests are pending.
6. **Review security before deployment:** Decide whether authentication and per-user data ownership are required; consider security headers, rate limiting and production CORS settings.
7. **Refactor where useful:** Format the stylesheet and consider splitting the large React component when it improves readability.
8. **Prepare submission evidence:** Add actual screenshots, record only tests that were run, update README placeholders and confirm the correct Git repository boundary before staging.

### Known Limitations at the Time of These Reviews

- No automated test suite or test scripts were found in the inspected project.
- Individual CRUD endpoint tests were not recorded as executed.
- No pagination was implemented.
- No authentication or per-user data ownership was identified.
- Search and status filtering were performed in the frontend against the loaded list.
- Production security hardening was not fully configured.
- The intended Git repository boundary needed confirmation.

**Final note:** These five activities document code understanding, read-only analysis, independent checks where stated, and proposed improvements. They do not claim that recommended code changes were implemented or that proposed tests passed. Update this report after implementing fixes and running the corresponding tests.
