import { ClerkProvider } from "@clerk/nextjs"
import type { Metadata } from "next"
import Link from "next/link"

import { Header } from "@/components/Header"
import "./globals.css"

export const metadata: Metadata = {
  title: "Brewline — Coffee beans & brewing gear",
  description: "A demo coffee shop with sign-in by Clerk.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider signInUrl="/sign-in" signUpUrl="/sign-up" afterSignOutUrl="/">
      <html lang="en-GB">
        <body>
          <Header />
          <main className="site-main">{children}</main>
          <footer className="site-footer">
            <div className="wrap footer-grid">
              <div>
                <p className="logo-text">brewline</p>
                <p className="muted">Small-batch coffee and the kit to brew it. A fictional demo store.</p>
              </div>
              <div>
                <h4>Shop</h4>
                <Link href="/shop?cat=beans">Coffee beans</Link>
                <Link href="/shop?cat=brewers">Brewers</Link>
                <Link href="/shop">Everything</Link>
              </div>
              <div>
                <h4>Your account</h4>
                <Link href="/account">Brew Club</Link>
                <Link href="/basket">Basket</Link>
              </div>
              <div>
                <h4>About this demo</h4>
                <p className="muted">Sign-up, sign-in and account management are handled by Clerk.</p>
              </div>
            </div>
          </footer>
        </body>
      </html>
    </ClerkProvider>
  )
}
