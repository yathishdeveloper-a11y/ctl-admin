# My Dashboard App

A small React starter app with a Dashboard page, clean structure, reusable components,
and basic lint/format configuration.

## Quick start

1. Install dependencies
   ```bash
   npm install
   ```
2. Run in development
   ```bash
   npm start
   ```

## Project structure
```
my-dashboard-app/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Card.js
│   │   ├── Navbar.js
│   │   └── Sidebar.js
│   ├── pages/
│   │   └── Dashboard.js
│   ├── styles/
│   │   └── globals.css
│   ├── App.js
│   ├── index.js
│   └── utils/
│       └── api.js
└── package.json
```

## Notes
- This starter uses plain CSS for simplicity (no Tailwind build step).
- ESLint and Prettier configs are included for coding standards.
