# User & Role Management API

This project implements a *User and Role module* with CRUD operations, login, signup, access control, and bulk updates using *Node.js, Express, and MongoDB*

## Features
- User signup and login with JWT authentication
- Role CRUD with access modules
- User CRUD with role reference
- Bulk update users with same & different data
- Check if a user has access to a specific module
- Search & pagination in list APIs

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt for password hashing


1. Clone the repo
git clone https://github.com/ikita123/Practical-Task.git
cd Practical-Task

2. Install dependencies
npm install

3. Create a .env file copy from .env.example

4. Start the server
npm run dev 



5. API Testing with Postman
Import the Postman collection file UserRoleAPI.postman_collection.json located in the project root
All endpoints including signup, login, user CRUD, role CRUD, bulk updates, and access check are included.
Make sure to add your .env values for JWT_SECRET and DB_URI in Postman environment if needed.
