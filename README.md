# Resume

Personal resume site — React 19, TypeScript, Vite. English and Russian, light and dark theme, print-ready (Save as PDF).

Live: https://sleepypancake.github.io/resume/ · Russian: `?lang=ru`

## Scripts

| Command             | What it does                                   |
| ------------------- | ---------------------------------------------- |
| `npm run dev`       | Dev server                                     |
| `npm run build`     | Type-check and build into `build/`             |
| `npm run preview`   | Serve the production build locally             |
| `npm run typecheck` | TypeScript only                                |
| `npm run lint`      | ESLint                                         |
| `npm run deploy`    | Build and publish `build/` to GitHub Pages     |

## Where things live

- `src/i18n/en.ts`, `src/i18n/ru.ts` — all page text. Both must match `Content` in `src/i18n/types.ts`, so a missing translation fails the build.
- `src/components/` — one component per section, each with its own CSS module.
- `src/styles/global.css` — design tokens (colours, fonts), dark theme and print styles.
- Contact details come from `.env.production` (not committed): `REACT_APP_CONTACT_NAME`, `REACT_APP_CONTACT_NAME_RU`, `REACT_APP_CONTACT_EMAIL`, `REACT_APP_CONTACT_LINKEDIN_URL`, `REACT_APP_CONTACT_LINKEDIN_LABEL`, `REACT_APP_CONTACT_PHONE`, `REACT_APP_CONTACT_PHONE_HREF`, `REACT_APP_CONTACT_TELEGRAM`, `REACT_APP_CONTACT_TELEGRAM_URL`. Empty ones are hidden. `npm run dev` doesn't read this file — use `build` + `preview` to see contacts.
