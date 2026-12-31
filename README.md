# My App

A full-stack learning project built with React, Vite, Tailwind CSS and Express. It combines a product listing and shopping cart with a demo login, searchable cards and a few UI practice pages.

## Features

- **Home:** intro section, three static cards with detail pages, and ten blog cards with search by title
- **Products:** catalogue loaded from [Fake Store API](https://fakestoreapi.com), with "Add to Cart"
- **Cart:** change quantities, remove items and see the total
- **Sign up / Login:** modal with toast messages; the session is kept in `localStorage`
- **About Us:** responsive "customer segmentation" layout with horizontally scrolling image cards
- **Contact Us:** controlled form that logs the name to the browser console
- **Responsive navigation:** desktop menu and mobile menu

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React 19, React Router 7, Tailwind CSS 4, Lucide icons |
| Build and lint | Vite 8, ESLint 10 |
| Backend | Node.js, Express 5, CORS |
| Storage | In-memory arrays (server), `localStorage` (browser) |

## Getting started

**Prerequisites:** Node.js 20.19+ (20.x) or 22.13+, and npm. An internet connection is needed for product data and images.

### 1. Start the backend

```bash
cd backend
npm install
node server.js
```

The API runs at `http://localhost:5000`.

### 2. Start the frontend

In a second terminal, from the project root:

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

### Scripts (frontend)

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Routes

| Path | Page |
| --- | --- |
| `/` | Home, static cards and blogs |
| `/card/:heading` | Card details |
| `/products` | Product listing |
| `/cart` | Shopping cart |
| `/About` | About Us |
| `/Contact` | Contact Us |

## API reference

| Method | Endpoint | Body | Description |
| --- | --- | --- | --- |
| GET | `/` | | Server check |
| GET | `/api/users` | | List users |
| POST | `/api/users` | `name`, `email` | Create a user |
| PUT | `/api/users/:id` | `name`, `email` | Update a user |
| DELETE | `/api/users/:id` | | Delete a user |
| GET | `/api/cart` | | List cart items |
| POST | `/api/cart` | `id`, `title`, `price`, `image` | Add an item, or increase its quantity by 1 |
| PUT | `/api/cart/:id` | `quantity` | Set an item's quantity |
| DELETE | `/api/cart/:id` | | Remove an item |

Sample requests are in `backend/api.http` (usable with the VS Code REST Client extension). Replace the sample user ID with one returned by your server.

## Project structure

```
react-app/
├── backend/
│   ├── server.js              # Main API server
│   ├── Server_exp_api.js      # Users-only practice version
│   └── api.http               # Sample requests
├── public/                    # Favicon and icons
└── src/
    ├── components/
    │   ├── AboutSection/
    │   ├── ContactSection/
    │   ├── HomeSection/
    │   ├── ProductSection/
    │   ├── Headers.jsx        # Navigation, auth state, toasts
    │   └── Signup.jsx         # Sign up / login modal
    ├── App.jsx                # Routes
    └── main.jsx               # Entry point
```

## Limitations

- **Authentication is for demonstration only.** Passwords are stored as plain text in `localStorage`. Do not use real passwords.
- The website's login does not use the `/api/users` endpoints.
- The cart and users are lost when the server restarts.
- There is one cart shared by all visitors.
- The API has no authentication or input validation.
- The backend URL (`http://localhost:5000`) is hard-coded in the frontend.

## Possible improvements

- Move authentication to the backend with hashed passwords
- Add a database for users and carts
- Read the API URL from an environment variable
- Add loading and error states for data fetching