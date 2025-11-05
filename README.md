# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

# Weather Cards (Manual Entry)

This project has been extended with a small app that lets students manually enter weather details and render them as saved cards.

Quick start

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

Features

- Add a card: City (required), Country code, Unit (°C/°F), Temperature, Feels like, Condition, Humidity, Wind.
- Remove a card. Clear all cards with confirmation.
- Local persistence via localStorage (key: `weatherCards:v1`).
- Responsive card grid and polished empty state.

See the `src/App.jsx` and `src/App.css` files for implementation details.
