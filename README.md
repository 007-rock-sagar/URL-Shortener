# URL Shortener

A full-stack URL shortener built with Node.js, Express, MongoDB, and EJS that generates short URLs, handles redirects, tracks click analytics, and serves a server-side rendered UI.

> **Status:** Work in Progress — authentication and additional features are being actively added.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Templating Engine:** EJS
- **Database:** MongoDB (via Mongoose)
- **ID Generation:** `shortid`

## Project Structure

```text
URL-shortner/
├── controllers/
│   └── url.js            # Route handlers for generation, redirect, and analytics
├── middlewares/          # Custom middlewares (upcoming)
├── models/
│   └── url.js            # Mongoose schema for shortened URLs
├── routes/
│   ├── staticRouter.js   # Frontend page routes (/)
│   └── url.js            # Backend API routes (/url)
├── views/                # EJS templates for server-side rendering
├── connect.js            # MongoDB connection helper
├── index.js              # Application entry point
├── LICENSE               # MIT License
└── package.json
```

## Routes & API Endpoints

| Method | Endpoint | Description | Request Body / Params |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Render the homepage UI (EJS) | — |
| `POST` | `/url` | Generate a new short URL | `{ "url": "https://example.com" }` or form data |
| `GET` | `/url/:shortId` | Redirect to the original URL & log visit | Path param: `shortId` |
| `GET` | `/url/analytics/:shortId` | Get total clicks and visit timestamps | Path param: `shortId` |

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

## Planned Updates

- [x] Server-side rendered UI (`views/` with EJS)
- [ ] User authentication & authorization (`middlewares/`)
- [ ] Environment variable configuration (`.env`)

## License

This project is licensed under the [MIT License](LICENSE).
````[cite: 4, 5, 6, 8]