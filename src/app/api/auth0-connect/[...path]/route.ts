import { auth0Connect } from "@/lib/auth0-connect"

export const dynamic = "force-dynamic"

// The SDK's routes: /agent (start the agent sign-in), /callback, /connect/callback, /login (Poppy's
// Login URI), /logout, /signals/agent-detect(.js), /capabilities, /tokens, /enter (test link).
export const { GET, POST } = auth0Connect.handlers
