# URL Shortener

A full-stack URL shortener built with Node.js, Express, MongoDB, and EJS featuring stateless JWT authentication, per-user URL scoping, instant redirects, and click analytics.

> **Status:** Work in Progress — authorization improvements and environment configuration are planned next.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Templating Engine:** EJS
- **Database:** MongoDB (via Mongoose)
- **Authentication:** Stateless JWT (`jsonwebtoken` + `cookie-parser`)
- **ID Generation:** `shortid`

## Project Structure

```text
URL-shortner/
├── controllers/
│   ├── authusers.js      # User signup & login handlers
│   └── url.js            # Short URL generation, redirect, and analytics
├── middlewares/
│   └── auth.js           # Route protection & JWT verification middleware
├── models/
│   ├── url.js            # Mongoose schema for shortened URLs (linked to user)
│   └── users.js          # Mongoose schema for registered users
├── routes/
│   ├── authusers.js      # Auth routes (/user)
│   ├── staticRouter.js   # Frontend page routes (/, /login, /signup)
│   └── url.js            # Backend API routes (/url)
├── services/
│   └── auth.js           # JWT signing & verification logic
├── views/
│   ├── home.ejs          # Main dashboard UI
│   ├── login.ejs         # Login page
│   └── signup.ejs        # Signup page
├── connect.js            # MongoDB connection helper
├── index.js              # Application entry point
├── LICENSE               # MIT License
└── package.json
```

## Routes & API Endpoints

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Render homepage dashboard with user's shortened URLs | Authenticated |
| `GET` | `/signup` | Render user registration page | Public |
| `GET` | `/login` | Render user login page | Public |
| `POST` | `/user` | Register a new user | Public |
| `POST` | `/user/login` | Authenticate user & issue JWT cookie (`uid`) | Public |
| `POST` | `/url` | Generate a new short URL | Authenticated |
| `GET` | `/url/:shortId` | Redirect to original URL & log visit timestamp | Public |
| `GET` | `/url/analytics/:shortId` | Get total clicks and visit history | Authenticated |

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

> **Note:** The JWT signing secret is currently configured directly in `services/auth.js` for local development and will be migrated to `.env` in an upcoming update.

## Planned Updates

- [x] Server-side rendered UI (`views/` with EJS)
- [x] User authentication & per-user URL scoping (`middlewares/auth.js`)
- [x] Stateless authentication with JWT (`jsonwebtoken`)
- [ ] Move JWT secret & MongoDB URI to environment variables (`.env`)
- [ ] Role-based authorization & password hashing

## License

This project is licensed under the [MIT License](LICENSE).
````[cite: 4, 5, 8, 9, 10]