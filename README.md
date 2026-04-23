# Invoice Management App

A responsive invoice management application built with React, TypeScript, and Vite.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```

## Features

- Create, edit, delete invoices
- Save drafts and mark invoices as paid
- Filter invoices by status
- Light/dark theme toggle
- Responsive layout for mobile, tablet, and desktop
- Persist data using `localStorage`

## Architecture

- `src/App.tsx` — app shell and routes
- `src/context/InvoiceContext.tsx` — app state and persistence
- `src/pages/InvoiceListPage.tsx` — invoice list view
- `src/pages/InvoiceDetailPage.tsx` — invoice detail view
- `src/pages/InvoiceFormPage.tsx` — create/edit invoice form
- `src/components/*` — reusable UI components

## Notes

- The application uses React Router for page navigation.
- Accessibility includes semantic HTML and keyboard-friendly modals.
