# E-Library — Digital Book Catalog & Favorites App

A responsive **React 18 + TypeScript** digital library application for browsing, searching, filtering, and bookmarking books, backed by **Zustand** state management and persistent `localStorage` favorites.

## Features

- **Real-time search** (`SearchBar`) across the book catalog
- **Category filtering** (`bookFilter`) to browse books by topic
- **Book detail views** (`bookDetails`) displaying description, author, rating, and similar books
- **Persistent favorites** managed via Zustand (`favoriteStore.ts`) and `localStorage`
- **Shareable book links** via client-side routing (`React Router v6`)
- **Responsive layout** built with Tailwind CSS and MUI/React Icons

## Tech Stack

- **Core:** React 18, TypeScript 5
- **Routing:** React Router v6
- **State:** Zustand (`bookStore`, `favoriteStore`)
- **Styling & Icons:** Tailwind CSS 3, MUI Icons, React Icons

## Project Structure

```text
src/
├── components/
│   ├── bookCard.tsx
│   ├── bookFilter.tsx
│   ├── header.tsx
│   └── SearchBar.tsx
├── data/
│   ├── books.tsx
│   └── routes.tsx
├── pages/
│   ├── About.tsx
│   ├── bookDetails.tsx
│   ├── Contact.tsx
│   ├── Favorites.tsx
│   └── home.tsx
└── store/
    ├── bookStore.ts
    └── favoriteStore.ts
```

## Getting Started

```bash
git clone https://github.com/farzinkamrany/e-library.git
cd e-library
npm install
npm start
```

## Scripts

| Command | Description |
| :--- | :--- |
| `npm start` | Start development server |
| `npm run build` | Build production bundle |
| `npm test` | Run test runner |
