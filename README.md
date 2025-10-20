# EV Charger Locator (Kerala)

Frontend-only MVP to locate EV charging stations in Kerala using Open Charge Map API, React, Tailwind, and React-Leaflet.

## Tech Stack
- React + Vite
- Tailwind CSS
- Leaflet + React-Leaflet
- Open Charge Map API

## Setup
1. Install dependencies
2. Create a `.env` file with your OCM API key (optional; public demo key used if omitted)
3. Run the dev server

### Environment
Create `.env` at the project root:

```
VITE_OCM_API_KEY=your-ocm-api-key
```

### Scripts
- Dev: starts Vite
- Build: production build
- Preview: preview the built app

## Notes
- Map click sets your selected location; distances are computed with Haversine.
- Admin panel is local-only demo and non-persistent.