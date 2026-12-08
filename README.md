# ZeeCare Medical Institute - Patient Website

The public, patient-facing website of the ZeeCare Hospital Management System
(HMS). Patients can learn about the hospital, browse its departments, send a
message to the staff, create an account, log in and book appointments with a
doctor.

**Live site:** https://hospital-management-system-cwv.netlify.app/

> This source tree was rebuilt from the production build after the original
> source was lost. Markup, class names, text and API calls follow the deployed
> bundle; the styles in `src/App.css` are the de-minified production CSS.

## Features

- **Home** - hero banner, "Who We Are" biography, a responsive department
  carousel (23 departments) and a "Send Us A Message" contact form.
- **Appointment** - appointment form with department and doctor selection
  (doctors are loaded from the backend and filtered by department). Booking
  requires a logged-in patient account.
- **About Us** - hospital overview and biography.
- **Register / Login** - patient sign-up and sign-in. Sessions use an httpOnly
  cookie set by the backend; logged-in users visiting `/login` or `/register`
  are redirected home.
- **Navbar / Footer** - responsive navigation with a hamburger menu on smaller
  screens, opening hours and contact details.
- Toast notifications for every action (react-toastify).

## Tech stack

- [React 18](https://react.dev/) + [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) (v6)
- [Axios](https://axios-http.com/) (`withCredentials` for cookie auth)
- [react-toastify](https://fkhadra.github.io/react-toastify/),
  [react-icons](https://react-icons.github.io/react-icons/),
  [react-multi-carousel](https://www.npmjs.com/package/react-multi-carousel)
- ESLint (flat config)

## Backend API

The site talks to the HMS backend (Express + MongoDB). Default base URL:
`https://hms-backend-deployment-xv3e.onrender.com/api/v1`

| Method | Endpoint                  | Used by           |
| ------ | ------------------------- | ----------------- |
| POST   | `/message/send`           | Message form      |
| GET    | `/user/doctors`           | Appointment form  |
| POST   | `/appointment/post`       | Appointment form  |
| POST   | `/user/patient/register`  | Register          |
| POST   | `/user/login`             | Login             |
| GET    | `/user/patient/me`        | Session restore   |
| GET    | `/user/patient/logout`    | Navbar logout     |

The base URL is configured in `src/api.js` and can be overridden with the
`VITE_API_URL` environment variable.

## Getting started

Requirements: Node.js 20.19+ (or 22.12+).

```bash
npm install
cp .env.example .env   # optional: point VITE_API_URL at your backend
npm run dev            # http://localhost:5173
```

The deployed backend only allows the Netlify origin via CORS, so API calls made
from `localhost` are blocked by the browser. For local development run the
backend locally (or add your dev origin to its allowed origins) and set
`VITE_API_URL` accordingly; the backend must allow the front-end origin (e.g.
`http://localhost:5173`) with credentials.

### Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the Vite dev server         |
| `npm run build`   | Production build into `dist/`     |
| `npm run preview` | Serve the production build        |
| `npm run lint`    | Run ESLint                        |

## Project structure

```
public/              static assets (logo, hero images, departments/*, _redirects)
src/
  main.jsx           React root + auth context provider
  context.js         auth context (isAuthenticated, user)
  api.js             axios instance and API base URL
  App.jsx            router, navbar, footer, toasts, session restore
  App.css            site styles
  components/        Navbar, Hero, Biography, Departments, MessageForm,
                     AppointmentForm, Footer
  Pages/             Home, Appointment, AboutUs, Login, Register
```

## Deployment (Netlify)

- Build command: `npm run build`
- Publish directory: `dist`
- Environment variable (optional): `VITE_API_URL`

`public/_redirects` rewrites all paths to `index.html` so client-side routes
such as `/appointment` work on refresh.

## License

[MIT](LICENSE.md)
