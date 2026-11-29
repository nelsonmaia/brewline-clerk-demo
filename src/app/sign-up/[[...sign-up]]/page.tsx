import { SignUp } from "@clerk/nextjs"

import { auth0Connect } from "@/lib/auth0-connect"

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export default async function SignUpPage(props: Props) {
  await auth0Connect.sendAgentsToAuth0Connect(props.searchParams)
  return (
    <div className="wrap section clerk-center">
      <SignUp />
    </div>
  )
}
