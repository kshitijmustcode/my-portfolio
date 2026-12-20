# Kshitij Kumar · Interactive portfolio

React and TypeScript portfolio with a rainy workspace and an interactive circuit-board tour.

## Development

Use Node 22 LTS and npm. Run `npm ci` followed by `npm run dev`. Run `npm test` with Google Chrome installed for type checking, a production build and Playwright smoke tests. Use `npm run preview` to inspect the built site.

## Architecture

- React Router uses hash URLs to preserve direct links on static hosts. The work index lives at `#/work` and the tour starts at `#/explore`.
- Edit case studies in `src/projects.ts`. Keep slugs stable for shared links.
- The lazy-loaded React Three Fiber stage owns the camera and switches between the two Three.js scenes built in `src/world.ts`. The graphics error boundary keeps navigation usable without WebGL.
- Zustand shares the motion preference across the CSS rain, GSAP transitions and render loop. The initial value follows the device’s reduced motion preference.

## Deployment

Vercel builds with Vite and serves `dist`. To check a deployment, run `TEST_URL=https://my-portfolio-inky-rho-24.vercel.app/ node smoke.mjs`.

## Room interactions

Click the keyboard or press the backtick key on the homepage to open the simulated terminal. Type `help` for commands. Tab completes commands, Up and Down recall history, and Escape closes the dialog. Commands only affect the portfolio and never invoke an operating system shell.

The WebGL room uses raycasting against tagged meshes. Cache has a procedural walk, stretch and keyboard interruption cycle. Browsers without WebGL retain the animated desk companion, keyboard shortcut and desk controls. Sound starts only on interaction.
