// Personal Agent Protocol (Poppy) discovery documents: /.well-known/poppy.json and
// /.well-known/oauth-protected-resource. They answer 404 until the tenant has Auth0 for Personal
// Agents and AUTH0_CONNECT_POPPY_CONFIG / AUTH0_CONNECT_POPPY_AUDIENCE are set.
import { auth0Connect } from "@/lib/auth0-connect"

export const dynamic = "force-dynamic"
export const { GET } = auth0Connect.handlers
