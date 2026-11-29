import { auth0Connect } from "@/lib/auth0-connect"

export const dynamic = "force-dynamic"
export const { GET, POST } = auth0Connect.handlers
