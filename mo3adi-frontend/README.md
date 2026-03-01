# Mo3adi Frontend (Starter)

This is a ready-to-run React (Vite) frontend starter for your Mo3adi backend.

## 1) Setup
```bash
npm install
cp .env.example .env
npm run dev
```

## 2) Configure API base URL
Edit `.env`:
```
VITE_API_BASE_URL=http://localhost:8000/api
```

## 3) Connect your backend APIs
All endpoints are in:
- `src/api/endpoints.js`

When your DRF routes are ready, just update the paths there.

## Pages
### Public
- `/` Landing
- `/book/:providerSlug` booking flow (services -> date -> slots -> create appointment)
- `/book/:providerSlug/confirm/:uuid` confirm/cancel page

### Provider
- `/auth/login`
- `/auth/register`
- `/dashboard/*` (services, availability, closures, appointments, blocklist, subscription, settings)

## Notes
- Auth is implemented as Bearer token placeholders (localStorage).
- Replace payload/response shapes to match your serializers.
