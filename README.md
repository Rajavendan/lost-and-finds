# Lost & Found Portal

A complete, production-ready full-stack web application designed for securely reporting and retrieving lost items. The project uses React, Node.js, Express, and MySQL, with custom algorithms for item matching and intelligent UI elements.

## Features

- **Authentication System**: Secure registration and login flow using JWT and bcrypt password hashing.
- **Reporting System**: Distinct flows for posting Lost or Found items. Includes image uploading straight to the server via Multer.
- **Smart Matching Algorithm**: Automatically compares newly reported items against opposites in the database, assigning match points (0-100) based on category, location, and keywords, alerting the user instantly if a match > 60 is detected.
- **Premium User Interface**: Dark-themed, glassmorphism inspired dynamic UI with custom CSS, micro-animations, and fluid responsive design without relying on bulky CSS frameworks.
- **Protected Routing**: Secures private routes on the frontend (React Router) and backend (JWT Middleware). Only you can delete your posted items.

---

## File Structure

```text
root/
├── backend/
│   ├── config/db.js           # MySQL connection pool
│   ├── controllers/           # Auth and Item business logic (incl. matching algorithm)
│   ├── middleware/            # JWT validation and Multer file upload setup
│   ├── models/                # Database query encapsulation (User & Item)
│   ├── routes/                # Express API endpoints
│   ├── uploads/               # Locally stored user images
│   ├── .env                   # Environment variables (DB credentials, JWT Secret)
│   ├── package.json
│   └── server.js              # Entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/        # Navbar, ItemCard, ProtectedRoutes
│   │   ├── context/           # React Context API for Global Auth state
│   │   ├── pages/             # Login, Register, Home, LostItems, FoundItems, ReportItem
│   │   ├── services/api.js    # Axios interceptor for JWT authorization encapsulation
│   │   ├── App.jsx            # Routing schema
│   │   ├── index.css          # Core custom styling logic (CSS variables, base classes)
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── database.sql               # MySQL Schema structure instructions
├── DOCUMENTATION.md           # Internal system and function explanations step-by-step
└── README.md                  # Detailed Setup & Runner script
```

---

## Step-by-Step Setup Guide

### 1. Database Configuration
1. Start your local MySQL server (like XAMPP or MySQL Workbench).
2. Execute the `database.sql` script into your MySQL environment to create the `lost_and_found_db` database along with the necessary `users` and `items` tables.

### 2. Backend Environment Variables
1. Navigate to the `backend/` directory.
2. Ensure you have the `.env` file present. Make sure to put your actual MySQL root password where `DB_PASSWORD=` is defined.
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
# ↓ Add your MySQL password here ↓
DB_PASSWORD=
DB_NAME=lost_and_found_db
JWT_SECRET=super_secret_jwt_key_here_lost_found
```

### 3. Running the Backend Server
1. Open a terminal and `cd backend`.
2. Ensure dependencies are installed: `npm install`
3. Start the server (runs on `http://localhost:5000`):
   - `npm start` (or `npm run dev` to watch changes).

### 4. Running the Frontend React App
1. Open a new terminal and `cd frontend`.
2. Install dependencies: `npm install`
3. Boot the React development server:
   - `npm run dev`
4. Visit the outputted local port (typically `http://localhost:5173`) in your web browser.

---

## Testing Using Postman

Here are the endpoints you may test directly via API querying:

#### `POST /api/auth/register` (Public)
Creates a new user. Body (JSON): `name`, `email`, `password`. Returns JWT token.

#### `POST /api/auth/login` (Public)
Authenticates a user. Body (JSON): `email`, `password`. Returns JWT token.

#### `POST /api/items` (Protected)
Create a new Lost/Found record. 
*Requires header: `Authorization: Bearer <your_token>`*
**Must send as `multipart/form-data`**:
- `title`, `description`, `category`, `status` (`lost` or `found`), `location`, `date`
- `image` (Type: File)

#### `GET /api/items/search?keyword=keys` (Public)
Searches all items dynamically. Optional Query Parameters: `keyword`, `location`, `category`.

---

## Explanation for Viva / Presentation Highlight

- **Security Focus**: Raw passwords are never stored. `bcryptjs` is used to hash passwords on creation and verify on login. We use a Stateless JWT approach using React Context to persist sessions securely through localStorage. Axios Interceptors automatically decorate every network request with our secure `Bearer` token.
- **Why Multer?**: Instead of saving images as very large Base64 strings natively inside the Database (which bloated tables and degrades performance severely), `Multer` intercepts the HTTP payload snippet, validates the mime-type extension, flushes the raw media permanently into a dedicated `/uploads` folder recursively mapping to `express.static()`, and finally passes just a small localized `filepath URL` metadata string back to MySQL (`image_url` property).
- **Matching Algorithm Execution**: When `createItem()` executes (via `itemController.js`), before immediately exiting the thread constraint scope, it triggers `getPotentialMatches()` grabbing solely the opposite state variables. The custom internal logic executes string manipulations and similarity scoring on the fly. Doing this immediately returns `suggestions[]` right to the user exactly as they submit instead of asking them to manually trigger a query again. This enhances UX.
- **Component Engineering Architecture**: Uses the React Context (`AuthContext`) Provider encapsulating `<App>`. The `<ProtectedRoute>` behaves as a High Order Component that wraps paths containing restricted business logic (like `/report`). If rendering is blocked on evaluation, it forcefully triggers `<Navigate>` hook pushing them back smoothly to `/login` ensuring access-level integrity on frontend visually.

---

## 🛑 Troubleshooting Common Errors

### 1. Backend: "Error connecting to MySQL... Access denied for user 'root'@'localhost' (using password: NO/YES)"
This means you **must** open `backend/.env` and type your exact MySQL root password into the `DB_PASSWORD=` field, then restart the server.

### 2. Frontend: NPM Scripts breaking randomly (`MODULE_NOT_FOUND` or `.bin is not recognized`)
**Crucial Note for Windows Users**: Your current project directory is named `lost&found`. Because it contains an ampersand (`&`), Windows `cmd.exe` (which NPM uses under the hood to run scripts) interprets `&` as a command separator and severely slices the execution path in half, breaking Vite and NPM.
**Two ways to fix this:**
- **Best Fix**: Rename the root folder from `lost&found` to `lost-and-found`. Once renamed, run `npm run dev` perfectly.
- **Alternative Fix**: Start Vite directly using Node to bypass NPM's Windows cmd wrapper by running this explicitly inside the frontend folder: `node node_modules/vite/bin/vite.js`

### 3. Backend: "EADDRINUSE: address already in use :::5000"
I have anticipated this error and already updated the `.env` file and frontend APIs to run on **Port 5001** to avoid clashes with other services you might have running on Port 5000! So running `npm start` now works flawlessly natively.
