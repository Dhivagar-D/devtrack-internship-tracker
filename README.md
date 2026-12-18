 # 🚀 DevTrack – Internship & Job Application Tracker

A MERN-stack web application designed to help students manage, organize, and track their internship and job applications in one centralized dashboard.

DevTrack makes the job application process easier by allowing users to maintain application details, monitor recruitment progress, search applications, and view application statistics.

**GitHub Repository:** https://github.com/Dhivagar-D/devtrack-internship-tracker

---

## 📌 1. Project Description

DevTrack is a full-stack Internship and Job Application Tracker developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

Students often apply for multiple internships and job opportunities through different platforms. Managing company names, job roles, application dates, interview updates, and application statuses can become difficult.

DevTrack solves this problem by providing a centralized platform where users can manage their applications and track their recruitment progress.

### Project Objectives

- Simplify internship and job application management.
- Maintain application details in one place.
- Monitor recruitment progress.
- Search applications by company name or job role.
- View application statistics through a dashboard.

---

## ✨ 2. Features and Functionality

| Feature | Description |
|---|---|
| Add Applications | Add new internship and job application details. |
| View Applications | Display all saved applications. |
| Update Applications | Edit existing application information. |
| Delete Applications | Remove unwanted application records. |
| Status Tracking | Track Applied, Assessment, Interview, Offered, and Rejected statuses. |
| Search | Search applications by company name or job role. |
| Status Filtering | Filter applications based on recruitment status. |
| Dashboard | View application statistics and status counts. |
| Data Persistence | Store application records in MongoDB. |
| Input Validation | Validate application data on the server. |
| Error Handling | Handle backend errors and invalid requests. |

---

## 🛠️ 3. Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- REST API

### Database
- MongoDB
- Mongoose ODM

### Development Tools
- Visual Studio Code
- Code0 (OpenAI Codex)
- Git
- GitHub
- npm
- Postman

---

## 🏗️ 4. Application Architecture

DevTrack follows a client-server architecture.

```text
             USER
               |
               v
        REACT FRONTEND
          (Vite)
               |
               | HTTP Requests
               v
        EXPRESS REST API
               |
               v
            NODE.JS
               |
               v
          MONGOOSE ODM
               |
               v
            MONGODB
```

### Architecture Workflow

1. The user interacts with the React frontend.
2. The frontend sends HTTP requests to the Express backend.
3. Node.js processes the incoming requests.
4. Express routes handle application CRUD operations.
5. Mongoose communicates with MongoDB.
6. MongoDB stores and retrieves application records.
7. The backend returns responses to the frontend.

### Project Structure

```text
devtrack-internship-tracker/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── models/
│   │   │   └── Application.js
│   │   ├── routes/
│   │   │   └── applicationRoutes.js
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
│
├── docs/
│   ├── AI_DEVELOPMENT_LOG.md
│   └── screenshots/
│       ├── devtrack-dashboard.png
│       └── Code0 prompt and review screenshots
│
├── .gitignore
└── README.md
```

---

## ⚙️ 5. Installation and Setup

### Prerequisites

Install the following tools:

