# Lost & Found Portal Documentation

This document explains the internal workings of the "Lost & Found Portal" project step by step.

## 1. Backend Setup

### 1.1 Node.js & Express Initialization
- `package.json` is created with dependencies for our server: `express` (web framework), `mysql2` (database driver), `bcryptjs` (password hashing), `jsonwebtoken` (auth tokens), `multer` (file handling), `cors` (cross-origin requests), and `dotenv` (environment variables).
- `server.js` serves as the entry point of the application. It initializes an Express app, configures CORS and JSON body parsing, and sets up a static folder for `uploads/` so images can be accessed publicly.

### 1.2 Database Configuration (`config/db.js`)
- We use the `mysql2` package to connect to a MySQL database named `lost_and_found_db`.
- It connects using credentials stored securely in the `.env` file and exports the connection object so other files can run queries (`db.promise()`).

## 2. Database Design (MySQL)

### 2.1 Table Structure
The database `lost_and_found_db` consists of two main tables:
1. `users`: Stores user credentials. `password` is hashed securely by `bcryptjs`.
2. `items`: Stores all lost and found item records, referencing the `user_id` as a foreign key to track ownership.

## 3. Authentication Implementation

### 3.1 User Model (`models/User.js`)
- Contains static methods to query the database.
- `findByEmail`: Used heavily in login and registration to ensure uniqueness.
- `create`: Inserts a new user with a bcrypt-hashed password.

### 3.2 Authorization Flow (`controllers/authController.js`)
- **Registration**: We validate input, ensure the email doesn't exist, hash the password (cost factor 10), save to DB, and return a JWT for immediate login state.
- **Login**: We fetch the user by email, compare the raw password against the hashed store using `bcrypt.compare`, and return a JWT if valid.

### 3.3 JWT Protection (`middleware/authMiddleware.js`)
- Reads the `Authorization: Bearer <token>` header.
- Decodes the token to fetch the `user_id`, queries the DB to find the user, and attaches `req.user` for the subsequent route to use. Converts an unprotected route to a protected one.

## 4. Item CRUD Implementation
- **Item Model**: Handles core SQL operations like `create`, `findById`, `findByStatus`, `search`, `delete`.
- **Item Routes**: Maps endpoints like `GET /api/items/lost` or `POST /api/items` to controller methods. Uses `protect` middleware for actions requiring login.
- **Multer Integration**: `middleware/uploadMiddleware.js` parses incoming `multipart/form-data`, saves valid images (JPG/PNG) to `uploads/` dir with a unique timestamped name, and passes the filepath down.

## 5. Matching System Workflow
- When a user successfully creates a new Lost/Found item via `POST /api/items`.
- The `itemController` grabs all items of the *opposite* status from the DB.
- It calculates a **Match Score** for each item:
  - Exact Category match: +40 points
  - Overlapping Location string: +30 points
  - Shared significant keywords (title/description): +30 points
- If total score >= 60, it's flagged as a possible match and returned immediately to the frontend in the API response under `suggestions`.

