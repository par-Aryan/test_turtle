# 10turtle Frontend Handover Guide

This document is for the next developer or team taking ownership of the project. It explains how the app is structured, what depends on what, and where the highest maintenance risk sits.

## 1. Project Purpose

This repository powers the public-facing 10turtle frontend. It is not just a simple marketing site.

It combines:

- marketing pages
- service landing pages
- dynamic service detail pages
- blog content
- portfolio/case study pages
- customer flows such as contact, pricing, checkout, schedule call, and file upload
- chat and notification features

Most business content is either fetched from backend APIs at request time or assembled from API data plus static JSON mappings.

## 2. High-Level Request Flow

### Browser request

1. Request enters Remix server
2. `app/entry.server.tsx` applies security headers and handles `www` to apex redirect
3. Remix resolves the route and runs the route loader if present
4. The loader usually calls the backend API with Axios
5. The page renders on the server
6. `app/entry.client.tsx` hydrates the app in the browser
7. `app/root.tsx` mounts global providers and third-party scripts

### Why this matters

- If backend data is slow or changes shape, page rendering is directly affected
- If env vars are wrong, many routes fail at loader level
- If root providers break, issues appear across the whole site

## 3. Files To Understand First

If a new developer has limited time, these are the highest-value files to read first:

- `app/root.tsx`
- `app/entry.server.tsx`
- `vite.config.ts`
- `hooks/SocketProvider.tsx`
- `context/Context.tsx`
- `utils/authUtils.js`
- `utils/redirectUtils.ts`
- `data/redirect.json`

Then read the main route groups:

- `app/routes/service/...`
- `app/routes/work/...`
- `app/routes/blog/...`
- `app/routes/article...`

## 4. Core Runtime Responsibilities

### `app/root.tsx`

This file does a lot.

It contains:

- the document shell
- global meta tags and JSON-LD
- maintenance mode checks
- category bootstrap requests
- analytics and third-party script tags
- global UI wrappers such as header, cookie consent, loading screen, and chatbot
- context providers for auth/session-like state and socket behavior

Any change here should be treated as high-impact.

### `app/entry.server.tsx`

This file controls SSR behavior.

Current responsibilities:

- security headers
- canonical host redirect from `www.10turtle.com` to `10turtle.com`
- bot-aware streaming render path

If future deployment introduces a reverse proxy or CDN-level headers, coordinate changes rather than duplicating logic blindly.

### `vite.config.ts`

This file is important because it exposes environment variables to the client build using `define`.

That means if a variable is used in browser code but not defined here, it may be unavailable at runtime.

It also contains explicit route definitions for major dynamic route groups.

## 5. Route System

### Static pages

The repo has many direct route files for static or mostly static pages such as:

- about
- contact
- pricing
- privacy policy
- terms and conditions
- schedule call
- trust/security
- shopify and wordpress landing pages

### Dynamic route groups

#### Service pages

The most important dynamic route family is the service tree:

- `/service`
- `/service/:mainserviceId`
- `/service/:mainserviceId/:subserviceId`
- `/service/:mainserviceId/:subserviceId/:detailId`

These pages are tightly coupled to backend category/subcategory/detail data. SEO metadata is also assembled dynamically.

#### Work pages

- `/work`
- `/work/:slug`
- `/work/page/:pageNumber`
- `/work/category/:slug`

Case study detail pages use backend content but also rely on redirect mapping and old URL support.

#### Blog pages

- `/blog`
- `/blog/:slug`

Blog detail pages also generate FAQ schema from blog HTML content using helper utilities.

#### Article pages

- `/article/:category`
- `/article/:category/:subcategory`

These are another SEO/content route family and should be checked when content mapping changes.

## 6. Redirect System

The redirect system is one of the easiest places to accidentally break organic traffic.

Current redirect behavior is spread across:

- catch-all route: `app/routes/$.tsx`
- helper: `utils/redirectUtils.ts`
- data source: `data/redirect.json`
- route-specific redirect checks in work/blog loaders

### Practical rule

If you rename, remove, or migrate a URL, add or update the redirect mapping in the same change.

### Known behavior

- exact path redirects are supported
- some query-string-based redirects are supported
- work routes also include special handling for old `?id=` patterns

## 7. Auth, Guest Session, And Chat

### Guest auth

Guest login is handled in `utils/authUtils.js`.

Important points:

- a UUID is generated and stored in cookies for guest identity
- guest login calls `POST /auth/guestForWeb`
- auth token storage is split across cookies/local storage depending on usage path

This area should be cleaned up carefully if authentication is ever refactored.

### Google OAuth

Google OAuth is mounted globally in `app/root.tsx` using `GoogleOAuthProvider`.

Any change to login flow likely touches:

- root provider wiring
- header login UI
- prompt context user state
- backend auth/token expectations

### Socket notifications

`hooks/SocketProvider.tsx` manages websocket connection and browser notifications.

