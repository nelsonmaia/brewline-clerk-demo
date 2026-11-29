import { createNextAuth0Connect } from "auth0-connect/nextjs"

// Auth0 Connect: AI agents sign customers in through Auth0, federated to this store's Clerk
// instance (the Auth0 "clerk" connection). People keep using Clerk's own sign-in.
export const auth0Connect = createNextAuth0Connect({
  loginPath: "/sign-in",
  defaultReturnTo: "/account",
  returnToParam: "redirect_url", // Clerk's sign-in return parameter
  loginReturnTo: "url", // same as Clerk's redirectToSignIn(): /sign-in?redirect_url=https://…/checkout
})
