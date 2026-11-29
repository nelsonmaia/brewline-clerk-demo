import { SignUp } from "@clerk/nextjs"

export default function SignUpPage() {
  return (
    <div className="wrap section clerk-center">
      <SignUp />
    </div>
  )
}