Flow:

1. token is read from local storage
2. socket connects to `VITE_BASE_URL`
3. socket emits `auth` with user id
4. `new_message` events can trigger browser notifications

This is used by header/message UI and chat-related surfaces.

## 8. SEO System

SEO is not isolated in one place. It is implemented across multiple levels.

### Route-level metadata

Most route files export `meta` and build:

- title
- description
- keywords
- canonical URL
- alternate locale URLs
- open graph tags

### Structured data

Structured data is generated in:

- `app/root.tsx`
- service pages
- blog detail pages

### FAQ extraction

Blog and some service content use helper utilities:

- `utils/extractFaq.ts`
- `utils/extractFaqAnswer.ts`
- `utils/extractFaq1.ts`

These parse HTML-like content into schema output. If content source format changes, this logic may need updates.

## 9. Data Sources

### Backend APIs

The frontend depends on a backend for:

- service categories
- subcategories and detail pages
- blog content
- case study data
- user profile data
- unread messages and chat rooms
- guest auth and payment-related flows

There is little central API abstraction. Many components and loaders call endpoints directly.

### Static JSON in `data/`

These files are operational, not just demo content.

Most important:

- `redirect.json`
- `work_old_url.json`
- `articleurl.json`
- `pdfData.json`
- `scopeData.json`
- `titleUrls.json`

### Public assets and CDN

- local assets live in `public/`
- remote assets are resolved via `PUBLIC_IMAGE_URL`

If images disappear, check both backend payloads and the CDN base URL.

## 10. Third-Party Dependencies With Operational Impact

Not every dependency is equally important. These have real operational impact:

- `@react-oauth/google`
- `socket.io-client`
- `axios`
- `react-hot-toast`
- `react-cookie-consent`
- `react-calendly`
- `react-pdf`
- `three`, `@react-three/fiber`, `@react-three/drei`, `gsap`

There are also analytics and marketing scripts embedded in the root document.

Before introducing CSP restrictions or ad/script blockers at infrastructure level, verify these integrations still load.

## 11. Known Technical Debt And Risks

### 1. Root file complexity

`app/root.tsx` is carrying too many responsibilities. It is currently the single biggest maintenance hotspot.

### 2. Legacy environment variable names

Some components still reference `NEXT_PUBLIC_REACT_APP_BASE_URL` style names. These look like leftovers from an older setup and can break if those components are revived without cleanup.

### 3. Weak typing around backend payloads

Many loader and component paths use `any` and assume API response shapes. Backend changes can create runtime breakage without compile-time warning.

### 4. Redirect logic is distributed

The redirect system works, but it is easy to miss one of the places involved.

### 5. Production logging is suppressed

The app overrides `console.log`, `console.info`, `console.warn`, and `console.debug` in production mode. That reduces browser noise but also makes live debugging harder.

### 6. Animation and client-only sections

Some animated or 3D components are wrapped with client-only rendering patterns. Changes here can reintroduce hydration issues.

### 7. No automated tests in the repo scripts

There is currently no standard test command for regression checking.

## 12. Safe Change Strategy

When making changes, use this order:

1. confirm the route and data source involved
2. confirm whether metadata or redirect logic also needs updates
3. confirm whether the page depends on backend shape or CDN assets
4. test SSR render and client hydration
5. test mobile layout if the component is interactive

For URL changes, always test both the new URL and the old URL.

## 13. Suggested Cleanup Backlog

These are reasonable follow-up tasks after handover:

1. split `app/root.tsx` into smaller responsibilities
2. centralize environment variable access
3. remove or normalize legacy `NEXT_PUBLIC_*` usage
4. create typed API response models for high-value routes
5. add smoke tests for homepage, service page, work detail, and blog detail
6. add redirect validation for `data/redirect.json`

## 14. Day-One Verification Checklist

After setting up locally, verify these flows first:

1. homepage renders and hydrates
2. service listing page loads
3. one service detail route loads
4. one work detail route loads
5. one blog detail route loads
6. CDN images resolve correctly
7. guest auth token is created
8. header user/message state does not throw errors
9. catch-all redirect works for at least one known old URL

## 15. If Something Breaks, Check These First

### Page fails during loader

- confirm `VITE_BASE_URL`
- confirm backend is reachable
- confirm endpoint path still exists

### Images fail

- confirm `PUBLIC_IMAGE_URL`
- inspect backend payload image paths
- confirm CDN object exists

### Chat or notifications fail

- confirm auth token exists
- confirm socket connection to `VITE_BASE_URL`
- confirm browser notification permission

### Wrong canonical/meta output

- inspect route `meta` export
- inspect route loader data shape
- inspect hostname logic using the request URL

### Legacy URL no longer redirects

- inspect `data/redirect.json`
- inspect `utils/redirectUtils.ts`
- inspect route-specific redirect logic
