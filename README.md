# EventHub - Event Booking Application

MERN stack application for booking event tickets with MongoDB Compass.

## Setup

### Prerequisites
- Node.js
- MongoDB Compass (running on localhost:27017)

### Backend
```bash
cd backend
npm install
node seed.js    # Seeds 12 pre-defined events
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## Features
- User registration & login with JWT authentication
- Browse pre-defined events by category
- Book multiple tickets (1-10 per booking)
- Prices in INR with quantity-based billing
- Payment processing with transaction IDs
- Booking history with total spent tracking
- User preferences for favorite categories

## Pre-defined Events
- Tech Conference 2026 - ₹2,500
- Web Development Bootcamp - ₹1,500
- Arijit Singh Live Concert - ₹3,500
- IPL Fan Experience - ₹2,000
- Startup Networking Meetup - ₹500
- Data Science Workshop - ₹1,800
- Sunburn Music Festival - ₹5,000
- Marathon 2026 - ₹800
- Cloud Computing Summit - ₹3,000
- Photography Masterclass - ₹1,200
- Business Leaders Summit - ₹5,000
- Comedy Night with Zakir Khan - ₹1,500

## API Endpoints

### Auth
- POST /api/auth/register - Register new user
- POST /api/auth/login - Login user
- GET /api/auth/me - Get current user
- PUT /api/auth/preferences - Update preferences

### Events
- GET /api/events - List all events
- GET /api/events/:id - Get single event

### Payments
- POST /api/payments/checkout - Book tickets for event
- GET /api/payments/my-bookings - Get user's booking history
