# 10turtle Frontend

Frontend codebase for the 10turtle marketing website, service pages, blog, work portfolio, chatbot entry points, and customer-facing conversion flows.

This project uses Remix with Vite and renders on the server. Most page content is assembled from API responses and static JSON mappings, while media assets are served from a CDN.

## What This Project Does

- Serves the main 10turtle website
- Renders SEO-focused landing pages for services, portfolio, blog, and company pages
- Integrates guest auth, Google OAuth, cookie consent, and socket-based chat notifications
- Handles legacy URL redirects for old service, work, and article links
- Loads dynamic content from backend APIs while keeping SSR-compatible routing

## Stack

- Remix 2.17
- Vite 6
- React 18
- TypeScript
- Axios for API calls
- Socket.IO client for chat and notifications
- Formik and Yup for forms
- Three.js / React Three Fiber / GSAP for animated and 3D sections
- Sass and global CSS

## Requirements

- Node.js 20+
- npm

## Scripts

```bash
npm install
npm run dev
npm run build
npm run start
npm run typecheck
npm run lint
```

Notes:

- `npm run dev` uses `remix vite:dev --host 172.168.16.50`
- `npm run start` serves the production build on port `3151`
- There is no test script in `package.json` at the time of writing

## Environment Variables

Create a local `.env` based on `.env.example`.

Main variables used by the app:

- `VITE_BASE_URL`: primary backend API base URL
- `BASE_URL_BLOG`: blog/backend base URL used by blog-related routes
- `PUBLIC_IMAGE_URL`: CDN base URL for images and media
- `VITE_CHATBOT_API`: chatbot-specific API base URL
- `VITE_LINKPREVIEW_API`: link preview service
- `VITE_NODE_ENV`: app environment flag used in client/runtime logic
- `MAINTENANCE_MODE`: forces maintenance mode when set to `true`
- `MAINTENANCE_UNTIL`: optional timestamp/value used by maintenance logic
- `PUBLIC_REACT_APP_IMAGE_URL`: legacy image variable still referenced in a few places

Important:

- This repo does not currently include a committed `.env` or `.env.example` from before; one has been added now for handover
- Some older components still reference `NEXT_PUBLIC_REACT_APP_BASE_URL`. Those are legacy references and should be normalized if those components are reactivated

## Project Structure

```text
app/
	entry.client.tsx        Client hydration entry
	entry.server.tsx        SSR entry, redirects, security headers
	root.tsx                Global document, providers, scripts, layout shell
	routes/                 Remix routes

components/               Feature and page components
context/                  React context for app-wide UI/session state
hooks/                    Shared hooks and Socket provider
data/                     Static JSON used for redirects and page support data
public/                   Static assets, sitemap files, images, fonts, generated files
utils/                    Helper utilities for auth, redirects, slugs, FAQ extraction
build/                    Production build output
```

## Routing Overview

Main route groups:

- `/`: homepage
- `/about`, `/contact`, `/pricing`, `/schedulecall`, `/privacy-policy`, `/terms-and-conditions`
- `/blog`: blog listing
- `/blog/:slug`: blog detail page
- `/work`: case study listing
- `/work/:slug`: case study detail page
- `/work/page/:pageNumber`: paginated case study listing
- `/work/category/:slug`: case studies filtered by category
- `/service`: all services page
- `/service/:mainserviceId`: main service page
- `/service/:mainserviceId/:subserviceId`: sub-service page
- `/service/:mainserviceId/:subserviceId/:detailId`: service detail page
- `/article/:category` and `/article/:category/:subcategory`: article/category routes
- `/pdfview/:slug`: PDF detail page
- `/$`: catch-all route for redirects and 404 handling

Route registration is partly conventional and partly explicit in `vite.config.ts`, especially for blog, work, pdf, and service routes.

## Runtime Architecture

### Root shell

`app/root.tsx` is the main application shell and includes:

