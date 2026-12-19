# CampusBite
**Good Food. Shared Moments. Smarter Budgets.**
A student group-ordering prototype for the Swiggy Food for Thought 2.0 challenge.

> This is a prototype simulation. No real food order or payment has been placed. All restaurants, dishes, prices and ratings are **sample data**. CampusBite is not affiliated with Swiggy and has no real restaurant partnerships, live availability, payments or delivery tracking.

## What works
- 13 pages: Home, Explore, Restaurants, Restaurant details, Menu, Create group, Join group, Group room, Shared cart, Checkout, Order success, How it works, About.
- 153 distinct sample dishes in 6 categories, with search (dish, restaurant, category), category chips, veg / non-veg filter, price slider and sorting.
- Group ordering: create group, invite code + copy code / link, join with code (try demo code `CB-DEMO1`), per-person food, per-person budgets, progress bars, over-budget warnings, group total, shared bill, simulated checkout with demo order ID.
- Demo mode: all state is stored in `localStorage`. The frontend needs no backend.

## Run the frontend
```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into frontend/dist
```

## Run the backend (optional)
```bash
cd backend
python -m venv .venv && source .venv/bin/activate     # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp ../.env.example .env
uvicorn app.main:app --reload                          # http://localhost:8000/docs
```
SQLite is the default. For PostgreSQL later, change only `DATABASE_URL`.
The frontend does not call the backend yet (see Known limitations); `frontend/src/services/api.ts` is the ready client.

## Deploy the frontend to Vercel
1. Push the repo to GitHub.
2. In Vercel choose **Add New Project**, import the repo, set **Root Directory** to `frontend`.
3. Framework: Vite. Build command `npm run build`, output `dist`. `vercel.json` already rewrites all routes to `index.html`.
4. Deploy. It runs fully in demo mode.

## Host the backend separately (optional)
Deploy `backend/` to Render, Railway or Fly.io with start command `uvicorn app.main:app --host 0.0.0.0 --port $PORT`. Set `DATABASE_URL` and `CORS_ORIGINS` (your Vercel URL). Then set `VITE_API_URL` in Vercel.

## Known limitations
- **Food images** are Unsplash URLs grouped by dish type. I could not load them in my build environment, so they are unverified. Dishes of the same type share a small pool of photos, and any broken image shows a warm placeholder tile. Replace URLs in `frontend/src/data/images.ts` or add files to `frontend/public/images`.
- **The frontend and backend are not connected.** Groups made in the browser live only in that browser's localStorage, so a friend on another device cannot join with your code until the API is wired in.
- Invite links open the Join page with the code filled in; they only work within the same browser's demo data for the same reason.
- Not yet tested: visual layout on real devices (I only verified the TypeScript build and the API with automated calls), and no automated UI tests.
