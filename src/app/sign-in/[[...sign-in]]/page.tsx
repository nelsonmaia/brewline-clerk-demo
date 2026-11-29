import { SignIn } from "@clerk/nextjs"

export default function SignInPage() {
  return (
    <div className="wrap section clerk-center">
      <SignIn />
    </div>
  )
}
