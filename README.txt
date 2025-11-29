COMP229 - Assignment 4 - JWT Demo API
=====================================

This project shows how to protect GET and DELETE endpoints using JSON Web Tokens (JWT).

Main routes
-----------
- POST /api/login
  -> Returns a JWT token when you send a valid email and password (demo only, no real DB).

- GET /api/items
  -> Protected. Requires Authorization: Bearer <token>

- DELETE /api/items/:id
  -> Protected. Requires Authorization: Bearer <token>
  -> Only works if the user role (from token) is "admin" (use email admin@example.com to get admin role).

How to run
----------
1. Install dependencies
   npm install

2. Create .env file
   Copy .env.example to .env and adjust JWT_SECRET if you like.

3. Start the server
   npm start

4. Test with Postman / Thunder Client
   a. Login:
      - POST http://localhost:5000/api/login
      - Body (JSON):
        {
          "email": "admin@example.com",
          "password": "123456"
        }
      - Copy the "token" from the response.

   b. Protected GET:
      - GET http://localhost:5000/api/items
      - Header:
        Authorization: Bearer <paste_token_here>

   c. Protected DELETE:
      - DELETE http://localhost:5000/api/items/1
      - Header:
        Authorization: Bearer <paste_token_here>
      - Works only for admin (email admin@example.com).
