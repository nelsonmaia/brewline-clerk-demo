# Brewline: Clerk authentication demo

A fictional coffee shop (beans, brewers, grinders, kettles) built with **Next.js (App Router)** and
**Clerk** (`@clerk/nextjs` 7) for sign-up, sign-in and account management. It's the second demo app
for the Auth0 Connect experiments ([auth0-connect-js](https://github.com/nelsonmaia/auth0-connect-js));
the first is the Ory-based [Vale & Co. store](https://github.com/nelsonmaia/ory-demo). People sign
in with Clerk only; AI agents sign in through Auth0 (see "AI agents: Auth0 Connect"). Live at
https://brewline-clerk-demo.vercel.app.

| Area | Route | Auth |
| --- | --- | --- |
| Home, shop, search, product | `/`, `/shop`, `/product/[id]` | public |
| Basket (localStorage) | `/basket` | public |
| Checkout | `/checkout` | **signed-in customer** (`auth()` → `redirectToSignIn()`) |
| Brew Club account | `/account` | **signed-in customer**; shows the Clerk user and session claims |
| Account & security | `/account/profile` | Clerk `<UserProfile>` |
| Sign in / sign up | `/sign-in`, `/sign-up` | Clerk `<SignIn>` / `<SignUp>` |

How Clerk is wired:

- `src/middleware.ts`: `clerkMiddleware()` on every page and API route.
- `src/app/layout.tsx`: `<ClerkProvider>`.
- `src/components/Header.tsx`: `<Show when="signed-in|signed-out">`, `<UserButton>`, `currentUser()`.
- Protected pages call `auth()` and `redirectToSignIn()`, which goes to the shop's `/sign-in` and back.

Sign-in methods (Clerk development instance): email code, password, Google.

## Run locally

```sh
cp .env.example .env.local   # Clerk publishable and secret keys (Dashboard → API keys)
npm install
PORT=3001 npm run dev        # http://localhost:3001 (the Auth0 callbacks are registered for this port)
```

`NEXT_PUBLIC_CLERK_SIGN_IN_URL` / `NEXT_PUBLIC_CLERK_SIGN_UP_URL` point Clerk's server-side redirects
at the shop's own pages. Without them, `redirectToSignIn()` sends customers to Clerk's hosted
Account Portal.

## Deploy (Vercel)

Set `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` (sensitive),
`NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in` and `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`. A Clerk
development instance works on `*.vercel.app` domains. A production instance needs your own domain.
Add the `AUTH0_CONNECT_*` variables for agent sign-in (see `.env.example`), secrets as sensitive.

## AI agents: Auth0 Connect

AI agents sign customers in through Auth0 (tenant `lozano`), federated to this Clerk instance, with
the [`auth0-connect`](https://github.com/nelsonmaia/auth0-connect-js/tree/main) SDK. People keep
using Clerk's sign-in unchanged.

- Auth0 side (set up with the Auth0 Connect dashboard): enterprise OIDC connection `clerk` →
  Clerk OAuth application "Auth0 (Brewline)" (consent screen on: Connected Accounts sends
  `prompt=consent`), and the Auth0 application "Brewline (Auth0 Connect)" with Token Vault.
- `src/lib/auth0-connect.ts`: SDK instance (`/sign-in`, Clerk's `redirect_url`).
- `src/lib/shopper.ts`: `getShopper()`, the one current-user function. A Clerk session wins;
  otherwise `recognize()` gives the verified Clerk user ID and the user is loaded with the Clerk
  Backend API (diagram below).
- Sign-in and sign-up pages send detected agents to Auth0 Connect; account, checkout and profile use
  `getShopper()` and `auth0Connect.redirectToSignIn()`. The header shows "via agent" and a purple
  agent bar (detected while signed out, or signed in for a customer), and `/account/profile`
  (Clerk's `<UserProfile>`) is blocked for agent sessions.
- Try it: open the store from an AI agent (detected in the browser) and **Sign in**. For tests,
  `/api/auth0-connect/enter?agent_id=grok&returnTo=/` marks the browser as an agent. **End agent session** on
  the account page signs it out.

Env vars: `AUTH0_CONNECT_DOMAIN`, `AUTH0_CONNECT_CLIENT_ID`, `AUTH0_CONNECT_CLIENT_SECRET`,
`AUTH0_CONNECT_SECRET`, `AUTH0_CONNECT_CONNECTION=clerk`, `AUTH0_CONNECT_UPSTREAM_ISSUER` (the
Clerk Frontend API URL). Write them with
`node node_modules/auth0-connect/scripts/setup-auth0.mjs --env-only --connection clerk --name "Brewline (Auth0 Connect)" --upstream-issuer https://<your-app>.clerk.accounts.dev --write-env .env.local`.
Add `AUTH0_CONNECT_AGENT_DETECT_KEY` for browser-side agent detection; the detector's key must
allow this site's origin (it answers 403 otherwise, and the SDK logs a timeout). Without the others
the routes answer 503 and the store works as before. Callbacks are registered for
`http://localhost:3001` and `https://brewline-clerk-demo.vercel.app`.

**Session hydration** (each request without a Clerk session):

```mermaid
sequenceDiagram
    autonumber
    participant B as Agent's browser
    participant W as Brewline
    participant S as auth0-connect SDK
    participant C as Clerk
    B->>W: Opens a page (agent session cookie)
    W->>W: getShopper(): no Clerk session
    W->>S: recognize()
    S->>C: userinfo with the Clerk access token (from Token Vault, cached 60 s)
    C->>S: sub = the Clerk user ID
    S->>W: Assets: the agent, the Clerk user ID, claims
    W->>C: Backend API: users.getUser(user ID)
    W->>W: fromClerkUser(): the store's shopper, "via agent"
    W->>B: The page, as that customer
```

The Clerk token is renewed through Token Vault when it expires. How the agent signs in before this:
the [SDK's README](https://github.com/nelsonmaia/auth0-connect-js/tree/main#how-it-works).

### Poppy-ready

`src/app/.well-known/[...path]/route.ts` serves the Personal Agent Protocol discovery documents
through `auth0-connect`. Poppy isn't configured for Brewline yet, so they answer 404; set
`AUTH0_CONNECT_POPPY_CONFIG` and `AUTH0_CONNECT_POPPY_AUDIENCE` once it is. The Application Login URI
is `/api/auth0-connect/login`. `/api/auth0-connect/capabilities?check=tenant` shows what's active and
what the tenant still lacks.

## Updating the SDK

The store installs `auth0-connect` from a packed copy in `vendor/`, not from GitHub: the SDK repo is
private, so Vercel can't fetch it.

```sh
# in the auth0-connect-js repo (bump its version first)
npm pack                                  # writes auth0-connect-<version>.tgz
# here
cp ../auth0-connect-js/auth0-connect-<version>.tgz vendor/
npm install ./vendor/auth0-connect-<version>.tgz
git rm vendor/auth0-connect-<old version>.tgz
```
