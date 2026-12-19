# GAUNTLET: Job Application Tracker

A MERN app for tracking job applications through every round: paste the job link, mark it on campus or off campus, and move it through Applied, OA, TR1, TR2, TR3, HR Round, Offer or Rejected. The company logo appears next to each application so you can see at a glance who you applied to.

## Features

- Register and sign in (JWT). Each user sees only their own applications.
- Add an application with job description link, company, on or off campus, stage, applied date and notes.
- Company logo shows as soon as you paste the link, with a letter avatar fallback.
- Progress rail on every row shows how far each application has gone. Change the stage from a dropdown on the row.
- Stage counts at the top double as filters. Also filter by campus type and search by company.
- Edit and delete (with a confirm dialog), with pagination.
- Read-only pipeline summary (totals, in progress, offers, rejected, per-stage bars) built from the stats endpoint.
- Responsive: sidebars on desktop, stage tab strip, filter sheet and bottom nav on mobile.

## Tech stack

| Layer | Technology |
|---|---|
| Database | MongoDB (Atlas) with Mongoose |
| Backend | Node.js, Express 4 |
| Frontend | React 18, Vite, Tailwind CSS 3 (GAUNTLET futuristic-punk theme), Phosphor icons |
| Auth | JWT (HS256), bcryptjs |
| Security | helmet, express-rate-limit, input validation |
| Tests | Jest, Supertest, mongodb-memory-server |
| Hosting | Vercel (frontend and API), MongoDB Atlas |

## Design system

The UI follows the GAUNTLET design system in `docs/design-reference/gauntlet_design_system.md` (dark only, zero radius, acid green `#AAFF00`, hot magenta `#FF2D78`, cold cyan `#00E5FF`). Tokens live in `client/tailwind.config.js`. Fonts (Bebas Neue, Space Grotesk, IBM Plex Mono, Inter) are bundled with `@fontsource` and icons with `@phosphor-icons/react`, so the strict Content Security Policy in `vercel.json` needs no CDN exceptions. The raw Stitch HTML mock-ups are kept in `docs/design-reference/` for reference only and are not part of the build.

## How the logo works

The server never fetches the pasted link. Fetching user-supplied URLs lets an attacker make your server call internal addresses (SSRF). Instead:

1. The server parses the link as text and stores only the hostname (`companyDomain`).
2. The browser builds the logo address from that hostname and loads the image itself.
3. If the image fails, a coloured initial is shown.

Links from job boards (LinkedIn, Naukri, Greenhouse and similar) would show the board's logo, not the employer's. For those, the form asks you to add the company website. The logo provider is one function, `logoUrl` in `client/src/utils/domain.js`.

## Architecture

```
job-application-tracker/
├── api/index.js              Vercel serverless entry (connects DB, hands off to Express)
├── server/
│   ├── src/
│   │   ├── app.js            Builds the Express app (no listen, no DB connect)
│   │   ├── server.js         Local entry: validates env, connects, listens
│   │   ├── config/           env access, cached MongoDB connection
│   │   ├── models/           User, Application
│   │   ├── controllers/      auth, applications
│   │   ├── routes/           route definitions only
│   │   ├── middleware/       auth, rate limit, error handler
│   │   └── utils/            validators, domain helpers, small helpers
│   └── tests/
├── client/
│   └── src/
│       ├── components/       top bar, filters, summary, rows, stage rail, form, drawer, dialogs
│       ├── pages/            AuthPage, TrackerPage
│       ├── hooks/            useAuth, useApplications, useDebounce
│       ├── services/         API client
│       └── utils/            domain and link helpers
├── docs/design-reference/    Stitch design export and GAUNTLET design system
├── vercel.json               Rewrites, build settings, security headers
└── .env.example
```

## API

| Method | Route | Auth | Purpose |
|---|---|---|---|
| GET | `/api/health` | No | Health check |
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Sign in |
| GET | `/api/applications?stage=&mode=&q=&page=&limit=` | JWT | List own applications |
| GET | `/api/applications/stats` | JWT | Count per stage |
| POST | `/api/applications` | JWT | Create |
| GET | `/api/applications/:id` | JWT | Read one |
| PATCH | `/api/applications/:id` | JWT | Update any field, including stage |
| DELETE | `/api/applications/:id` | JWT | Delete |

## Security decisions

