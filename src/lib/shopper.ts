import { auth, clerkClient, currentUser, type User } from "@clerk/nextjs/server"
import type { AgentInfo } from "auth0-connect"
import { cache } from "react"

import { auth0Connect } from "@/lib/auth0-connect"

// The one "who is signed in?" function for pages and the header. A Clerk session always wins;
// otherwise an agent session from Auth0 Connect is recognised and mapped to the same Clerk user.
export interface Shopper {
  id: string
  firstName: string | null
  lastName: string | null
  email: string | null
  emailVerified: boolean
  methods: string[]
  createdAt: number | null
  lastSignInAt: number | null
  via: "clerk" | "agent"
  /** Set for agent sessions (detection is unverified attribution). */
  agent?: AgentInfo
  /** Clerk session details, for Clerk sessions only. */
  clerk?: { sessionId: string | null; sessionClaims: unknown }
}

function fromClerkUser(u: User, extra: Pick<Shopper, "via" | "agent" | "clerk">): Shopper {
  const email = u.primaryEmailAddress
  return {
    id: u.id,
    firstName: u.firstName,
    lastName: u.lastName,
    email: email?.emailAddress ?? null,
    emailVerified: email?.verification?.status === "verified",
    methods: [
      u.passwordEnabled ? "password" : null,
      ...u.externalAccounts.map((a) => a.provider.replace(/^oauth_/, "")),
      email?.verification?.status === "verified" ? "email code" : null,
    ].filter((m): m is string => Boolean(m)),
    createdAt: u.createdAt ?? null,
    lastSignInAt: u.lastSignInAt ?? null,
    ...extra,
  }
}

export const getShopper = cache(async (): Promise<Shopper | null> => {
  const { userId, sessionId, sessionClaims } = await auth()
  if (userId) {
    const u = await currentUser()
    return u ? fromClerkUser(u, { via: "clerk", clerk: { sessionId, sessionClaims } }) : null
  }
  const assets = await auth0Connect.recognize()
  if (!assets) return null
  // upstream.subject is the Clerk user ID, verified with Clerk (userinfo) on this request.
  try {
    const u = await (await clerkClient()).users.getUser(assets.upstream.subject)
    return fromClerkUser(u, { via: "agent", agent: assets.agent })
  } catch {
    return null
  }
})

export const displayName = (s: Shopper) => s.firstName ?? s.email?.split("@")[0] ?? "there"
