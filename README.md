Sweet Shop Management System
----------------------------

📖 About the Project

The Sweet Shop Management System is a full-stack inventory application designed to simulate a real-world e-commerce environment. It addresses the challenge of managing dynamic stock levels while ensuring secure access for different types of users.

The application is built around three core pillars:

Security: Implements Role-Based Access Control (RBAC) using JWT (JSON Web Tokens). This ensures that while customers can seamlessly browse and purchase, sensitive administrative actions (like restocking or deleting items) are strictly locked behind Admin privileges.

Data Integrity: Features robust backend logic to prevent over-selling. The system automatically validates stock levels before every purchase transaction, ensuring inventory counts never drop below zero.

User Experience: A responsive, clean React frontend that adapts the interface based on the logged-in user's role—hiding complex management tools from regular customers to keep the shopping experience simple and intuitive.

✨ Key Features

Secure Authentication: User registration and login with BCrypt password hashing and JWT issuance.

Role-Based Dashboards:

Customer View: Clean product grid, search/filtering, and Buy functionality.

Admin View: Exclusive access to an Add Inventory panel, delete capabilities, and one-click restocking tools.

Real-Time Inventory Logic: Buy actions instantly decrement stock in the PostgreSQL database; items automatically disable when stock hits 0.

Search & Filter: Optimized backend JPA queries allow for instant searching by name or category.

Test-Driven Development (TDD): Critical business logic is verified using JUnit 5 and Mockito to ensure reliability.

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
Screenshots of final application in action.

<img width="549" height="621" alt="image" src="https://github.com/user-attachments/assets/6cf7e92a-1cf6-4309-a229-96c543315c1d" />

<img width="516" height="630" alt="image" src="https://github.com/user-attachments/assets/ca1aa9b7-f79a-4d87-8a5d-f8f6610f7e4a" />

<img width="1523" height="689" alt="image" src="https://github.com/user-attachments/assets/2163b899-3d42-4f32-88d7-afa2fd5dc40c" />

------------------------------------------------------------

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
