// StrictMode adds extra development checks for React components.
import { StrictMode } from 'react'
// createRoot connects React to the HTML element with id="root".
import { createRoot } from 'react-dom/client'
// Importing CSS makes Vite include these styles in the page.
import './index.css'
// App is the top-level React component.
import App from './App.jsx'

// createRoot finds the root div and render mounts the React tree into it.
createRoot(document.getElementById('root')).render(
  // StrictMode wraps App during development; App is the page component.
  <StrictMode>
    <App />
  </StrictMode>,
)
