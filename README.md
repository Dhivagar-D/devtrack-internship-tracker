# 🚀 DevTrack – Internship & Job Application Tracker

<p align="center">
&#x20; <strong>A MERN-stack application to manage, organize, and track internship and job applications in one place.</strong>
</p>

<p align="center">
&#x20; <img src="[https://img.shields.io/badge/Frontend-React-blue?logo=react](https://img.shields.io/badge/Frontend-React-blue?logo=react)" />
&#x20; <img src="[https://img.shields.io/badge/Backend-Node.js-green?logo=node.js](https://img.shields.io/badge/Backend-Node.js-green?logo=node.js)" />
&#x20; <img src="[https://img.shields.io/badge/Database-MongoDB-darkgreen?logo=mongodb](https://img.shields.io/badge/Database-MongoDB-darkgreen?logo=mongodb)" />
&#x20; <img src="[https://img.shields.io/badge/API-Express.js-black?logo=express](https://img.shields.io/badge/API-Express.js-black?logo=express)" />
&#x20; <img src="[https://img.shields.io/badge/Build-Vite-purple?logo=vite](https://img.shields.io/badge/Build-Vite-purple?logo=vite)" />
</p>

---

## 📌 About the Project

**DevTrack** is an Internship and Job Application Tracker developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

Searching and applying for internships and jobs can become difficult when application details are maintained across multiple platforms. DevTrack provides a centralized platform to organize applications and monitor recruitment progress.

Users can create, view, update, delete, search, and filter their applications through a simple dashboard.

### 🎯 Project Objectives

- Simplify internship and job application management.
- Maintain application details in one centralized location.
- Track recruitment progress through different application statuses.
- Search applications by company name or job role.
- Provide a dashboard for monitoring application statistics.

---

## ✨ Features

| Feature             | Description                                                           |
| ------------------- | --------------------------------------------------------------------- |
| Add Applications    | Create new internship and job application records.                    |
| View Applications   | Display saved application details.                                    |
| Update Applications | Edit application information and status.                              |
| Delete Applications | Remove unwanted application records.                                  |
| Status Tracking     | Track Applied, Assessment, Interview, Offered, and Rejected statuses. |
| Search              | Search applications by company or role.                               |
| Status Filtering    | Filter applications based on recruitment status.                      |
| Dashboard           | View application statistics and status counts.                        |
| Data Persistence    | Store application records in MongoDB.                                 |
| Server Validation   | Validate incoming application data.                                   |
| Error Handling      | Centralized backend error handling.                                   |

---

## 🛠️ Technology Stack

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
- Git
- GitHub
- npm
- Postman

---

## 🏗️ Application Architecture

DevTrack follows a client-server architecture.


The outer code fence above is illustrative: in your actual README, use exactly three backticks at the beginning and end of the diagram, with no extra backticks.

Do the same for the project folder structure and JSON examples.

## What I recommend after this

1. Fix Markdown formatting.
2. Add professional technology badges.
3. Add actual application screenshots.
4. Verify installation instructions against your project.
5. Commit and push the final README.
6. Deploy the application online.

**First, let's fix the Markdown formatting.** Open your README and tell me when you've reached the Application Architecture section. We'll do it one section at a time.
### Architecture Flow

1. The user interacts with the React frontend.
2. The frontend sends HTTP requests to the Express backend.
3. Node.js processes the incoming requests.
4. Mongoose communicates with MongoDB.
5. MongoDB stores and retrieves application records.
6. The backend returns responses to the frontend.

---

## 📂 Project Structure

```text
devtrack-mern-starter/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── models/
│   │   │   └── Application.js
│   │   │
│   │   ├── routes/
│   │   │   └── applicationRoutes.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── package.json
│   └── package-lock.json
│
├── docs/
│   └── screenshots/
│       ├── AI_DEVELOPMENT_LOG.md
│       └── Code0 activity screenshots
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run DevTrack locally.

### Prerequisites

Install the following before starting:

- [Node.js](https://nodejs.org/) (version 20 or above)
- npm
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) or MongoDB Atlas
- [Visual Studio Code](https://code.visualstudio.com/)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Dhivagar-D/devtrack-internship-tracker.git
```

