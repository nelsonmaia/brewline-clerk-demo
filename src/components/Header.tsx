import { Show, UserButton } from "@clerk/nextjs"
import Link from "next/link"

import { BasketCount } from "@/components/Basket"
import { auth0Connect } from "@/lib/auth0-connect"
import { categories } from "@/lib/products"
import { displayName, getShopper } from "@/lib/shopper"

// Display name when the signal gives one (auth0-connect 0.7.3+), else the agent ID.
const agentLabel = (a: { agentId?: string; name?: string }) => a.name ?? a.agentId

export async function Header() {
  const shopper = await getShopper()
  // Signed out but recognisable as an AI agent: sign-in will go through Auth0 Connect.
  const detected = shopper ? null : await auth0Connect.detect()
  // auth0-connect 0.9+ with AUTH0_CONNECT_AGENT_DETECT_KEY set; null otherwise.
  const agentDetectScript = auth0Connect.agentDetectScript
  return (
    <header className="site-header">
      {detected && (
        <div className="agent-bar">
          AI agent detected{agentLabel(detected) ? <> · <strong>{agentLabel(detected)}</strong></> : null} (unverified). Signing in goes
          through Auth0 Connect.
        </div>
      )}
      {shopper?.via === "agent" && shopper.agent && (
        <div className="agent-bar">
          AI agent signed in · <strong>{agentLabel(shopper.agent)}</strong>
          {shopper.agent.verified ? " (verified by Auth0)" : ""}, acting for {displayName(shopper)} through Auth0 Connect. End it from your
          account page.
        </div>
      )}
      {/* Agents that don't identify themselves: browser-side detection, reloads once if it finds one. */}
      {!shopper && !detected && agentDetectScript && <script async src={`${agentDetectScript}?reload=1`} />}
      <div className="topbar">
        <span>Roasted Mondays, posted Tuesdays</span>
        <span className="hide-sm">Free UK delivery over £30</span>
        <span className="hide-sm">Demo store · sign-in by Clerk</span>
      </div>
      <div className="mainbar wrap">
        <Link href="/" className="logo" aria-label="Brewline home">
          <span className="logo-mark">b</span>
          <span className="logo-text">brewline</span>
        </Link>
        <form action="/shop" className="search">
          <input name="q" placeholder="Search beans, brewers, grinders" aria-label="Search" />
        </form>
        <nav className="actions">
          {shopper?.via === "agent" ? (
            <>
              <Link href="/account" className="action">Hi, {displayName(shopper)}</Link>
              <span className="pill agent" title={`Signed in by an AI agent${shopper.agent?.agentId ? ` (${shopper.agent.agentId})` : ""} through Auth0 Connect`}>via agent</span>
            </>
          ) : (
            <>
              <Show when="signed-out">
                <Link href="/sign-in" className="action">Sign in</Link>
              </Show>
              <Show when="signed-in">
                <Link href="/account" className="action">Hi, {shopper ? displayName(shopper) : "there"}</Link>
                <UserButton />
              </Show>
            </>
          )}
          <Link href="/basket" className="action basket-link">Basket<BasketCount /></Link>
        </nav>
      </div>
      <nav className="catbar">
        <div className="wrap catbar-inner">
          {categories.map((c) => (
            <Link key={c.slug} href={`/shop?cat=${c.slug}`}>{c.name}</Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
