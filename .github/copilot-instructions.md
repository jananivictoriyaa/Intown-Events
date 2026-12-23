<!-- .github/copilot-instructions.md -->
# Copilot instructions for intown-events

Keep this short, actionable and codebase-specific so an AI coding agent can be productive immediately.

## 1) Big picture
- Frontend: React app bootstrapped with Create React App (root). UI lives in `src/`.
- Backend: Express + Mongoose in `backend/`. MongoDB connection string comes from `process.env.MONGO_URI` (.env not checked in).
- Data flow: frontend calls backend API under `/api/*`. The frontend `package.json` sets a proxy to `http://localhost:5000` so API calls from the React app can use relative paths (e.g. `/api/tickets/user/:userId`).

Why these choices matter for edits:
- The server enforces some invariants (e.g., new tickets are saved with `status: "Upcoming"`). Avoid undoing server-side guarantees in the client.
- The `Ticket` model stores `date` as a string (not a Date). Date parsing and timezone normalization is done in the frontend (see `src/TicketsOverview.jsx`).

## 2) Important developer workflows
- Start frontend (root): `npm start` — runs CRA dev server on port 3000.
- Start backend (backend/): `npm run dev` — uses `nodemon server.js` for hot reload.
- Tests: standard CRA test runner: `npm test` (root). Backend has no tests by default.

If you need to inspect DB state locally, set `MONGO_URI` in `backend/.env` and run the backend in dev mode.

## 3) Project-specific conventions & gotchas
- Ticket status values: use exactly `Upcoming`, `Past`, or `Cancelled`. The backend uses `Cancelled` to free up seats and filters cancelled tickets in seat lookups.
- Booking collection was removed: do NOT re-introduce a separate `Booking` model; tickets now store seat information and status.
- Date storage: `Ticket.date` is a string (often ISO or dd/mm/yyyy). Frontend code contains a robust parser (`parseTicketDate` in `src/TicketsOverview.jsx`) that normalizes parsed dates to midnight for date-only comparisons. Many UI bugs stem from incorrect date/time comparisons — preserve that normalization when editing date logic.
- API endpoints live under `backend/routes/`. Controllers are simple and synchronous-looking; they rely on Mongoose promises.

## 4) Key files to read before changing behavior
- `src/TicketsOverview.jsx` — ticket list UI, date parsing, PDF generation, cancellation UI and classifying upcoming/past tickets.
- `backend/models/Ticket.js` — ticket schema (note: `date` is String, `createdAt` is Date).
- `backend/routes/Ticket.js` — POST /, GET /event/:eventId (returns booked seats excluding cancelled), GET /user/:userId, PATCH /cancel/:ticketId.
- `backend/server.js` — route mounting and env usage.

## 5) API surface (examples)
- Create ticket (server forces status): POST /api/tickets
  - body: { userId, eventId, title, date, time, location, seats: [...], totalPrice, paymentMethod, img? }
- Get booked seats: GET /api/tickets/event/:eventId -> returns array of seat ids (excludes cancelled tickets)
- Get user tickets: GET /api/tickets/user/:userId -> returns ticket objects (status present)
- Cancel ticket: PATCH /api/tickets/cancel/:ticketId -> sets status to `Cancelled`

## 6) Editing guidelines for AI agents
- Preserve server-side invariants: do not change the backend behavior that forces `status: "Upcoming"` on create unless the change is deliberate and coordinated.
- When implementing date logic, always use the project's `parseTicketDate` pattern and normalize to midnight before comparing. Example: when classifying upcoming vs past, compare date-only values (midnight normalized) so events on the current calendar day are treated consistently.
- When altering routes or models, update all callers: frontend code expects `date`, `time`, `title`, `seats` and `status` fields on tickets.
- When touching seat-booking logic, respect that `GET /api/tickets/event/:eventId` intentionally excludes cancelled tickets to make seats available again.

## 7) Quick debugging tips
- If tickets appear in the wrong bucket (Upcoming vs Past) check: 1) the stored `ticket.date` string returned by the backend, 2) `parseTicketDate` normalization in `src/TicketsOverview.jsx`. Timezones and non-ISO formats are common culprits.
- To inspect tickets quickly: run backend in dev, then curl or a browser to `http://localhost:5000/api/tickets/user/<userId>`.
- To check booked seats for an event: `GET /api/tickets/event/:eventId` (returns deduped seats — logic is in `backend/routes/Ticket.js`).

## 8) When adding tests or new behavior
- Add frontend tests with the existing CRA testing setup (root `npm test`). For backend, there are no tests yet — start with small unit tests for routes/models using Jest/Mocha and an in-memory MongoDB (recommended) if you add CI.

---
If anything in this file is unclear or you'd like more examples (curl requests, sample ticket JSON, or a short checklist for PR reviews), tell me which section to expand and I'll iterate.
