# The Wild Oasis

The Wild Oasis is a hotel management dashboard for handling cabin inventory, guest bookings, check-ins, check-outs, and hotel settings. This project was built as part of Jonas Schmedtmann's React course on Udemy.

## Features

- View an overview dashboard with booking and revenue statistics
- Browse, create, edit, and delete cabins
- Review and filter bookings, and inspect individual booking details
- Check guests in and out, including recording payments
- Update hotel settings and user account details
- Sign in and manage users
- Switch between light and dark themes

## Tech stack

- React 18 and Vite
- React Router for navigation
- Supabase for authentication and data storage
- TanStack Query for server state and caching
- React Hook Form for forms
- Styled Components for styling
- Recharts for dashboard charts

## Getting started

### Requirements

- Node.js and npm
- A Supabase project configured with the tables and policies expected by the app

### Install and run

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Supabase configuration

The app connects to Supabase through `src/services/supabase.js`. Add your project URL and anon key using the environment variable names read by that file. Create a `.env` file in the project root; for example:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_KEY=your_supabase_anon_key
```

Keep private service-role keys out of the frontend. The browser app should use only a public anon key with appropriate Supabase row-level security policies enabled. Check `src/services/supabase.js` for the exact variable names expected by this checkout.

## Available scripts

- `npm run dev` — start the local development server
- `npm run build` — create a production build in `dist/`
- `npm run preview` — serve the production build locally
- `npm run lint` — run ESLint

## Project structure

- `src/pages/` — route-level screens
- `src/features/` — booking, cabin, dashboard, settings, and authentication functionality
- `src/services/` — Supabase client and data operations
- `src/context/` and `src/hooks/` — shared React context and hooks
- `src/ui/` — reusable interface components

## Deployment

Build the app with `npm run build` and deploy the generated `dist/` directory to a static hosting provider. Configure the Supabase environment variables in the provider's build settings. Since the app uses client-side routing, configure the host to serve `index.html` for application routes.
