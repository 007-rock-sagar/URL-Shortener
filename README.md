# URL Shortener

A RESTful URL shortener service built with Node.js, Express, and MongoDB that generates short URLs, handles redirects, and tracks click analytics.

> **Status:** Work in Progress — features and UI are being actively added.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (via Mongoose)
- **ID Generation:** `shortid`

## Project Structure

```text
URL-shortner/
├── controllers/
│   └── url.js          # Route handlers for generation, redirect, and analytics
├── middlewares/        # Custom middlewares (upcoming)
├── models/
│   └── url.js          # Mongoose schema for shortened URLs
├── routes/
│   └── url.js          # Express router definitions
├── views/              # Frontend templates (upcoming)
├── connect.js          # MongoDB connection helper
├── index.js            # Application entry point
└── package.json
```

## API Endpoints

| Method | Endpoint | Description | Request Body / Params |
| :--- | :--- | :--- | :--- |
| `POST` | `/url` | Generate a new short URL | `{ "url": "https://example.com" }` |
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

- [ ] Server-side rendered UI (`views/`)
- [ ] User authentication & authorization (`middlewares/`)
- [ ] Environment variable configuration (`.env`)