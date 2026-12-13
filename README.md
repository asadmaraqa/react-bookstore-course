# React course exercises

The Bookstore page at the root exercises Firebase Realtime Database through REST. The Material UI Todo and Todo testing exercises are available at `material-todo.html` and `testing-todo.html`.

## Run locally

Use Node.js 24.12 or later. Run `npm ci`, then `npm run dev`. Without Firebase web-app configuration, Bookstore uses the browser's local storage with the supplied sample books. Run `npm test` to verify the Todo rendering and the add-and-clear interaction.

For a Firebase-backed Bookstore, copy `.env.example` to `.env.local` and enter the registered Firebase web app's configuration. Enable Anonymous authentication in the course project, add the supplied `firebase/books.json` data, and apply `firebase/database.rules.json`. The app creates a personal practice copy of the seed data for each signed-in browser.

## Publish the production build

Run `BOOKSTORE_BASE_PATH=/react-bookstore-course/ npm run build` for the course repository. The output is in `dist`. GitHub Pages serves the production files from the root of the `gh-pages` branch.
