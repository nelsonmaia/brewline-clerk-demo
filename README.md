# Brewline: Clerk authentication demo

A fictional coffee shop (beans, brewers, grinders, kettles) built with **Next.js (App Router)** and
**Clerk** (`@clerk/nextjs` 7) for sign-up, sign-in and account management. It's the second demo app
for the Auth0 Connect experiments ([auth0-connect-js](https://github.com/nelsonmaia/auth0-connect-js));
the first is the Ory-based [Vale & Co. store](https://github.com/nelsonmaia/ory-demo). This version
uses Clerk only, with no Auth0.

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
npm run dev                  # http://localhost:3000
```

`NEXT_PUBLIC_CLERK_SIGN_IN_URL` / `NEXT_PUBLIC_CLERK_SIGN_UP_URL` point Clerk's server-side redirects
at the shop's own pages. Without them, `redirectToSignIn()` sends customers to Clerk's hosted
Account Portal.

## Deploy (Vercel)

Set `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` (sensitive),
`NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in` and `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`. A Clerk
development instance works on `*.vercel.app` domains. A production instance needs your own domain.

## AI agents: Auth0 Connect

AI agents sign customers in through Auth0, federated to this Clerk instance, with the
[`auth0-connect`](https://github.com/nelsonmaia/auth0-connect-js) SDK. People keep using Clerk's
sign-in unchanged.

- Auth0 side (set up with the Auth0 Connect dashboard): enterprise OIDC connection `clerk` →
  Clerk OAuth application "Auth0 (Brewline)" (consent screen on: Connected Accounts sends
  `prompt=consent`), and the Auth0 application "Brewline (Auth0 Connect)" with Token Vault.
- `src/lib/auth0-connect.ts`: SDK instance (`/sign-in`, Clerk's `redirect_url`).
- `src/lib/shopper.ts`: `getShopper()`, the one current-user function. A Clerk session wins;
  otherwise `recognize()` gives the verified Clerk user ID and the user is loaded with the Clerk
  Backend API (diagram below).
- Sign-in and sign-up pages send detected agents to Auth0 Connect; account, checkout and profile use
  `getShopper()` and `auth0Connect.redirectToSignIn()`. The header shows "via agent", and
  `/account/profile` (Clerk's `<UserProfile>`) is blocked for agent sessions.
- Try it: open the store from an AI agent (detected in the browser) and **Sign in**. For tests,
  `/api/auth0-connect/enter?agent_id=grok&returnTo=/` marks the browser as an agent. **End agent session** on
  the account page signs it out.

Env vars: `AUTH0_CONNECT_DOMAIN`, `AUTH0_CONNECT_CLIENT_ID`, `AUTH0_CONNECT_CLIENT_SECRET`,
`AUTH0_CONNECT_SECRET`, `AUTH0_CONNECT_CONNECTION=clerk`, `AUTH0_CONNECT_UPSTREAM_ISSUER` (the
Clerk Frontend API URL). Write them with
`node node_modules/auth0-connect/scripts/setup-auth0.mjs --env-only --connection clerk --name "Brewline (Auth0 Connect)" --upstream-issuer https://teaching-mastiff-676.clerk.accounts.dev --write-env .env.local`.
Add `AUTH0_CONNECT_AGENT_DETECT_KEY` for browser-side agent detection. Without the others the
routes answer 503 and the store works as before. Callbacks are registered for
`http://localhost:3001` and `https://brewline-clerk-demo.vercel.app`, so run locally with
`PORT=3001`.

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
through `auth0-connect` (0.7+). They answer 404 until the tenant has Auth0 for Personal Agents and
`AUTH0_CONNECT_POPPY_CONFIG` / `AUTH0_CONNECT_POPPY_AUDIENCE` are set; the browser-join route is
`/api/auth0-connect/poppy/login` (the Application Login URI for `auth0 poppy setup`).
`/api/auth0-connect/capabilities?check=tenant` shows what's active and what the tenant still lacks.
