- Clerk for Next.js (`@clerk/nextjs` 7): use `<Show when=…>` (not the deprecated `<SignedIn>`/`<SignedOut>`/`<Protect>`),
  `auth()` / `currentUser()` from `@clerk/nextjs/server`, and `clerkMiddleware()` in `src/middleware.ts`.
- Never commit `.env.local` or print `CLERK_SECRET_KEY`.