| Risk | What the code does |
|---|---|
| Reading another user's data (IDOR) | Every query filters on `{ _id, user: req.user.id }`. Other users' records return 404. |
| Setting someone else as owner | The owner comes from the verified token. Request fields are allow-listed. |
| NoSQL injection | Inputs must be strings and enums are checked, so `{"$ne": null}` is rejected. |
| Regex abuse in search | Search text is escaped and capped at 100 characters. |
| SSRF | The server never requests the pasted link. |
| `javascript:` links and XSS | Only `http` and `https` links are accepted, and all user text is rendered as text by React. |
| Token forgery | JWT algorithm is pinned to HS256 and tokens expire. |
| Account probing | Wrong email and wrong password return the same message. |
| Password storage | bcrypt hashes, 72 character maximum, hash never selected by default. |
| Brute force | Rate limit on auth routes. |
| Info leaks | Central error handler hides internals. Body size is capped at 10 KB. |
| Browser hardening | helmet on the API and a Content Security Policy on the site (`vercel.json`). |

## Run locally

Requirements: Node.js 20, a MongoDB Atlas cluster (or local MongoDB).

```bash
npm install
cp .env.example .env     # then fill in MONGODB_URI and JWT_SECRET
npm run dev
```

The API runs on http://localhost:5000 and the app on http://localhost:5173. Vite proxies `/api`, so the browser uses a single origin and no CORS setup is needed.

Generate a secret:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

## Tests

```bash
npm test
```

The first run downloads a MongoDB binary for mongodb-memory-server, so it needs internet access. Test files:

| File | Needs database | Covers |
|---|---|---|
| `domain.test.js` | No | Link parsing, domain cleanup, job board detection |
| `validators.test.js` | No | Allow-listing, types, enums, partial updates |
| `app.test.js` | No | Health, 404, bad JSON, body limit, token attacks, injection payloads |
| `auth.test.js` | Yes | Register, duplicate email, hashing, login errors |
| `applications.test.js` | Yes | CRUD, ownership, mass assignment, filters, search escaping, stats |

## Deploy

### 1. MongoDB Atlas

1. Create a free M0 cluster.
2. Database Access: add a user with the built-in `readWrite` role limited to the `jobtracker` database. Use a long password.
3. Network Access: add `0.0.0.0/0`. Vercel's free plan has changing outbound IPs, so Atlas cannot be limited to one address. This is a known tradeoff. A strong password and a least-privilege user are what protect the database.
4. Connect, then Drivers: copy the connection string. Replace `<password>` and add the database name before the `?`, for example `.../jobtracker?retryWrites=true&w=majority`.

Never paste the connection string into the repo, chat or screenshots.

### 2. Vercel

1. Push this repo to GitHub.
2. In Vercel choose Add New, Project, and import the repo.
3. Framework Preset: **Other**. Root Directory: `./`. Leave build and output settings alone, they come from `vercel.json`.
4. Environment variables (Production and Preview):
   - `MONGODB_URI`
   - `JWT_SECRET` (at least 32 random characters)
   - `TRUST_PROXY` = `1`
5. Deploy, then open `https://<your-app>.vercel.app/api/health`. You should see `{"status":"ok"}`.
6. Open the site, create an account and add an application.

### Troubleshooting

| Symptom | Likely cause |
|---|---|
| `/api/health` returns 503 | `MONGODB_URI` or `JWT_SECRET` missing or wrong, or Atlas Network Access blocks Vercel |
| `/api/...` returns 404 | `vercel.json` missing or Framework Preset is not Other |
| Blank page | Build failed. Check the Vercel build log |
| Rate limit error immediately | `TRUST_PROXY` not set to `1` |
| Logos missing | Blocked by an ad blocker, or the site has no favicon (a letter avatar shows) |

## Known limitations

- Rate limiting is in memory and per serverless instance, so limits are approximate. A shared store such as Redis would fix this.
- The token is kept in browser storage, which is exposed if an XSS bug exists. HttpOnly cookies would be safer.
- No email verification or password reset.
- No stage history. Only the current stage is stored.
- Logos come from a third-party favicon service, which sees the domains you look up. Favicons are small and unknown sites show a generic icon or an initial.
- The job board list is a short hand-written list and will not cover every site.
- Registration is open to anyone. Each account only sees its own data.
