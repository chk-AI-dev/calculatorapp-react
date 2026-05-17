# React Calculator App

A minimal React calculator app built with Vite.

## Features

- Basic calculator buttons and operations
- Dark mode toggle
- Keyboard support
- Minimal component structure

## Files

- `src/App.jsx` - main app wrapper
- `src/components/Calculator.jsx` - calculator logic
- `src/components/ButtonPanel.jsx` - button grid
- `src/components/Display.jsx` - result display
- `src/components/ThemeToggle.jsx` - dark mode toggle
- `src/styles.css` - styling

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the provided local URL in your browser.

## Notes

- After calculating a result, entering a number or `.` replaces the previous result.
- Operators can still be used to continue calculations after a result.
- The display now uses box sizing and overflow handling to stay inside the panel.
