# URL Shortener

A full-stack URL shortener built with Node.js, Express, MongoDB, and EJS featuring stateless JWT authentication (cookies & Bearer headers), role-based access control (RBAC), per-user URL scoping, instant redirects, and click analytics.

> **Status:** Work in Progress — password hashing and environment variable configuration are planned next.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Templating Engine:** EJS
- **Database:** MongoDB (via Mongoose)
- **Authentication & Authorization:** Stateless JWT (`jsonwebtoken` + `cookie-parser`) with Role-Based Access Control (`NORMAL`, `ADMIN`)
- **ID Generation:** `shortid`

## Project Structure

```text
URL-shortner/
├── controllers/
│   ├── authusers.js      # User signup, login, and auth view handlers
│   └── url.js            # Short URL generation, redirect, analytics, and admin views
├── middlewares/
│   └── auth.js           # checkForAuthentication (cookie/Bearer) & restrictTo (RBAC)
├── models/
│   ├── url.js            # Mongoose schema for shortened URLs (linked to creator)
│   └── users.js          # Mongoose schema for users (includes role field)
├── routes/
│   ├── authusers.js      # Auth routes (/user)
│   ├── staticRouter.js   # Frontend & admin page routes (/, /admin/urls, /login, /signup)
│   └── url.js            # URL API routes (/url)
├── services/
│   └── auth.js           # JWT signing & verification (embeds _id, email, role)
├── views/
│   ├── home.ejs          # Main dashboard UI
│   ├── login.ejs         # Login page
│   └── signup.ejs        # Signup page
├── connect.js            # MongoDB connection helper
├── index.js              # Application entry point
├── LICENSE               # MIT License
└── package.json
```

## Authentication & Authorization

- **Dual JWT Transport:** `checkForAuthentication` runs on every request, checking the `token`/`uid` cookie first (for browser EJS sessions) and falling back to the `Authorization: Bearer <token>` header (for Postman/API clients).
- **Role-Based Access Control (RBAC):** `restrictTo(roles)` guards protected routes by checking `req.user.role` against allowed roles (`NORMAL`, `ADMIN`). Unauthenticated users are redirected to `/login`; authenticated users lacking the required role receive `Unauthorized`.

## Routes & API Endpoints

| Method | Endpoint | Description | Allowed Roles |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Render dashboard with the logged-in user's URLs | `NORMAL`, `ADMIN` |
| `GET` | `/admin/urls` | Render dashboard with all users' shortened URLs | `ADMIN` |
| `GET` | `/signup` | Render user registration page | Public |
| `GET` | `/login` | Render user login page | Public |
| `POST` | `/user` | Register a new user (default role: `NORMAL`) | Public |
| `POST` | `/user/login` | Authenticate user & issue JWT | Public |
| `POST` | `/url` | Generate a new short URL | `NORMAL`, `ADMIN` |
| `GET` | `/url/:shortId` | Redirect to original URL & log visit timestamp | `NORMAL`, `ADMIN` |
| `GET` | `/url/analytics/:shortId` | Get total clicks and visit history | `NORMAL`, `ADMIN` |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/) running locally on `mongodb://127.0.0.1:27017`

### Installation & Setup

1. Clone the repository:
   ```bash
   git clone [https://github.com/007-rock-sagar/url-shortener.git](https://github.com/007-rock-sagar/url-shortener.git)
   cd url-shortener
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The server will run at `http://localhost:8001`.

> **Note:** The JWT signing secret is currently configured in `services/auth.js` for local development and will be migrated to `.env` in an upcoming update.

## Planned Updates

- [x] Server-side rendered UI (`views/` with EJS)
- [x] Per-user URL scoping & stateless JWT authentication (cookies + Bearer headers)
- [x] Role-Based Access Control (`NORMAL` & `ADMIN`) with `/admin/urls`
- [ ] Move JWT secret & MongoDB URI to environment variables (`.env`)
- [ ] Password hashing (`bcrypt`) & token expiration

## License

This project is licensed under the [MIT License](LICENSE).
````[cite: 5, 8, 9, 10]

---
