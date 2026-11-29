# Clinora AI

**Clinora AI** is a multilingual healthcare clinical assistant, Electronic Medical Record (EMR) dashboard, and patient portal supporting **English**, **Hindi (हिन्दी)**, and **Tamil (தமிழ்)**.

It enables clinicians to register patients, record consultations, translate clinical notes between English, Hindi, and Tamil, generate structured digital prescriptions and downloadable A4 PDFs, and manage EMR records backed by MySQL. Patients have access to a dedicated portal for appointments, consultation history, digital prescriptions, notifications, and profile details.

---

## 1. Project Overview

- **Doctor Workspace**: Live consultation capture, multilingual note translation (English, Hindi, Tamil), AI-assisted digital prescription structuring, A4 PDF export, patient registry & intake, relational EMR records table, and live database transcript audit logs.
- **Patient Portal**: Patient overview dashboard, medical consultation history, issued prescriptions with PDF download, online appointment booking, notifications center, and profile management.
- **Multilingual Support**: Full interface localization in **English**, **Hindi (हिन्दी)**, and **Tamil (தமிழ்)** using locally maintained translation dictionaries (no extra API key required for UI language switching), plus dynamic clinical note translation into Hindi and Tamil.
- **Resilient AI Handling**: The application boots and runs all non-AI clinical and portal features even when `GEMINI_API_KEY` is not configured. When an AI feature is invoked without a key, Clinora AI displays a clear notice without crashing or faking AI responses.

---

## 2. Technologies Used

- **Frontend**: React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide Icons, Motion, jsPDF, html2canvas
- **Backend**: Node.js 20, Express 4, WebSocket (`ws`), JWT (`jsonwebtoken`), bcrypt (`bcryptjs`), dotenv
- **Database**: MySQL 8 (`mysql2/promise`) with automatic schema initialization (`CREATE TABLE IF NOT EXISTS`) and graceful local JSON fallback when no MySQL host is configured
- **AI & Translation**: Server-side `@google/genai` SDK (optional) for live voice transcription and clinical prescription extraction; local i18n dictionaries for English/Hindi/Tamil UI + free MyMemory API for dynamic consultation note translation
- **Deployment & Containerization**: Multi-stage Docker (`Dockerfile`), Docker Compose (`docker-compose.yml`), Render Blueprint (`render.yaml`)

---

## 3. Project Structure

```text
.
├── Dockerfile                   # Multi-stage production container build
├── docker-compose.yml           # App + MySQL 8 services with healthchecks & volume
├── render.yaml                  # Render Web Service deployment blueprint
├── .dockerignore                # Docker build context exclusions
├── .env.example                 # Template of supported environment variables
├── server.ts                    # Express server, API routes, WS proxy, static SPA serving
├── index.html                   # Vite HTML entry point
├── package.json                 # Scripts & dependencies
└── src/
    ├── App.tsx                  # Main application routes & doctor/patient layouts
    ├── LanguageContext.tsx      # English / Hindi / Tamil language context
    ├── translations.ts          # Static localization dictionaries (en, hi, ta)
    ├── services/
    │   ├── authService.ts       # JWT client auth helper
    │   ├── geminiLive.ts        # Live transcription WebSocket client
    │   ├── patientStore.ts      # Patient portal state helper
    │   └── translate.ts         # Dynamic clinical translation (Hindi & Tamil)
    ├── components/              # Shared UI, EMR table, PDF prescription, patient views
    └── backend/
        ├── db/mysql.ts          # MySQL pool, retry logic, non-destructive schema init
        ├── controllers/         # Auth, Patient, Transcript, EMR controllers
        ├── models/              # MySQL + fallback models
        ├── routes/              # Express API routers (/api/*)
        ├── middleware/          # JWT auth middleware
        └── services/            # PrescriptionService (Gemini), jwtService, hashService
```

---

## 4. Local Development Setup

### Prerequisites
- **Node.js** v20+ and **npm**
- *(Optional)* Local **MySQL 8** server (if omitted, the app automatically falls back to local JSON storage for development)

### Steps

1. Install dependencies:
   ```bash
   npm install
   ```

