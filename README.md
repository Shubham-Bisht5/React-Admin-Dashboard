# Orbit Admin Dashboard

A responsive admin analytics dashboard built with React, JavaScript, CSS and Vite. No UI or chart libraries are used.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Features

- Responsive admin layout with collapsible mobile sidebar
- KPI summary cards
- Revenue line chart rendered with SVG
- Search orders by ID, customer or email
- Filter orders by status
- Recent orders table
- Top products panel
- Section navigation with placeholder pages

## Project structure

```text
admin-dashboard/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── data.js
    ├── styles.css
    └── components/
        ├── Sidebar.jsx
        ├── StatCard.jsx
        ├── RevenueChart.jsx
        ├── OrdersTable.jsx
        └── ProductsPanel.jsx
```

## Note

This is a frontend portfolio project using sample data. It does not connect to a live database, payment gateway or authentication service.
