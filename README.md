# Support-Ticket-Helpdesk-Platform
A full-stack web application designed to simplify and manage customer support requests, ticket creation, issue tracking and resolution workflows.
The system provides a centralized platform where users can register, log in, create support tickets and track their ticket status, while support teams can manage, update and resolve reported issues.

Tech Stack
Layer	Technology
Frontend	Angular, TypeScript, HTML, CSS
Backend	Java 21, Spring Boot
Database	PostgreSQL
Authentication	Spring Security (authentication setup)
Build Tool	Maven
API Testing	Postman
Code Editor	Visual Studio Code / IntelliJ IDEA

Features

Implemented

* User registration.
* User login.
* Initial backend setup.
* PostgreSQL database setup.
* Login and authentication backend integration.
* Angular frontend project setup.
* Login page development.
* Registration page development.
* Initial frontend and backend integration.

In Progress

* Create Ticket functionality.
* Ticket management features.
* Ticket listing and tracking.
* Ticket details page.
* Frontend and backend API integration.
* Ticket status management.
* Testing and validation of application workflows.

Planned Features

* Employee and support team dashboards.
* Ticket assignment to support agents.
* Ticket priority management (Low, Medium, High).
* Ticket status updates (Open, In Progress, Resolved, Closed).
* Search and filter tickets.
* Ticket comments and communication.
* Ticket history and activity tracking.
* Role-based access control.
* Notifications for ticket updates.

Project Structure

support-ticket-management-system/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/support/ticket/
│   │   │   │       ├── config/
│   │   │   │       ├── controller/
│   │   │   │       ├── dto/
│   │   │   │       ├── entity/
│   │   │   │       ├── repository/
│   │   │   │       ├── security/
│   │   │   │       └── service/
│   │   │   └── resources/
│   │   └── test/
│   └── pom.xml
│
├── frontend/
│   └── src/
│       └── app/
│           ├── pages/
│           │   ├── login/
│           │   ├── register/
│           │   ├── ticket-list/
│           │   └── ticket-detail/
│           ├── services/
│           ├── app.routes.ts
│           └── app.config.ts
│
├── database/
│
├── .gitignore
└── README.md

Prerequisites

Make sure you have the following installed:

* Java JDK 21
* Node.js and npm
* Angular CLI
* PostgreSQL
* Maven
* Git
* Visual Studio Code or IntelliJ IDEA
* Postman

Getting Started

1. Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL
cd support-ticket-management-system

2. Configure PostgreSQL

Make sure PostgreSQL is installed and running.

Create a database for the support ticket application.

Configure the database connection in the backend configuration file:

backend/src/main/resources/application.properties

Add your local database URL, username and password.

Do not commit actual database credentials.

3. Run the Spring Boot Backend

Open a terminal:

cd backend
mvn spring-boot:run

The backend runs at:

http://localhost:8080

4. Run the Angular Frontend

Open another terminal:

cd frontend
npm install
npx ng serve

The frontend runs at:

http://localhost:4200

Database

The application uses PostgreSQL to store user and support ticket information.

The planned database structure includes:

* Users
* Roles
* Support Tickets
* Ticket Categories
* Ticket Priorities
* Ticket Status
* Ticket Comments
* Ticket History

API Testing

Postman is used to test backend APIs.

The API testing includes:

* User registration.
* User login.
* Create support ticket.
* Retrieve ticket details.
* View all tickets.
* Update ticket status.

Security

* User authentication.
* Password protection.
* Role-based access management.
* Backend validation.
* Secure database connectivity.

Additional security and authorization checks will be implemented and tested as development progresses.

Current Development Status

The project has an initial backend foundation, PostgreSQL database setup and working login and registration pages.

Frontend and backend integration is currently in progress. The next development phase focuses on completing ticket creation, ticket listing, ticket details, ticket tracking and support team management workflows.

Author

Ambem Laxmi Prasanna

B.Tech – Information Technology

Malla Reddy Engineering College for Women
