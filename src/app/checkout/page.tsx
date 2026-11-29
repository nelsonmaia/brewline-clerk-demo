import { auth0Connect } from "@/lib/auth0-connect"
import { getShopper } from "@/lib/shopper"

import { CheckoutForm } from "./CheckoutForm"

export default async function CheckoutPage() {
  const shopper = await getShopper()
  // People go to /sign-in and back here; agents sign in through Auth0 Connect and come back here.
  if (!shopper) return auth0Connect.redirectToSignIn("/checkout")
  return (
    <div className="wrap section narrow">
      <h1>Checkout</h1>
      <CheckoutForm name={[shopper.firstName, shopper.lastName].filter(Boolean).join(" ")} email={shopper.email ?? ""} />
    </div>
  )
}
