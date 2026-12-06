# Frappe Custom Frontend Starter

A starter template for building a custom frontend for a Frappe app with Vite, Vue 3, Tailwind CSS 4 and Frappe UI. It handles the work every Frappe SPA repeats: cookie-based login, route guards, role-based routing, a realtime socket, and an installable PWA.

## What's included

- **Auth** (`src/components/lib/auth.ts`): login and logout through `frappe-js-sdk`, the logged-in user and roles kept in a reactive store, plus password reset and update helpers
- **Route guards** (`src/router.js`): `requiresAuth`, `guest` and role-restricted routes, driven by Frappe's `user_id` cookie
- **Realtime** (`src/components/lib/frappeSocket.js`): a `socket.io` client wired for the Frappe socket server
- **PWA** (`vite.config.js`): `vite-plugin-pwa` with auto-update, and Frappe paths (`/app`, `/api`, `/files`, `/socket.io` …) kept out of the service worker's fallback
- **Dev proxy**: `/api`, `/files` and `/private` proxied to your bench, so session cookies work on `localhost`
- **UI building blocks**: Frappe UI, Reka UI, and small Button, Input and Loader components

## Getting started

Requires Node.js 24 or newer and a running Frappe bench.

```bash
npm install
cp .env.example .env
npm run dev
```

The dev server runs on `http://localhost:8002`.

### Environment

| Variable | Purpose |
|---|---|
| `VITE_BACKEND_URL` | Your bench URL, e.g. `http://localhost:8000`. Target of the dev proxy |
| `VITE_BACKEND_SOCKET_URL` | Your Frappe socket.io URL, used for realtime events |

## Adapting it to your app

Search for `TODO` in `src/components/lib/auth.ts`:

1. **Logged-in user API.** Replace `your_app.api.user.get_logged_in_user` with a whitelisted method that returns `{ message: LoggedInUser }`, with at least `username`, `full_name`, `email`, `user_image` and `roles`. Extend the type in `src/components/lib/types.ts`.
2. **Role-based home page.** Edit `userHomePage()` to send each role to its own landing route.
3. **Password update API.** Replace `your_app.api.user.update_password`.

To restrict a route to certain roles, add `meta: { requiresAuth: true, roles: ['Manager'] }` to it.

## Build

```bash
npm run build
```

The output goes to `dist/`. Serve it from your Frappe app (for example under `www/`), or behind the same domain as your bench so the session cookie is shared.
