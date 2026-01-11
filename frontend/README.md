# Frontend - React Application

React alapú frontend a jegyrendszerhez.

## Struktúra

- `src/pages/` - Oldalak (TicketForm, ClerkSelect, ClerkPanel, Display)
- `src/api.js` - API kommunikáció (axios)
- `src/App.jsx` - Fő alkalmazás komponens
- `src/login.jsx` - Bejelentkezés oldal
- `src/main.jsx` - Alkalmazás belépési pont

## Telepítés

```bash
npm install
```

## Futtatás

Fejlesztői szerver:
```bash
npm run dev
```

Alkalmazás elérhető: `http://localhost:5173/`

## Build

Production build:
```bash
npm run build
```

## Technológiák

- React
- React Router
- Axios (API kommunikáció)
- Vite (build tool)

## Oldalak

1. **Ticket Form** (`/`) - Jegy kérés (Posta/Okmányiroda)
2. **Clerk Select** (`/clerk`) - Ügyintéző kiválasztás
3. **Clerk Panel** (`/panel/:clerkId`) - Ügyintéző panel (hívás, státusz kezelés)
4. **Display** (`/display`) - Kijelző (aktuális jegyek megjelenítése)

## API konfiguráció

Backend API: `http://127.0.0.1:8000/api/`

Módosítás: [src/api.js](src/api.js#L4)
