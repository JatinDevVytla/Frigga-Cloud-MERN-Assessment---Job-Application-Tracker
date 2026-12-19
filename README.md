# GAUNTLET — Job Application Tracker

**A full-stack MERN application for managing and tracking job applications throughout the recruitment process.**

GAUNTLET is a job application tracking platform designed to help students and job seekers organize their placement and off-campus applications in one place. Users can record applications, monitor interview progress, manage recruitment stages, and view an overview of their job search activity through a centralized dashboard.

The application features secure authentication, user-specific data management, application filtering, and a responsive interface.

**Live Application:** [https://gauntlet-jobs.vercel.app](https://gauntlet-jobs.vercel.app)

**GitHub Repository:** [Frigga Cloud MERN Assessment – Job Application Tracker](https://github.com/JatinDevVytla/Frigga-Cloud-MERN-Assessment---Job-Application-Tracker)

---

## 1. Features and Functionality

### User Authentication

- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Secure, user-specific application data.
- Protected application management endpoints.

### Job Application Management

- Add new job applications with company information and job description links.
- Categorize applications as On-Campus or Off-Campus.
- Record application dates and additional notes.
- Edit existing application details.
- Delete applications with confirmation.

### Recruitment Stage Tracking

Track applications through the following recruitment stages:

| Stage | Description |
|---|---|
| Applied | Application submitted |
| OA | Online Assessment |
| TR1 | Technical Round 1 |
| TR2 | Technical Round 2 |
| TR3 | Technical Round 3 |
| HR Round | Human Resources Interview |
| Offer | Job offer received |
| Rejected | Application rejected |

Each application includes a visual progress indicator, allowing users to monitor their recruitment progress.

### Dashboard and Filtering

- View total applications and recruitment statistics.
- Monitor applications currently in progress.
- Track offers and rejected applications.
- Filter applications by recruitment stage.
- Filter by campus or off-campus category.
- Search applications by company name.
- Paginated application listings.

### Company Identification

- Automatic company-domain extraction from job links.
- Company logo display using domain-based favicon lookup.
- Fallback company initials when logos are unavailable.

### Responsive Interface

- Custom GAUNTLET futuristic-punk design system.
- Dark-themed interface.
- Responsive desktop and mobile layouts.
- Mobile navigation and filter interface.

---

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modelling |
| Express.js | Backend REST API |
| React.js | Frontend user interface |
| Node.js | Backend runtime |
| Vite | Frontend development and build tooling |
| Tailwind CSS | Styling and responsive design |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Helmet | HTTP security headers |
| Jest | Automated testing |
| Supertest | API testing |
| Vercel | Application deployment |
| Git & GitHub | Version control and source management |

---

## 3. Application Architecture

GAUNTLET follows a modular client-server architecture.

The frontend communicates with the Express backend through REST API endpoints. The backend handles authentication, request validation, business logic, and database operations using Mongoose.

### Architecture Overview

The following diagram illustrates the overall architecture of GAUNTLET, including the React frontend, Express backend, authentication, application management, MongoDB persistence, and external services.

![GAUNTLET Application Architecture](docs/design-reference/architecture.webp)

*Figure 1: GAUNTLET – Full-Stack Application Architecture*

The application follows three main architectural layers:

- **Frontend:** React components handle user interactions, application routing, authentication, and dashboard rendering.
- **Backend:** Express routes, controllers, middleware, and validation handle API requests and business logic.
- **Persistence:** MongoDB stores user accounts and job application records through Mongoose models.

External services are used for database connectivity and company logo retrieval.

### Project Structure

```text
Frigga-Cloud-MERN-Assessment/
│
├── api/
│   └── index.js
│
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── hooks/
│       ├── services/
│       └── utils/
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── utils/
│   │
│   └── tests/
│
├── docs/
│   └── design-reference/
│       └── architecture.webp
│
├── package.json
├── package-lock.json
├── vercel.json
└── README.md
```

### Backend API Endpoints

| Method | Endpoint | Functionality |
|---|---|---|
| GET | `/api/health` | API health check |
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/applications` | Retrieve applications |
| GET | `/api/applications/stats` | Retrieve application statistics |
| POST | `/api/applications` | Create an application |
| GET | `/api/applications/:id` | Retrieve a specific application |
| PATCH | `/api/applications/:id` | Update application details |
| DELETE | `/api/applications/:id` | Delete an application |

Application endpoints require JWT authentication.

---

## 4. Security Implementation

Security was considered throughout the application development process.

- Passwords are hashed using bcrypt before database storage.
- JWT authentication protects application management endpoints.
- Database queries enforce user ownership to prevent unauthorized access to another user's applications.
- Input validation and allow-listed fields help prevent malicious requests and mass-assignment vulnerabilities.
- Search inputs are escaped to prevent regular-expression abuse.
- User-supplied job links are validated to accept HTTP and HTTPS URLs.
- The backend does not fetch user-submitted job URLs, reducing Server-Side Request Forgery (SSRF) risks.
- Helmet provides additional HTTP security headers.
- Rate limiting is implemented on authentication routes.
- Centralized error handling prevents unnecessary exposure of internal server details.

---

## 5. Setup and Installation

### Prerequisites

Make sure the following are installed:

- Node.js 20 or later.
- npm.
- Git.
- MongoDB Atlas account or a local MongoDB instance.

### Step 1: Clone the Repository

```bash
git clone https://github.com/JatinDevVytla/Frigga-Cloud-MERN-Assessment---Job-Application-Tracker.git
```

Navigate into the project directory:

```bash
cd Frigga-Cloud-MERN-Assessment---Job-Application-Tracker
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

Configure the following variables:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Generate a secure JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Replace the placeholder values with your actual MongoDB connection string and generated JWT secret.

**Important:** Never commit your `.env` file or expose database credentials and authentication secrets publicly.

### Step 4: Run the Application

Start the development environment:

```bash
npm run dev
```

The application will be available at:

| Component | Local URL |
|---|---|
| React Frontend | http://localhost:5173 |
| Express Backend | http://localhost:5000 |
| API Health Check | http://localhost:5000/api/health |

The Vite development server proxies API requests to the Express backend.

---

## 6. Testing

The project includes automated tests using Jest, Supertest, and mongodb-memory-server.

Run the test suite using:

```bash
npm test
```

The tests cover:

- Application domain and URL parsing.
- Input validation and allowed fields.
- API health checks and error handling.
- Authentication and registration.
- Password hashing and login validation.
- Application CRUD operations.
- User ownership and access control.
- Search, filtering, and statistics.

The first test run may download a MongoDB binary required by mongodb-memory-server.

---

## 7. Deployment and Demonstration

### Deployment

The application is deployed using Vercel, with MongoDB Atlas providing cloud database functionality.

The deployment configuration includes:

- Vercel frontend and serverless API deployment.
- MongoDB Atlas database connectivity.
- Environment variable configuration.
- API routing and rewrite configuration.
- HTTP security headers.

### Live Demonstration

**Application:** [https://gauntlet-jobs.vercel.app](https://gauntlet-jobs.vercel.app)

**Source Code:** [GitHub Repository](https://github.com/JatinDevVytla/Frigga-Cloud-MERN-Assessment---Job-Application-Tracker)

### Screenshots

Application screenshots and a demonstration video can be added here.

Recommended screenshots:

1. Login and registration interface.
2. Main application dashboard.
3. Add job application interface.
4. Recruitment stage tracking.
5. Application statistics and filtering.

---

### Demo Login Credentials

Evaluators can use the following demo account to explore the application's features without creating a new account.

| Field | Details |
|---|---|
| Email | `demo@gauntlet.com` |
| Password | `GauntletDemo@2026` |
| Account Name | Demo User |

**Sample Job Applications**

The demo account can include the following sample applications to demonstrate the application's tracking functionality:

| Company | Position | Location | Status |
|---|---|---|---|
| Google | Software Engineer | Bengaluru | Interview |
| Microsoft | AI/ML Engineer | Hyderabad | Applied |
| Amazon | SDE I | Bengaluru | Offer |
| Atlassian | Graduate Software Engineer | Bengaluru | Interview |
| Deloitte | Associate Analyst | Bengaluru | Applied |
| HCLTech | Graduate Engineer Trainee | Bengaluru | Offer |
| NVIDIA | Machine Learning Engineer | Pune | Saved |
| Accenture | Associate Software Engineer | Bengaluru | Rejected |
| IBM | Associate Developer | Hyderabad | Applied |
| Oracle | Consultant Associate | Bengaluru | Interview |

**Note:** These are demonstration credentials and sample records previously proposed for the project. Create the account and populate its records in MongoDB before publishing them as working demo credentials. Do not use a real personal account or password.

---

## 8. AI Development Experience — Code0 (CodeZero)

CodeZero (Code0) is an AI-powered engineering workspace integrated into Visual Studio Code. It helps developers understand, explore, and work with existing codebases by providing repository context, code relationships, feature mapping, and development planning.

During the development of GAUNTLET, Code0 was used as an AI-assisted development tool to explore the project structure, understand existing functionality, plan feature implementations, and support the development workflow.

Its code exploration and planning capabilities helped break down the development process into smaller tasks and made it easier to understand how different parts of the application interact.

### Specific Development Tasks

**1. Understanding the Project Structure**

Used Code0 to explore the existing repository and understand how the different parts of the application are organized. This included examining the React frontend, Express backend, API routes, database models, and their relationships.

This helped in understanding the overall application architecture and identifying where different features and functionalities were implemented.

**2. Feature Planning and Implementation**

Used Code0 to explore existing functionality and plan the implementation of important application features. This included understanding the authentication workflow, job application management, and recruitment-stage tracking.

It helped break down larger development requirements into smaller tasks and identify the relevant components and files involved in implementing changes.

**3. Debugging and Code Review**

Used Code0 to investigate existing code, understand potential issues, and review changes during development. Its repository context and Git-related features helped examine modified files and understand how changes affected different parts of the application.

This made it easier to navigate the codebase, identify areas requiring attention, and maintain consistency while developing and improving the application.

### Overall Experience

Using Code0 provided a more structured approach to AI-assisted software development. Instead of relying only on individual code suggestions, it helped with understanding the repository, exploring relationships between components, and planning development tasks.

It demonstrated how AI-powered engineering tools can support developers throughout the software development lifecycle, from understanding an existing codebase to implementing and reviewing changes.

---

## 9. Conclusion

GAUNTLET demonstrates the development of a full-stack web application using the MERN stack.

The project brings together frontend development, REST API design, database management, authentication, security considerations, automated testing, and cloud deployment.

It addresses a practical problem faced by students and job seekers by providing a centralized platform to organize applications and track recruitment progress.

The project also demonstrates the use of AI-assisted software development tools, including Code0, as part of a structured development workflow.

---

**Developed by:** Jatin Dev Vytla

**Project:** GAUNTLET — Job Application Tracker

**Repository:** [GitHub](https://github.com/JatinDevVytla/Frigga-Cloud-MERN-Assessment---Job-Application-Tracker)

**Live Application:** [GAUNTLET](https://gauntlet-jobs.vercel.app)
