# Ice Factory Management System

The Next.js App Router application is in `frontend/next`. Backend dependencies
are isolated in `backend/package.json`. No standalone React/Vite application
or backend implementation source was present, so neither has been fabricated.

## Run the frontend

```powershell
cd frontend/next
npm install
npm run dev
```

The development server is available at `http://localhost:3000`. To create and
run a production build, use `npm run build` and `npm start` from
`frontend/next`.

## Backend status

The backend directory currently contains empty structure folders plus its
dependency manifest and lockfile. There is no Express server,
route/controller/model source, or MongoDB connection configuration to run or
validate. Install backend dependencies with `cd backend; npm install` when
backend implementation is added.

The current UI uses in-memory demo data; it is not connected to a backend API.
There is no standalone React/Vite application.
