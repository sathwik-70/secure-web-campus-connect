# Campus Connect — Final Integrated Version

Full-stack Campus Connect application combining the fixed Day 10 Express/MongoDB backend (`backend/`) and the React/Vite frontend (`frontend/`).

## Prerequisites
- Node.js (v18+ recommended)
- MongoDB running locally on `mongodb://localhost:27017` (database: `ASSD`)

## Running the Project

### 1. Start the Backend (`http://localhost:5007`)
```bash
cd backend
npm install   # only needed on first run on a new machine
npm run dev
```
Environment variables are configured in `backend/.env`:
- `MONGOURL=mongodb://localhost:27017/ASSD`
- `JWTSECRET` (pre-configured in `backend/.env`)
- `PORT=5007`
- `FRONTENDURL=http://localhost:5173`

### 2. Start the Frontend (`http://localhost:5173`)
In a separate terminal:
```bash
cd frontend
npm install   # only needed on first run on a new machine
npm run dev
```

## Available Features
- **Auth (`/register`, `/login`):** Password hashing (`bcrypt`), 15-minute JWT tokens, automatic logout on expired token.
- **Posts Feed (`/dashboard`):** Create posts with optional image upload (<= 2 MB stored in MongoDB), view feed, like posts, comment on posts, and delete own/admin posts.
- **Campus Events (`/events`):** View, create, and delete scheduled campus events.
- **Admin User Management (`/admin/users`):** Role-protected (`admin` only) user table supporting role switching, name editing, and user deletion.
