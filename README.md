# React + Vite

## Learning guide for this project

- `src/main.jsx` starts React and mounts the top-level `App` component into the HTML `#root` element.
- `src/App.jsx` owns the bag count and composes the header, hero, menu, story, visit, and footer sections.
- `src/Header.jsx` displays navigation and receives `bagCount` from `App`.
- `src/Food.jsx` owns the active category state, filters `menu.json`, and creates a `Card` for each matching item.
- `src/card.jsx` displays one menu item and calls `onAdd` when its Add button is clicked.
- `src/Footer.jsx` owns newsletter submission state and calculates the current year.
- `src/data/menu.json` stores menu objects. JSON cannot contain comments, so this README explains its fields:
  - `id`: unique identifier used as a React key.
  - `name`, `category`, `price`, `description`, `notes`: text shown by the card.
  - `badge`: optional label; an empty string hides it.
  - `image`: URL used as the card image source.
  - `imageAlt`: accessible description for the image.
- `src/index.css` contains global styles, component styles, responsive media queries, and three theme override layers.
- `vite.config.js` configures Vite's React plugin and development devtools.
- `package.json` is JSON, so comments are invalid. It defines project metadata, scripts, dependencies, and dev dependencies.
- `index.html` is the browser entry page. It provides `#root`, page metadata, the favicon, and loads `src/main.jsx`.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
