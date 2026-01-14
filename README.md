# Digital Knowledge Network (DKN)

Coursework monorepo with a Node.js/Express/Prisma backend and a React (Vite) frontend.

## Structure

- `backend/` Express API + Prisma + PostgreSQL
- `frontend/` React app + Axios

## Backend Setup

1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Create env file:
   ```bash
   cp .env.example .env
   ```
   Update `DATABASE_URL` and `JWT_SECRET` in `backend/.env`.
3. Run Prisma migration:
   ```bash
   npx prisma migrate dev --name init
   ```
4. Start the API:
   ```bash
   npm run dev
   ```

The API runs on `http://localhost:5000`.

## Frontend Setup

1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Create env file:
   ```bash
   cp .env.example .env
   ```
3. Start the app:
   ```bash
   npm run dev
   ```

The frontend runs on `http://localhost:5173`.

## Tests

From `backend/`:
```bash
npm test
```

Tests require the database defined in `backend/.env`.

## Useful Endpoints

- `GET /health`
- `POST /api/auth/login`
- `POST /api/assets`
- `GET /api/assets`
- `PUT /api/assets/:id/approve`
- `PUT /api/assets/:id/reject`
- `GET /api/assets/:id/audit`
