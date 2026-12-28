# Uber Clone

A full-stack ride-hailing web application built with **React + Vite** on the frontend and **Node.js, Express, and MongoDB** on the backend.

## Features

- **User & Captain Auth**: Register, login, profile, and logout flows using JWT + bcrypt with blacklisted token support.
- **Maps Integration**: Address suggestions, geocoding, and distance/time lookup via Google Maps API.
- **Rides & Fare Estimation**: Fare calculation and ride creation endpoints.
- **Responsive UI**: Animated React + Tailwind CSS interface for riders and captains (`GSAP` + `Remix Icon`).

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, React Router, Axios, GSAP
- **Backend**: Node.js, Express 5, MongoDB (Mongoose), JWT, bcrypt, express-validator

## Quick Start

### 1. Backend

```bash
cd Backend
npm install
```

Create `Backend/.env`:

```env
PORT=4000
DB_CONNECT=<your-mongodb-uri>
JWT_SECRET=<your-jwt-secret>
GOOGLE_MAPS_API=<your-google-maps-api-key>
```

Start the server:

```bash
node server.js
```

### 2. Frontend

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_BASE_URL=http://localhost:4000
```

Start the dev server:

```bash
npm run dev
```

## Main API Routes

- **Users**: `/users/register`, `/users/login`, `/users/profile`, `/users/logout`
- **Captains**: `/captains/register`, `/captains/login`, `/captains/profile`, `/captains/logout`
- **Maps**: `/maps/get-coordinates`, `/maps/get-distance-time`, `/maps/get-suggestions`
- **Rides**: `/rides/get-fare`, `/rides/create`
