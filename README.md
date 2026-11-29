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