- global metadata and JSON-LD schema
- `PromptProvider` for shared UI and session state
- `SocketProvider` for websocket connection and notification handling
- `GoogleOAuthProvider`
- cookie consent banner
- header, chatbot, loading screen, and curved scroll wrapper

### Server entry

`app/entry.server.tsx`:

- adds security headers
- redirects `www.10turtle.com` to `10turtle.com`
- uses bot-aware streaming SSR with `isbot`

### Client entry

`app/entry.client.tsx` hydrates the Remix app using `hydrateRoot`

## Shared State And Session Flow

### Prompt context

`context/Context.tsx` stores:

- login modal visibility
- current user data
- checkout data
- category menu state
- unread message count

### Guest auth

`utils/authUtils.js` supports guest login and token bootstrap using a generated UUID and the backend endpoint:

- `POST /auth/guestForWeb`

Auth tokens are stored in cookies/local storage depending on the flow being used.

### Socket flow

`hooks/SocketProvider.tsx`:

- opens a Socket.IO connection to `VITE_BASE_URL`
- authenticates with the stored token
- emits `auth` with the logged-in user id
- listens for `new_message`
- triggers browser notifications when permission is granted

## Content And Data Sources

### API-driven content

Many route loaders call the backend directly with Axios. Common examples include:

- service categories and service detail pages
- blog detail content
- work/case study detail pages
- header user state and unread message counts
- chatbot and message endpoints

### Static JSON data

The `data/` folder contains supporting JSON used by the app, including:

- `redirect.json`: legacy URL redirects
- `work_old_url.json`: old work URL mapping
- `articleurl.json`: article metadata support
- `newsData.json`, `pdfData.json`, `scopeData.json`, `titleUrls.json`

### Static and CDN assets

- `public/` contains local static assets, sitemap files, fonts, and page assets
- `PUBLIC_IMAGE_URL` points to the CDN used for dynamic images and media

## SEO And Marketing Integrations

The app is SEO-heavy and includes:

- route-level `meta` exports across most pages
- canonical and alternate URLs
- JSON-LD schema in root and service/blog pages
- sitemap-related routes and XML files in `public/`
- Google Analytics / Google Tag Manager scripts in the root document

The root file also includes additional third-party loader scripts. Review those carefully before changing CSP or script loading behavior.

## Redirect Handling

Redirect logic is a core maintenance concern in this repo.

- `app/routes/$.tsx` is the catch-all route
- `utils/redirectUtils.ts` checks `data/redirect.json`
- work and blog routes also include redirect handling for old URLs

When changing URLs, update the redirect mapping at the same time.

## Styling

The repo uses a mix of:

- global CSS under `styles/`
- Sass modules in component folders
- utility-style class usage in components

There is no single design system package. Consistency is maintained mostly through existing component patterns.

## Deployment Notes

Production build output:

- `build/client`
- `build/server`

Deployment assumptions:

- Node server runtime
- environment variables injected at build/runtime
- backend APIs reachable from the deployed environment
- CDN assets available via `PUBLIC_IMAGE_URL`

## Known Maintenance Risks

- Heavy client-only/animated sections can introduce hydration issues if reworked carelessly
- `root.tsx` disables most console methods in production via `VITE_NODE_ENV`
- Several routes depend directly on backend response shape with limited runtime validation
- Redirect behavior is spread across catch-all logic and route-specific loaders
- A few older components still contain legacy env names such as `NEXT_PUBLIC_REACT_APP_BASE_URL`
- No automated test suite is currently wired into `package.json`

## Recommended First Checks After Pulling The Repo

1. Create `.env` from `.env.example`
2. Run `npm install`
3. Run `npm run dev`
4. Verify homepage, service page, work detail page, and blog detail page
5. Verify API connectivity and image CDN loading
6. Check login/guest auth and chat notification behavior

## Handover Files

For a maintainer-focused explanation, see:

- `HANDOVER.md`
- `.env.example`
