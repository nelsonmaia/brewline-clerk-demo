import { UserProfile } from "@clerk/nextjs"
import { auth } from "@clerk/nextjs/server"
import Link from "next/link"

export default async function ProfilePage() {
  const { userId, redirectToSignIn } = await auth()
  if (!userId) return redirectToSignIn()
  return (
    <div className="wrap section">
      <nav className="crumbs"><Link href="/account">Your account</Link> / <span>Account &amp; security</span></nav>
      <div className="clerk-center">
        <UserProfile routing="hash" />
      </div>
    </div>
  )
}
