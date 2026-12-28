# Uber Clone

A full-stack ride-hailing web application built for riders and captains with authentication, maps integration, fare estimation, and ride booking.

## Screenshots

| User Home | Captain Home |
| --- | --- |
| <img src="screenshots/user-home.png" alt="Uber Clone User Home" width="260" /> | <img src="screenshots/captain-home.png" alt="Uber Clone Captain Home" width="260" /> |

## Features

- **User & Captain Auth**: Register, login, profile, and logout flows using JWT + bcrypt with blacklisted token support.
- **Maps Integration**: Address suggestions, geocoding, and distance/time lookup via Google Maps API.
- **Rides & Fare Estimation**: Fare calculation and ride creation endpoints.
- **Responsive UI**: Animated mobile-first interface for riders and captains.

## Languages Used

- JavaScript
- HTML
- CSS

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

```bash
npm run dev
```

## Main API Routes

- **Users**: `/users/register`, `/users/login`, `/users/profile`, `/users/logout`
- **Captains**: `/captains/register`, `/captains/login`, `/captains/profile`, `/captains/logout`
- **Maps**: `/maps/get-coordinates`, `/maps/get-distance-time`, `/maps/get-suggestions`
- **Rides**: `/rides/get-fare`, `/rides/create`