- [Node.js](https://nodejs.org/) (version 20 or above)
- npm
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) or MongoDB Atlas
- [Visual Studio Code](https://code.visualstudio.com/)
- Git

### Step 1: Clone the Repository

Open your terminal and execute:

```bash
git clone https://github.com/Dhivagar-D/devtrack-internship-tracker.git
```

Navigate to the project directory:

```bash
cd devtrack-internship-tracker
```

### Step 2: Configure the Backend

Navigate to the server directory:

```bash
cd server
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your MongoDB local or Atlas connection string.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### Step 3: Start the Backend

Inside the `server` directory, execute:

```bash
npm run dev
```

Backend server:

```text
http://localhost:5000
```

### Step 4: Configure the Frontend

Open another terminal and navigate to the client directory:

```bash
cd client
```

Install the dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

### Step 5: Open the Application

Open the Vite URL displayed in your terminal. The default URL is:

```text
http://localhost:5173
```

Make sure MongoDB and the backend server are running before accessing the application.

### Deploy the Backend to Render

The root-level `render.yaml` configures Render to build and start the backend from
the `server` directory. Create or update a Render Blueprint from this repository
and provide `MONGO_URI` when prompted. The health check uses `/api/health`.

For an existing Render web service that is not managed by a Blueprint, set:

- **Root Directory:** `server`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variable:** `MONGO_URI` set to your MongoDB connection string

The service name is not a start command; Render must run `npm start` to launch
the Express server.

---

## 🔗 6. API Endpoints

The backend provides REST API endpoints for managing internship and job applications.

**Base URL:**

```text
http://localhost:5000/api
```

### Application API

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/applications` | Retrieve all applications |
| GET | `/applications/:id` | Retrieve a specific application |
| POST | `/applications` | Create a new application |
| PUT | `/applications/:id` | Update an application |
| DELETE | `/applications/:id` | Delete an application |
| GET | `/health` | Check backend API health |

### Search Applications

Search by company or role:

```text
GET /api/applications?q=Microsoft
```

Filter by application status:

```text
GET /api/applications?status=Interview
```

Combine search and filtering:

```text
GET /api/applications?status=Interview&q=Microsoft
```

---

## Testing status and known limitations

- The repository does not currently include an automated test suite or test scripts.
- The Code0 activity log contains proposed manual test cases; it does not claim that CRUD API or MongoDB persistence tests were executed.
- Before submission, manually verify creating, listing, updating, and deleting an application, along with search, status filtering, and invalid form/API input.
- The application has no authentication or per-user data ownership; records are shared by clients that can access the API.
- The client loads the application list and filters it locally. Pagination is not implemented.

---

## 📸 7. Screenshots and Demonstration

### Application dashboard

![DevTrack application dashboard](docs/screenshots/devtrack-dashboard.png)

The screenshot shows the dashboard with application totals, search and status filtering, and a saved application. To try the workflow yourself, run the app locally and:

1. Select **Add application** and enter an opportunity.
2. Save it and view the updated dashboard.
3. Search or filter applications, then edit or delete a record.

### Code0 development evidence

The following is one of the Code0 review screenshots. The prompt and review screenshots for all five activities are in [`docs/screenshots/`](docs/screenshots/).

![Code0 project review screenshot](docs/screenshots/code0-activity-01-review.webp)

See the [AI Development Log](docs/AI_DEVELOPMENT_LOG.md) for the full activity descriptions and evidence.

---

## 🤖 8. AI Development Experience – Code0

During the development and review of DevTrack, I used **Code0 (OpenAI Codex through the VS Code extension)** as an AI development assistant.

I used Code0 to understand the existing codebase, analyse application architecture, review database integration, identify potential bugs, examine security concerns, and prepare testing strategies.

Instead of blindly accepting AI-generated suggestions, I reviewed the findings and independently checked relevant project files and application behaviour.

### 5 Specific Tasks Completed Using Code0

**1. Project Architecture and Code Understanding**

- Analysed the complete MERN project structure.
- Understood frontend and backend responsibilities.
- Reviewed React components and hooks.
- Examined communication between React, Express, Mongoose, and MongoDB.
- Identified potential code-quality improvements.

**2. MongoDB Integration and Schema Validation**

- Reviewed MongoDB connectivity using Mongoose.
- Analysed the Application model and its fields.
- Examined required fields, default values, and validation rules.
- Identified potential issues involving dates, URLs, and invalid data types.
- Prepared database validation test cases.

**3. REST API and CRUD Operations**

- Reviewed GET, POST, PUT, and DELETE endpoints.
- Understood how Express routes communicate with MongoDB.
- Analysed API request bodies and response handling.
- Reviewed search and status-filtering functionality.
- Prepared positive and negative API testing scenarios using Postman.

**4. Debugging, Error Handling, and Security Review**

- Analysed backend request-validation issues.
- Reviewed frontend API error handling.
- Examined environment-variable management.
- Reviewed CORS configuration and security considerations.
- Identified potential improvements in error responses and input validation.

**5. Testing, Refactoring, and Performance Analysis**

- Reviewed existing automated testing coverage.
- Prepared manual API and frontend testing checklists.
- Examined application loading, editing, deleting, searching, and filtering workflows.
- Identified opportunities to improve React component organization.
- Reviewed database pagination and performance improvements.

### What I Learned Through Code0

- Understanding an existing full-stack application.
- Working with AI-assisted software development tools.
- Analysing MongoDB schemas and database operations.
- Understanding REST API architecture and CRUD functionality.
- Identifying debugging and security issues.
- Preparing effective software testing strategies.
- Independently verifying AI-generated suggestions.

**Note:** The five activities were primarily read-only analysis and planning exercises. Suggested fixes and test cases were not automatically treated as implemented changes or successful test results. The detailed activity report records these distinctions.

---

## 🔮 9. Future Enhancements

Potential improvements for future versions:

- User registration and authentication.
- Individual user dashboards.
- Application deadline reminders.
- Interview scheduling and tracking.
- Resume management.
- Advanced application analytics.
- Pagination for large application lists.
- Cloud deployment.
- Additional security and rate-limiting features.

---

## 🔐 10. Security Notes

- Database credentials are stored using environment variables.
- Actual `.env` files should never be committed to GitHub.
- MongoDB connection credentials must remain private.
- Authentication and authorization should be implemented before using the application with multiple users in production.

---

## 👨‍💻 Author

**Dhivagar D**

B.Tech – Information Technology  
Kumaraguru College of Technology

GitHub: https://github.com/Dhivagar-D

---

## 🔗 Project Repository

[DevTrack – Internship & Job Application Tracker](https://github.com/Dhivagar-D/devtrack-internship-tracker)

---

**Built with ❤️ using the MERN Stack**

