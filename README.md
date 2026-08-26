# BioSTL Explorer

A React + Vite dashboard for exploring quality jobs and employers in the St. Louis bioscience sector.

## Stack

- React 18 + React Router 6
- Vite 6
- Plain CSS (`src/styles/`) with a small in-repo design system (`src/ds/`)

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # serve the production build locally
```

## Structure

```
src/
  App.jsx        routes
  data/          jobs, employers, quality-jobs, site content
  ds/            design-system primitives (Table, Dropdown, Sidebar, ...)
  layout/        AppShell, PageHeader
  pages/         QualityJobs, Employers, JobDetail
  styles/        app.css, cba.css
```

## Deployment

Deployed on Vercel. `vercel.json` rewrites all routes to `index.html` so client-side
routes (e.g. `/jobs/:roleId`) resolve on direct load.
