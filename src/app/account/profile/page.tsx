import { UserProfile } from "@clerk/nextjs"
import Link from "next/link"

import { auth0Connect } from "@/lib/auth0-connect"
import { getShopper } from "@/lib/shopper"

export default async function ProfilePage() {
  const shopper = await getShopper()
  if (!shopper) return auth0Connect.redirectToSignIn("/account/profile")
  return (
    <div className="wrap section">
      <nav className="crumbs"><Link href="/account">Your account</Link> / <span>Account &amp; security</span></nav>
      {shopper.via === "agent" ? (
        // Clerk's profile needs a real Clerk session; an agent session isn't one.
        <div className="card notice">
          <h3>Not available in an agent session</h3>
          <p>Passwords, email addresses and connected accounts can only be changed by you, signed in to Brewline yourself.</p>
          <Link href="/account" className="btn btn-outline">Back to your account</Link>
        </div>
      ) : (
        <div className="clerk-center">
          <UserProfile routing="hash" />
        </div>
      )}
    </div>
  )
}
