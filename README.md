# Smart Notes App

Smart Notes App is a React + Vite note-taking application with local authentication, note management, profile editing, and light/dark theme support. It is designed as a frontend-only project and stores data in the browser using `localStorage`.

## Features

- Sign up, sign in, log out, and reset password with a temporary password flow
- Demo account for quick access
- Dashboard with note statistics and recent note activity
- Create, edit, delete, pin, and favorite notes
- Search, sort, and filter notes by status and tag
- Grid and list note views
- Editable user profile with avatar upload and password change
- Toast notifications and responsive layout
- Light and dark theme toggle

## Tech Stack

- React 19
- Vite 8
- JavaScript (JSX)
- Context API + `useReducer` for state management
- Browser `localStorage` for persistence

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open the local URL shown by Vite in your browser.

### Build for Production

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

### Lint the Project

```bash
npm run lint
```

## Demo Login

Use the built-in demo account from the login page or sign in with:

- Email: `alex@example.com`
- Password: `demo1234`

## How Data Is Stored

This project does not use a backend. App data is saved in the browser through `localStorage`, including:

- authenticated user session
- created notes
- registered users
- demo user updates
- theme preference

Clearing browser storage will reset saved app data.

## Project Structure

```text
src/
  components/
    common/      # reusable UI pieces
    layout/      # navbar and sidebar
    notes/       # note cards and modal
  context/       # global app state and actions
  hooks/         # custom hooks like theme handling
  pages/         # login, signup, dashboard, notes, profile
  utils/         # constants and helper functions
  App.jsx        # top-level app router/layout
  main.jsx       # app entry point
  styles.css     # global styles
```

## Main Screens

- `LoginPage`: user sign-in and demo credential autofill
- `SignupPage`: account creation
- `ForgotPasswordPage`: temporary password generation
- `DashboardPage`: overview cards and recent notes
- `NotesPage`: full note management experience
- `ProfilePage`: account details, avatar, and password updates

## Notes

- Routing is handled with app state instead of `react-router`.
- Authentication and note operations are simulated on the client side.
- Password reset displays the generated temporary password in the UI because no email service is connected.

## Scripts

- `npm run dev` - start development server
- `npm run build` - create production build
- `npm run preview` - preview production build
- `npm run lint` - run ESLint
