import { SignIn } from "@clerk/nextjs"

import { auth0Connect } from "@/lib/auth0-connect"

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export default async function SignInPage(props: Props) {
  // AI agents sign in through Auth0 Connect; people get Clerk's sign-in as before.
  await auth0Connect.sendAgentsToAuth0Connect(props.searchParams)
  return (
    <div className="wrap section clerk-center">
      <SignIn />
    </div>
  )
}
