import { Show, UserButton } from "@clerk/nextjs"
import { currentUser } from "@clerk/nextjs/server"
import Link from "next/link"

import { BasketCount } from "@/components/Basket"
import { categories } from "@/lib/products"

export async function Header() {
  const user = await currentUser()
  return (
    <header className="site-header">
      <div className="topbar">
        <span>Roasted Mondays, posted Tuesdays</span>
        <span className="hide-sm">Free UK delivery over £30</span>
        <span className="hide-sm">Demo store · sign-in by Clerk</span>
      </div>
      <div className="mainbar wrap">
        <Link href="/" className="logo" aria-label="Brewline home">
          <span className="logo-mark">b</span>
          <span className="logo-text">brewline</span>
        </Link>
        <form action="/shop" className="search">
          <input name="q" placeholder="Search beans, brewers, grinders" aria-label="Search" />
        </form>
        <nav className="actions">
          <Show when="signed-out">
            <Link href="/sign-in" className="action">Sign in</Link>
          </Show>
          <Show when="signed-in">
            <Link href="/account" className="action">Hi, {user?.firstName ?? user?.primaryEmailAddress?.emailAddress?.split("@")[0] ?? "there"}</Link>
            <UserButton />
          </Show>
          <Link href="/basket" className="action basket-link">Basket<BasketCount /></Link>
        </nav>
      </div>
      <nav className="catbar">
        <div className="wrap catbar-inner">
          {categories.map((c) => (
            <Link key={c.slug} href={`/shop?cat=${c.slug}`}>{c.name}</Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
