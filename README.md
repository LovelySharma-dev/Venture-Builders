# Help Study Abroad - Frontend Technical Assessment

## Overview

This project is a frontend technical assessment built using **Next.js**, **TypeScript**, **Material UI (MUI)**, **NextAuth**, and **Zustand**. It integrates with the public **DummyJSON API** to provide authentication, user management, and product management.

---

## Tech Stack

* Next.js
* TypeScript
* Material UI (MUI)
* NextAuth
* Zustand
* Axios

---

## Features

### Authentication

* Admin login using DummyJSON Authentication API
* Protected dashboard and application routes
* JWT-based authentication with NextAuth
* Authentication state stored in Zustand

### Users

* View users list
* Search users
* Server-side pagination
* User detail page
* Responsive MUI table layout

### Products

* View products list
* Search products
* Category filtering
* Server-side pagination
* Product detail page
* Responsive card layout

### State Management

Zustand is used for:

* Authentication state
* Users state
* Products state
* Client-side caching
* Async API actions

### Performance Optimizations

* API-side pagination
* Client-side caching using Zustand
* `useCallback` for memoized handlers
* Debounced search requests
* Responsive Material UI components

---

## Project Structure

```text
pages/
 ├── api/
 │    └── auth/
 ├── dashboard.tsx
 ├── login.tsx
 ├── users/
 └── products/

src/
 ├── components/
 ├── stores/
 └── types/
```

---

## Installation

```bash
git clone <repository-url>

cd help-study-abroad

npm install
```

---

## Run Development Server

```bash
npm run dev
```

Application runs at:

```
http://localhost:3000
```

---

## Environment Variables

Create a `.env.local` file.

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret_key
```

---

## Demo Login

```text
Username: emilys
Password: emilyspass
```

---

## API Endpoints Used

### Authentication

```
POST /auth/login
```

### Users

```
GET /users
GET /users/search
GET /users/{id}
```

### Products

```
GET /products
GET /products/search
GET /products/categories
GET /products/category/{category}
GET /products/{id}
```

---

## Why Zustand?

Zustand was chosen because it is lightweight, simple to use, and requires minimal boilerplate. It supports asynchronous actions directly inside the store, making API calls easier to manage compared to Redux for small to medium-sized applications.

---

## Caching Strategy

Users and product list responses are cached inside the Zustand store with a time-based expiration. Cached data is reused when available, reducing unnecessary API requests and improving application responsiveness.

---

## Future Improvements

* Better error handling
* Skeleton loading components
* Improved TypeScript models
* Unit testing
* Dark mode support

---

## Author

Frontend Technical Assessment Submission
