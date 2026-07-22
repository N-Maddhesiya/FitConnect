# FitConnect

FitConnect is a lightweight MERN web app for gym trainers and gym owners. Trainers can create professional profiles, upload certificates, and show a verified badge when approved. Gym owners can search trainers by skill, location, and verification status, then send a simple hire/request action.

## Problem Statement

Gym trainers often have no easy, clean place to present their qualifications, certificates, and availability. Gym owners need a quick way to discover verified trainers without building a full marketplace or hiring system.

## Features

- JWT signup and login
- Two roles only: Trainer and Gym Owner
- Trainer profile with:
  - Name
  - Profile photo URL
  - Bio
  - Skills
  - Experience
  - Location
  - Availability
  - Certificate upload
  - Verification badge
- Gym owner can:
  - View trainer profiles
  - Search by skill, location, and verified status
  - Send a simple request/hire action
- Public landing page with featured trainers
- Responsive UI
- Minimal and deployable architecture

## Tech Stack

### Frontend
- React.js
- Vite
- React Router DOM
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT authentication
- bcrypt
- multer

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## Folder Structure

```bash
FitConnect/
  frontend/
    src/
      components/
      context/
      pages/
      routes/
      services/
      assets/
  backend/
    config/
    controllers/
    middleware/
    models/
    routes/
    uploads/
    scripts/
  README.md
```

## Setup Instructions

### 1) Clone and open the project
```bash
git clone <your-github-repo-url>
cd FitConnect
```

### 2) Backend setup
```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_key
CLIENT_URL=http://localhost:5173
```

Start the backend:
```bash
npm run dev
```

### 3) Frontend setup
Open a new terminal:
```bash
cd frontend
npm install
cp .env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm run dev
```

### 4) Seed demo data
From the backend folder:
```bash
npm run seed
```

This creates demo trainer profiles and a gym owner account.

## Demo Login Credentials

After seeding:

### Gym Owner
- Email: `owner@fitconnect.com`
- Password: `password123`

### Trainers
- Email: `alex@fitconnect.com`
- Password: `password123`
- Email: `maria@fitconnect.com`
- Password: `password123`
- Email: `john@fitconnect.com`
- Password: `password123`

## API Endpoints

### Auth
- `POST /api/auth/signup`
- `POST /api/auth/login`

### Trainers
- `GET /api/trainers`
- `GET /api/trainers/search`
- `GET /api/trainers/:id`
- `GET /api/trainers/profile`
- `PUT /api/trainers/profile`
- `POST /api/trainers/upload-certificate`

### Requests
- `POST /api/requests/send`

## Deployment Steps

### MongoDB Atlas
1. Create a cluster
2. Create a database user
3. Allow network access
4. Copy the connection string into `MONGODB_URI`

### Render Backend
1. Create a new Web Service
2. Connect your GitHub repo
3. Set root directory to `backend`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables:
   - `PORT=5000`
   - `MONGODB_URI=...`
   - `JWT_SECRET=...`
   - `CLIENT_URL=https://your-vercel-app.vercel.app`

### Vercel Frontend
1. Create a new project from GitHub
2. Set root directory to `frontend`
3. Add environment variable:
   - `VITE_API_URL=https://your-render-app.onrender.com/api`
4. Deploy

## Future Scope

- Cloud storage for certificates
- Image upload for profile photos
- Request inbox for gym owners
- Messaging
- Better analytics
- Role-based verification workflow

## Resume Project Description

**FitConnect** is a MERN-based trainer discovery platform where gym trainers create verified profiles, upload certificates, and gym owners search and send hiring requests using skill, location, and verification filters.

## Notes

- Certificate storage currently uses local uploads for simplicity.
- Verification is simulated with a profile flag and seed data, keeping the project fast to build and easy to deploy.
