# Common Cents

A personal finance and envelope-budgeting dashboard built with React and Vite, designed with a retro OS-inspired split-panel interface.

**Live Demo:** [commoncents1.netlify.app](https://commoncents1.netlify.app)

> **Privacy & Demo Data Notice:** The live site runs strictly on **dummy/sample data** stored in React state (`INITIAL_TRANSACTIONS`). No personal financial records, database files, API tokens, or Google credentials are hosted publicly or committed to this repository. Any transactions you add in the live demo update in browser memory only and reset on refresh.

---

## Dashboard Features (Public Demo)

- **12 Category Envelope Gauges:** Tracks spending against category caps using circular arc gauges across the 12 envelopes: `Cleaning`, `Clothes`, `Dorm room`, `Fixed`, `Fun`, `Hair`, `Medical`, `Misc`, `Stationery`, `Tech`, `Toiletries`, and `Travel`.
- **Transaction Ledger:** Scrollable feed displaying formatted income (`+`) and expense (`-`) rows with aligned two-decimal currency values and dynamic styling.
- **Controlled 6-Field Quick Add Form:** Accepts date, description, store, amount, category, and type (expense vs. income), validates input on submit, creates a new transaction object, updates state immutably so the new entry appears at the top of the ledger, and recalculates matching envelope totals immediately.
- **Tactile Retro UI:** Split-panel layout with bottom OS-style taskbar and hover/active button press states.

---

## Public Demo vs. Full Private Setup (`Richie`)

This repository's public deployment intentionally decouples the frontend from my private personal-tracking pipeline:

| Layer | Public Demo (Netlify) | Private Local Version (`Richie`) |
| :--- | :--- | :--- |
| **Input** | Quick Add web form | **Richie** Telegram bot (`python-telegram-bot`) with `spaCy` NLP parsing to log and categorize expenses from mobile |
| **Storage** | In-memory dummy array (`INITIAL_TRANSACTIONS`) | Local persistent **SQLite** database (`finances.db`) |
| **Sync / Backup** | None (resets on refresh) | Instant real-time sync from SQLite to **Google Sheets** via `gspread` |
| **Frontend** | Hosted statically on Netlify | Same React + Vite dashboard connected locally *(planned via FastAPI bridge)* |

### Keeping Private Data Safe
All personal data and secrets stay strictly local and are excluded from version control via `.gitignore`:
- Local SQLite database files (`*.db`, `*.sqlite*`)
- Environment variables (`.env`, `.env.*`)
- Google Sheets service-account credentials and Telegram bot tokens

---

## Tech Stack

- **Frontend (Public Demo):** React, Vite, CSS
- **Hosting:** Netlify (compiled static production build from `frontend/dist`)
- **Private Automation & Backend:** Python, `python-telegram-bot`, `spaCy`, SQLite (`sqlite3`), `gspread` (Google Sheets API)

---

## Running the Demo Locally

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed in the terminal by Vite (typically `http://localhost:5173`).

---

## Planned Next Steps

- **Interactive Category Filtering:** Clicking an envelope card will filter the transaction ledger to that category, and clicking the **12 Envelopes** taskbar button will reset the filter to show all entries.
- **Local SQLite Bridge (`api.py`):** Add a local FastAPI backend that reads and writes directly to `finances.db` using an environment variable (`VITE_API_URL`), allowing the local dashboard and the `Richie` Telegram bot to share one live database while keeping the Netlify deployment isolated in demo mode.
