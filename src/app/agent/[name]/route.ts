// Demo link to give an AI agent: /agent/grok marks its browser as an agent and opens the store.
export const dynamic = "force-dynamic"

export async function GET(request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const target = new URL("/api/auth0-connect/enter", request.url)
  target.searchParams.set("agent_id", name.slice(0, 60))
  target.searchParams.set("returnTo", "/")
  return Response.redirect(target, 302)
}
