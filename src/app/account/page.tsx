import { auth, currentUser } from "@clerk/nextjs/server"
import Link from "next/link"

// Deterministic demo loyalty balance derived from the user id.
function brewClubBeans(id: string) {
  let h = 0
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return 40 + (h % 460)
}

export default async function AccountPage() {
  const { userId, sessionId, sessionClaims, redirectToSignIn } = await auth()
  if (!userId) return redirectToSignIn()
  const user = await currentUser()
  const email = user?.primaryEmailAddress
  const methods = [
    user?.passwordEnabled ? "password" : null,
    ...(user?.externalAccounts ?? []).map((a) => a.provider.replace(/^oauth_/, "")),
    email?.verification?.status === "verified" ? "email code" : null,
  ].filter(Boolean)
  const beans = brewClubBeans(userId)

  return (
    <div className="wrap section">
      <div className="section-head">
        <h1>Hello, {user?.firstName ?? email?.emailAddress?.split("@")[0]}</h1>
        <Link href="/account/profile" className="btn btn-outline">Manage account &amp; security</Link>
      </div>
      <div className="account-grid">
        <div className="club-card">
          <p className="eyebrow">Brew Club</p>
          <p className="beans">{beans}</p>
          <p>beans collected · {Math.floor(beans / 100)} free bag{Math.floor(beans / 100) === 1 ? "" : "s"} earned</p>
          <p className="card-no">member {userId.slice(-6).toUpperCase()}</p>
        </div>
        <div className="card">
          <h3>Your details</h3>
          <dl className="details">
            <dt>Email</dt><dd>{email?.emailAddress ?? "—"} {email?.verification?.status === "verified" && <span className="pill ok">verified</span>}</dd>
            <dt>User ID</dt><dd><code>{userId}</code></dd>
            <dt>Sign-in methods</dt><dd>{methods.join(", ") || "—"}</dd>
            <dt>Member since</dt><dd>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString("en-GB") : "—"}</dd>
            <dt>Last sign-in</dt><dd>{user?.lastSignInAt ? new Date(user.lastSignInAt).toLocaleString("en-GB") : "—"}</dd>
          </dl>
        </div>
        <div className="card">
          <h3>Recent orders</h3>
          <p className="muted">No orders yet. Orders placed in this demo aren&apos;t stored.</p>
          <Link href="/shop" className="btn btn-outline">Start shopping</Link>
        </div>
      </div>
      <details className="card raw">
        <summary>Clerk session (for developers)</summary>
        <pre>{JSON.stringify({ userId, sessionId, sessionClaims }, null, 2)}</pre>
      </details>
    </div>
  )
}