2. *(Optional)* Create a `.env` file from the template:
   ```bash
   cp .env.example .env
   ```
   Fill in your MySQL credentials and/or `GEMINI_API_KEY` if you want to enable live MySQL or AI features locally.

3. Start the development server (Express + Vite middleware on port 3000):
   ```bash
   npm run dev
   ```

4. Open the application in your browser:
   ```text
   http://localhost:3000
   ```

### Production Build & Run Locally

```bash
npm run build
NODE_ENV=production npm start
```

---

## 5. Docker Setup

Clinora AI ships with a multi-stage `Dockerfile` and a `docker-compose.yml` that runs the application alongside **MySQL 8.0** with persistent storage and readiness healthchecks.

### Start with Docker Compose (No `.env` file required)

```bash
docker compose up --build
```

- **App URL**: `http://localhost:3000`
- **Health Check**: `http://localhost:3000/api/health`
- **Database Service**: `mysql` (MySQL 8.0, connected internally over Docker networking with `DB_HOST=mysql`)
- **Persistent Volume**: `mysql_data` mounted to `/var/lib/mysql` so patient records, users, transcripts, and EMR entries survive container restarts.

### Passing an Optional Gemini API Key to Docker Compose

You can pass `GEMINI_API_KEY` via your shell or a local `.env` file without modifying `docker-compose.yml`:

```bash
GEMINI_API_KEY=your_key_here docker compose up --build
```

### Stop Containers

```bash
docker compose down
```

*(To also remove the persistent MySQL volume: `docker compose down -v`)*

---

## 6. Environment Variables

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `PORT` | No | `3000` | HTTP port the Express server listens on (automatically injected by Render). |
| `NODE_ENV` | No | `development` | Set to `production` to serve the compiled Vite frontend from `dist/`. |
| `DB_HOST` | Production / Docker | *(empty)* | MySQL hostname (`mysql` in Docker Compose, external host on Render). |
| `DB_PORT` | No | `3306` | MySQL TCP port. |
| `DB_USER` | Production / Docker | *(empty)* | MySQL username. |
| `DB_PASSWORD` | Production / Docker | *(empty)* | MySQL password. |
| `DB_NAME` | No | `clinora_ai` | MySQL database name. |
| `DB_SSL` | No | `false` | Set to `true` when connecting to managed cloud MySQL providers requiring TLS. |
| `DB_SSL_REJECT_UNAUTHORIZED` | No | `true` | Set to `false` only if your MySQL provider uses a self-signed CA certificate. |
| `DATABASE_URL` | No | *(empty)* | Optional full MySQL connection URI (`mysql://user:pass@host:port/db`); overrides individual `DB_*` fields if set. |
| `DB_CONNECT_RETRIES` | No | `5` | Startup connection retry attempts when waiting for MySQL readiness. |
| `DB_CONNECT_RETRY_DELAY_MS` | No | `2000` | Delay (ms) between MySQL connection retries. |
| `JWT_SECRET` | Recommended in Prod | *(ephemeral random)* | Secret key used to sign JWT access tokens. |
| `JWT_REFRESH_SECRET` | Recommended in Prod | *(ephemeral random)* | Secret key used to sign JWT refresh tokens. |
| `GEMINI_API_KEY` | Optional | *(empty)* | Server-side Google Gemini API key for AI prescription extraction and live voice transcription. |
| `GEMINI_MODEL` | No | `gemini-4-hydrogen` | Gemini model used for structured prescription extraction. |
| `GEMINI_LIVE_MODEL` | No | `gemini-3.8-live` | Gemini Live model used for real-time audio consultation streaming. |
| `APP_URL` | No | `http://localhost:3000` | Public application URL. |
| `VITE_MYMEMORY_EMAIL` | No | *(empty)* | Optional email passed to MyMemory free translation API for higher daily character limits. |

---

## 7. MySQL Database Configuration

Clinora AI preserves all existing MySQL tables using non-destructive `CREATE TABLE IF NOT EXISTS` statements on startup:

- `users`
- `refresh_tokens`
- `patients`
- `consultation_transcripts`
- `electronic_medical_records`
- `appointments`
- `notifications`