Navigate into the project:

```bash
cd devtrack-internship-tracker
```

### 2. Configure the Backend

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your local MongoDB URI or MongoDB Atlas connection string.

Start the backend:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### 3. Configure the Frontend

Open another terminal and navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open the URL provided by Vite. Normally:

```text
http://localhost:5173
```

### 4. Run the Application

Make sure:

- MongoDB is running and accessible.
- The backend server is running on port 5000.
- The frontend development server is running.

You can now use DevTrack through your browser.

---

## 🔗 API Documentation

The backend provides REST API endpoints for managing internship and job applications.

Base URL:

```text
http://localhost:5000/api
```

### Application Endpoints

| Method | Endpoint            | Description                     |
| ------ | ------------------- | ------------------------------- |
| GET    | `/applications`     | Retrieve all applications       |
| GET    | `/applications/:id` | Retrieve a specific application |
| POST   | `/applications`     | Create a new application        |
| PUT    | `/applications/:id` | Update an existing application  |
| DELETE | `/applications/:id` | Delete an application           |
| GET    | `/health`           | Check backend health            |

### Search and Filtering

Search by company or role:

```http
GET /api/applications?q=Microsoft
```

Filter by application status:

```http
GET /api/applications?status=Interview
```

Combine search and filtering:

```http
GET /api/applications?status=Interview&q=Microsoft
```

### Example POST Request

```json
{
  "company": "Microsoft",
  "role": "Software Developer Intern",
  "status": "Applied",
  "appliedDate": "2026-12-17",
  "location": "Remote",
  "jobUrl": "https://example.com/jobs/123",
  "notes": "MERN practical assessment"
}
```

---

## 🧪 Testing Checklist

The following tests can be used to verify application functionality.

- [ ] Create a new application.
- [ ] Verify that the application appears in the dashboard.
- [ ] Refresh the page and verify data persistence.
- [ ] Test form validation with missing company and role fields.
- [ ] Update an existing application.
- [ ] Change the application status.
- [ ] Search by company name.
- [ ] Search by job role.
- [ ] Filter applications by status.
- [ ] Delete an application.
- [ ] Verify backend error handling.
- [ ] Test invalid and non-existent application IDs using Postman.
- [ ] Verify database connection error handling.

---

## 📸 Screenshots and Demo

Application screenshots and a live demo will be added here after capturing and verifying the running application.

Suggested screenshots:

1. Dashboard overview.
2. Application listing.
3. Add application form.
4. Edit application interface.
5. Application status tracking.
6. Search and filtering functionality.

Screenshots will be maintained in:

```text
docs/screenshots/
```

---

## 🤖 Code0 AI Development Experience

This project also includes documentation of AI-assisted development activities.

The development log and supporting screenshots are maintained in:

```text
docs/screenshots/AI_DEVELOPMENT_LOG.md
```

The documentation records actual development activities, AI suggestions, independent verification, and outcomes.

**Note:** Only verified activities and actual development results should be documented.

---

## 🔮 Future Enhancements

The following features are potential improvements for future versions:

- User authentication and registration.
- Individual user dashboards.
- Pagination for application records.
- Application deadline reminders.
- Interview scheduling and tracking.
- Resume management.
- Analytics and application success statistics.
- Cloud deployment.
- Improved security and rate limiting.

---

## 🔐 Security Notes

- Environment variables are used to store database configuration.
- Actual `.env` files should never be committed to GitHub.
- MongoDB connection credentials should remain private.
- Production deployment should include authentication, authorization, input sanitization, and appropriate security controls.

---

## 👨‍💻 Author

**Dhivagar D**

B.Tech – Information Technology

Kumaraguru College of Technology

GitHub: [Dhivagar-D](https://github.com/Dhivagar-D)

---

## 🔗 Project Repository

[DevTrack – Internship & Job Application Tracker](https://github.com/Dhivagar-D/devtrack-internship-tracker)

---

<p align="center">   <strong>Built with ❤️ using the MERN Stack</strong> </p>
