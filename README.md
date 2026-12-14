# Link Shortener

A full-stack URL Shortener and Click Analytics web application built with **React + Vite** on the frontend and **Node.js, Express, and MongoDB (Mongoose)** on the backend.

## Tech Stack

- **Frontend:** React 19, Vite 8, Axios, CSS3
- **Backend:** Node.js, Express 5, Mongoose 8, CORS, dotenv
- **Database:** MongoDB / MongoDB Atlas

## Features

- **URL Validation:** Validates URLs on both client and server to allow only `http://` and `https://` protocols.
- **Short Code Generation:** Generates 7-character URL-safe `base64url` codes using Node's built-in `crypto.randomBytes` with duplicate-key retry handling.
- **Redirect & Atomic Click Tracking:** Visiting `/:shortCode` atomically increments the click counter (`$inc`) in MongoDB and redirects (`302`) to the original URL.
- **Analytics & History Management:**
  - View detailed analytics for the active link (Original URL, Short URL, Total Clicks, Created On).
  - Browse **Recent Shortened Links** persisted in MongoDB with aggregate total clicks across all links.
  - **Inspect** any saved link, **Copy** short URLs with inline clipboard feedback, **Refresh Clicks**, or **Delete** links.
- **Responsive UI & Error Handling:** Clean mobile-friendly layout with inline validation messages and dismissible error banners.

## Project Structure

```text
link-shortener/
├── .env.example                    # Frontend environment variable template
├── eslint.config.js                # ESLint config (React frontend + Node backend)
├── index.html                      # HTML entry point
├── package.json                    # Frontend dependencies & scripts
├── src/
│   ├── App.jsx                     # Main application state & API integration
│   ├── App.css                     # Component & responsive styles
│   ├── index.css                   # Base styles & layout reset
│   ├── main.jsx                    # React root mount
│   └── components/
│       ├── Navbar.jsx              # Top navigation bar
│       ├── UrlForm.jsx             # URL input form & validation
│       ├── UrlCard.jsx             # Shortened URL result card (Copy & Visit)
│       ├── Analytics.jsx           # Link analytics, history list & actions
│       └── Footer.jsx              # Footer section
└── backend/
    ├── .env.example                # Backend environment variable template
    ├── package.json                # Backend dependencies & scripts
    ├── server.js                   # Express app setup, middleware & route mounting
    ├── config/
    │   └── db.js                   # MongoDB connection helper
    ├── models/
    │   └── Url.js                  # Mongoose Url schema
    ├── routes/
    │   └── urlRoutes.js            # /api routes (shorten, urls, delete)
    └── controllers/
        └── urlController.js        # Route handlers & URL validation helpers
```

## Environment Variables

### Backend (`backend/.env`)

Create `backend/.env` based on [backend/.env.example](backend/.env.example):

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/link-shortener?retryWrites=true&w=majority
BASE_URL=http://localhost:5000
CLIENT_URL=http://localhost:5173
```

- `PORT` — Port for the Express server (defaults to `5000`).
- `MONGO_URI` — MongoDB or MongoDB Atlas connection string (required). Make sure your IP is allowed in MongoDB Atlas **Network Access**.
- `BASE_URL` — Public base URL used when building returned `shortUrl` links (falls back to the incoming request host if omitted).
- `CLIENT_URL` — Allowed CORS origin for the frontend (defaults to open CORS if omitted).

### Frontend (`.env`, optional)

Create `.env` in the root folder based on [.env.example](.env.example) if your backend runs on a non-default URL:

```env
VITE_API_URL=http://localhost:5000/api
```

## Installation & Running Locally

> **Windows PowerShell note:** If `npm` is blocked by execution policy (`npm.ps1`), use `npm.cmd` instead.

### 1. Start the Backend

```bash
cd backend
npm install
npm run dev
```

- Runs with `nodemon server.js` (or use `npm start` for `node server.js`).
- Expected console logs: `Server Running on Port 5000` and `MongoDB Connected Successfully`.

### 2. Start the Frontend

In a second terminal from the project root (`link-shortener/`):

```bash
npm install
npm run dev
```

- Opens on `http://localhost:5173/`.

## Available Scripts (Frontend Root)

- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle into `dist/`
- `npm run lint` — Run ESLint across `src/`, `api/`, and `backend/`
- `npm run preview` — Preview the production build locally

## Deploying to Vercel

This project is pre-configured for **single-project Vercel deployment** via [vercel.json](vercel.json) and [api/index.js](api/index.js) (serving both the Vite frontend and Express API + short-link redirects on the same domain).

1. **Allow Vercel in MongoDB Atlas**
   - In **MongoDB Atlas → Network Access → Add IP Address**, allow `0.0.0.0/0`.
2. **Push to GitHub & Import in Vercel**
   - Go to **Vercel → Add New Project → Import** your repository (leave **Root Directory** as `.`).
   - [vercel.json](vercel.json) automatically configures `installCommand`, `buildCommand`, `outputDirectory` (`dist`), and rewrites for `/api/*` and `/:shortCode`.
3. **Add Environment Variables in Vercel (Project → Settings → Environment Variables)**
   - `MONGO_URI` = your MongoDB Atlas connection string (with database name, e.g. `/link-shortener`)
   - *(Optional)* `BASE_URL` = your production URL (e.g. `https://your-app.vercel.app`) — if omitted, the backend builds `shortUrl` automatically from the incoming HTTPS request host.
   - *(Optional)* `CLIENT_URL` = your production URL (e.g. `https://your-app.vercel.app`)
   - Note: `VITE_API_URL` is **not** needed on Vercel because production builds default to `/api` on the same domain.
4. **Deploy**
   - Click **Deploy**. Your frontend, `/api/*` endpoints, and `https://your-app.vercel.app/<shortCode>` redirects will all work on one domain.

## Database Schema (`Url`)

Stored in MongoDB via [backend/models/Url.js](backend/models/Url.js):

| Field | Type | Constraints / Default |
| --- | --- | --- |
| `originalUrl` | `String` | Required (`http://` or `https://`) |
| `shortCode` | `String` | Required, unique |
| `clicks` | `Number` | Default `0` |
| `createdAt` | `Date` | Default `Date.now` |

## API Endpoints

| Method | Endpoint | Description | Responses |
| --- | --- | --- | --- |
| `GET` | `/` | Backend health check | `200` text message |
| `POST` | `/api/shorten` | Create a shortened URL (`{ "originalUrl": "https://..." }`) | `201` created object, `400` invalid URL |
| `GET` | `/api/urls` | Fetch all shortened URLs sorted newest first | `200` array of URL objects |
| `DELETE` | `/api/delete/:id` | Delete a URL document by MongoDB `_id` | `200` deleted, `400` invalid ID, `404` not found |
| `GET` | `/:shortCode` | Increment `clicks` atomically and redirect to `originalUrl` | `302` redirect, `404` not found, `400` invalid stored protocol |

### Example `POST /api/shorten` Response (`201`)

```json
{
  "_id": "675d1234abcd5678ef901234",
  "originalUrl": "https://example.com",
  "shortCode": "aB3xY9z",
  "shortUrl": "http://localhost:5000/aB3xY9z",
  "clicks": 0,
  "createdAt": "2026-12-14T17:30:00.000Z"
}
```
