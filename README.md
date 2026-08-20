# TourWeave

**Escape the city, find your peace.** TourWeave is a travel-planning platform for exploring India — plan multi-state itineraries on an interactive map, get AI-personalized destination recommendations, journal your trips, track expenses, and chat with a copilot along the way.

![India map](public/images/India.webp)

## Features

- 🗺️ **Interactive state maps** — Goa, Kerala, Jammu & Kashmir, and Madhya Pradesh rendered with Leaflet + GeoJSON, each with its own trip planner
- 🧭 **Trip planning & itineraries** — build, view, and manage itineraries per trip (`Itinerary`, `ItineraryView`, `StatePlanner`)
- 🧬 **Travel DNA recommendations** — an AI-driven engine profiles your travel style and recommends destinations
- 📓 **Travel journal & pattern dashboard** — log trips and surface patterns in how you travel
- 💬 **Chat copilot** — an in-app assistant for planning help
- 💸 **Expense tracking** — keep trip budgets in check
- 🧾 **Receipt OCR** — scan and parse receipts via Tesseract.js
- 🔐 **Auth & trip sharing** — Supabase-backed accounts, protected routes, and invite links for shared trips
- 🌐 **Realtime sync** — live updates powered by Supabase Realtime

## Tech Stack

- **Frontend:** React 19, React Router, Vite
- **Maps:** Leaflet, React-Leaflet, GeoJSON
- **Backend:** Supabase (Auth, Database, Realtime, Migrations)
- **OCR:** Tesseract.js
- **Other:** react-datepicker, EmailJS, UUID

## How It Works

**Recommendation engine** — matches a user's travel profile against destinations:

![Recommendation flow](diagrams/recommendation_flow.png)

**Travel DNA** — builds a travel personality profile from trip history to drive personalized suggestions:

![Travel DNA flow](diagrams/travel_dna_flow.png)

**Auth & security** — protected routes and session handling via Supabase:

![Auth security flow](diagrams/auth_security_flow_official.png)

## Getting Started

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project (for auth, database, and realtime)

### Setup

```bash
git clone <repo-url>
cd tourweave
npm install
```

Create a `.env` file with your Supabase credentials (see `src/services` for the expected variables), then apply the database schema from `supabase/migrations`.

### Run

```bash
npm run dev       # start the dev server
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # lint the codebase
```

## Project Structure

```
src/
├── components/    # pages & UI (LandingPage, TripsDashboard, ItineraryView, ...)
├── config/        # app configuration
├── context/       # React context providers
├── data/          # GeoJSON for supported states
├── hooks/         # custom React hooks
├── services/      # ai, auth, user, realtime integrations
└── utils/         # helpers
supabase/
└── migrations/    # database schema
diagrams/          # architecture & flow diagrams
```

## Supported Regions

Goa · Kerala · Jammu & Kashmir · Madhya Pradesh — with more planned.
