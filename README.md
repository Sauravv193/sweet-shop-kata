Sweet Shop Management System
----------------------------

A full-stack inventory management system built for the Coding Kata.
Backend: Spring Boot (JWT, Spring Security, JPA)
Frontend: React (Vite + Tailwind)
Database: PostgreSQL

Technologies Used:
- Java 17
- Spring Boot 3
- Spring Security (JWT)
- Spring Data JPA
- PostgreSQL
- React + Vite
- Tailwind CSS
- Axios
- React Router
- JUnit 5, Mockito

------------------------------------------------------------
SETUP INSTRUCTIONS
------------------------------------------------------------

Prerequisites:
- Java 17+
- Node.js
- PostgreSQL (Database name: sweetshop_db)

------------------------------------------------------------
1. BACKEND SETUP
------------------------------------------------------------

cd backend
# Open src/main/resources/application.properties
# Update DB username/password if needed.

./mvnw spring-boot:run

API runs at:
http://localhost:8080

------------------------------------------------------------
2. FRONTEND SETUP
------------------------------------------------------------

cd frontend
npm install
npm run dev

UI runs at:
http://localhost:5173

------------------------------------------------------------
USAGE GUIDE
------------------------------------------------------------

Register:
- Open the UI and register a new account.

Login:
- Log in using your created credentials.

Default role:
- USER (can search and buy items)

Admin Access:
To grant admin role, run this SQL update:

UPDATE users SET role = 'ADMIN' WHERE username = 'your_username';

Then logout and login again to see Admin options (Add/Restock/Delete).

------------------------------------------------------------
AI USAGE (Reflection)
------------------------------------------------------------

Tools Used:
- Gemini
- ChatGPT

How they were used:
- Generated initial setup (pom.xml, React boilerplate)
- Debugged Tailwind CSS config issues
- Helped resolve Spring Security "Access Denied" problems
- Suggested UI improvements
- Saved time on setup and troubleshooting

------------------------------------------------------------
End
------------------------------------------------------------
