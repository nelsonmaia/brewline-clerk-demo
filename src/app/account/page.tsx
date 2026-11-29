import Link from "next/link"

import { auth0Connect } from "@/lib/auth0-connect"
import { displayName, getShopper } from "@/lib/shopper"

// Deterministic demo loyalty balance derived from the user id.
function brewClubBeans(id: string) {
  let h = 0
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return 40 + (h % 460)
}

export default async function AccountPage() {
  const shopper = await getShopper()
  if (!shopper) return auth0Connect.redirectToSignIn("/account")
  const agent = shopper.via === "agent"
  const beans = brewClubBeans(shopper.id)

  return (
    <div className="wrap section">
      {agent && (
        <div className="agent-banner">
          <div>
            <strong>An AI agent is signed in for you</strong>
            {shopper.agent?.agentId && <> · {shopper.agent.agentId} <span className="muted">(unverified)</span></>}
            <p>It signed in through Auth0 Connect with your Brewline account. It can browse, fill your basket and check out.</p>
          </div>
          {/* Route handler that clears the agent session and redirects: needs a full navigation. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/api/auth0-connect/logout?returnTo=/" className="btn btn-outline">End agent session</a>
        </div>
      )}
      <div className="section-head">
        <h1>Hello, {displayName(shopper)}</h1>
        {!agent && <Link href="/account/profile" className="btn btn-outline">Manage account &amp; security</Link>}
      </div>
      <div className="account-grid">
        <div className="club-card">
          <p className="eyebrow">Brew Club</p>
          <p className="beans">{beans}</p>
          <p>beans collected · {Math.floor(beans / 100)} free bag{Math.floor(beans / 100) === 1 ? "" : "s"} earned</p>
          <p className="card-no">member {shopper.id.slice(-6).toUpperCase()}</p>
        </div>
        <div className="card">
          <h3>Your details</h3>
          <dl className="details">
            <dt>Email</dt><dd>{shopper.email ?? "—"} {shopper.emailVerified && <span className="pill ok">verified</span>}</dd>
            <dt>User ID</dt><dd><code>{shopper.id}</code></dd>
            <dt>Signed in</dt><dd>{agent ? "by an AI agent, via Auth0 Connect" : "with Clerk"}</dd>
            <dt>Sign-in methods</dt><dd>{shopper.methods.join(", ") || "—"}</dd>
            <dt>Member since</dt><dd>{shopper.createdAt ? new Date(shopper.createdAt).toLocaleDateString("en-GB") : "—"}</dd>
            <dt>Last sign-in</dt><dd>{shopper.lastSignInAt ? new Date(shopper.lastSignInAt).toLocaleString("en-GB") : "—"}</dd>
          </dl>
        </div>
        <div className="card">
          <h3>Recent orders</h3>
          <p className="muted">No orders yet. Orders placed in this demo aren&apos;t stored.</p>
          <Link href="/shop" className="btn btn-outline">Start shopping</Link>
        </div>
      </div>
      <details className="card raw">
        <summary>{agent ? "Agent session (for developers)" : "Clerk session (for developers)"}</summary>
        <pre>{JSON.stringify(agent ? { userId: shopper.id, via: "agent", agent: shopper.agent } : { userId: shopper.id, ...shopper.clerk }, null, 2)}</pre>
      </details>
    </div>
  )
}
