# Help Study Abroad — Frontend Assessment

This repository is a Next.js frontend implementation for the "Help Study Abroad" technical assessment.

Features implemented:
- NextAuth-based authentication (Credentials provider against DummyJSON)
- Zustand stores for auth, users, and products with simple TTL caching
- Users list (search, pagination) and user details
- Products grid (search, category filter, pagination) and product details
- MUI for UI components and responsive layout
- Debounced search, API-side pagination, simple caching strategy

Quick start
1. Install dependencies:
   npm install
2. Copy env example and edit:
   cp .env.local.example .env.local
   set NEXTAUTH_SECRET to a strong random value
3. Run dev server:
   npm run dev

DummyJSON example credentials (for testing):
- username: kminchelle
- password: 0lelplR

Notes / Decisions
- Zustand chosen for small footprint and simple async actions; persisted auth slice in localStorage for page refresh.
- Caching: simple in-memory cache inside stores with a 2-minute TTL to reduce repeated API calls while navigating.

What's pending / improvements
- Add unit tests and more robust error UI
- Replace the simple product images list with a full carousel component
- Add server-side protection (middleware) if required

I am an AI assistant using Copilot CLI runtime in VS Code.
