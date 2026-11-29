import { auth, currentUser } from "@clerk/nextjs/server"

import { CheckoutForm } from "./CheckoutForm"

export default async function CheckoutPage() {
  const { userId, redirectToSignIn } = await auth()
  if (!userId) {
    // Clerk sends the customer to /sign-in and back here afterwards.
    return redirectToSignIn()
  }
  const user = await currentUser()
  return (
    <div className="wrap section narrow">
      <h1>Checkout</h1>
      <CheckoutForm
        name={[user?.firstName, user?.lastName].filter(Boolean).join(" ")}
        email={user?.primaryEmailAddress?.emailAddress ?? ""}
      />
    </div>
  )
}