### Using Docker MySQL
`docker-compose.yml` provisions `mysql:8.0`, creates the `clinora_ai` database automatically, waits for `mysqladmin ping` healthcheck success, and starts the `app` container connected via `DB_HOST=mysql`.

### Using an External Managed MySQL Service (for Render)
Because Render does not provide a native managed MySQL add-on, connect Clinora AI to an external managed MySQL 8 host such as **Aiven for MySQL**, **Railway MySQL**, **SkySQL**, **TiDB Cloud**, or **DigitalOcean Managed MySQL**:
1. Create a MySQL 8 database named `clinora_ai` (or your preferred database name).
2. Copy the host, port, username, password, and database name into your Render environment variables.
3. Set `DB_SSL=true` if your provider enforces TLS connections.

---

## 8. Render Deployment Guide

Clinora AI is configured to build and serve both the React SPA and Express API from a single Render Node Web Service.

### Option A: Deploy via `render.yaml` Blueprint
1. Push this repository to GitHub.
2. In the Render Dashboard, choose **New + → Blueprint** and connect your repository.
3. Render automatically reads `render.yaml` (`buildCommand: npm install && npm run build`, `startCommand: npm start`, `healthCheckPath: /api/health`).
4. Enter your external MySQL credentials (`DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_PORT`) and optional `GEMINI_API_KEY` when prompted.

### Option B: Manual Render Web Service Configuration
1. **New + → Web Service** → connect your GitHub repository.
2. **Runtime**: `Node`
3. **Build Command**:
   ```bash
   npm install && npm run build
   ```
4. **Start Command**:
   ```bash
   npm start
   ```
5. **Health Check Path**: `/api/health`
6. **Environment Variables**:
   - `NODE_ENV=production`
   - `DB_HOST=<your-managed-mysql-host>`
   - `DB_PORT=<your-managed-mysql-port>` (usually `3306` or provider-specific port)
   - `DB_USER=<your-mysql-user>`
   - `DB_PASSWORD=<your-mysql-password>`
   - `DB_NAME=<your-mysql-database>`
   - `DB_SSL=true`
   - `JWT_SECRET=<long-random-string>`
   - `JWT_REFRESH_SECRET=<different-long-random-string>`
   - `GEMINI_API_KEY=<optional-gemini-api-key>`
7. Render automatically supplies `PORT`, and Clinora AI binds to `0.0.0.0:${PORT}`.

---

## 9. Optional AI API Key Configuration

- `GEMINI_API_KEY` is kept **strictly server-side** (never exposed to browser JavaScript).
- If `GEMINI_API_KEY` is omitted or left as a placeholder:
  - The landing page, login/signup, doctor dashboard, patient registry, EMR records table, audit logs, patient portal, PDF viewer, and English/Hindi/Tamil language switching all work normally.
  - Calling `/api/emr/generate` returns HTTP `503` with a clear message explaining that `GEMINI_API_KEY` must be configured on the server.
  - Starting live voice transcription via `/api/live-proxy` displays a user-friendly configuration notice instead of crashing or simulating fake results.
  - Saving a consultation transcript still persists the raw transcript to the database and records a `Pending AI Review` EMR entry rather than silently failing.

---

## 10. Troubleshooting

- **Docker starts but app logs database connection retries**: Wait 10–20 seconds on the very first run while MySQL 8 initializes its data directory in `mysql_data`. The `app` container automatically waits for `mysql` to pass its healthcheck and retries connections if needed.
- **`AI Configuration Required` notice in UI**: Add a valid `GEMINI_API_KEY` to your environment (`.env`, Docker environment, or Render Environment Variables) and restart the server.
- **External MySQL SSL handshake error on Render**: Verify `DB_SSL=true`. If your managed MySQL provider uses a self-signed certificate chain, set `DB_SSL_REJECT_UNAUTHORIZED=false`.
- **Port 3000 already in use locally**: Start with a different port, e.g. `PORT=3001 npm run dev` or `PORT=3001 docker compose up --build`.
- **Hindi or Tamil fonts appear as boxes on minimal OS images**: Clinora AI loads `Noto Sans Devanagari` and `Noto Sans Tamil` via Google Fonts in `src/index.css`; ensure internet access or local Noto fonts are available in your browser environment.
