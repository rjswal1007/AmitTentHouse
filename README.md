# Amit Tent & Light House

Modern React and Node website for Amit Tent & Light House, an event decoration and tent service business.

## Folder structure

- `frontend/` contains the React website.
- `frontend/src/sections/` contains separate files for Home, About, Services, Gallery, Booking, and Contact.
- `backend/` contains the Express API and JSON data storage.

## Run locally

```bash
npm install
npm start
```

This starts both apps and opens the React frontend in your browser.

- Frontend: `http://localhost:5174`
- Backend API: `http://localhost:5001`

## Production build

```bash
npm run build
npm run start:prod
```

The Express server serves the built website and API from `http://localhost:5001`.

## Update business details

Edit `frontend/src/data/siteData.js` to change the phone number, WhatsApp number, address, email, gallery images, and service content.
