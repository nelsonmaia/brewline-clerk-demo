import Link from "next/link"

import { AddToBasket } from "@/components/Basket"
import { categories, gbp, products } from "@/lib/products"

export default function Home() {
  const featured = products.filter((p) => p.badge)
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div>
            <p className="eyebrow">This week&apos;s roast</p>
            <h1>Better coffee starts with fresher beans</h1>
            <p className="lede">Roasted on Monday, at your door by Wednesday. Join the <strong>Brew Club</strong> for 10% off every bag.</p>
            <div className="row">
              <Link href="/shop?cat=beans" className="btn btn-light">Shop beans</Link>
              <Link href="/sign-up" className="btn btn-outline-light">Join the Brew Club</Link>
            </div>
          </div>
          <div className="hero-card" aria-hidden>
            <p className="hero-recipe">V60 · 15 g : 250 g · 93 °C · 3:00</p>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>Shop by category</h2>
        <div className="cats">
          {categories.map((c) => (
            <Link key={c.slug} href={`/shop?cat=${c.slug}`} className="cat">
              <span className="cat-icon">{c.icon}</span>
              <strong>{c.name}</strong>
              <span className="muted">{c.blurb}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <h2>Customer favourites</h2>
        <div className="grid">
          {featured.map((p) => (
            <article key={p.id} className="product">
              {p.badge && <span className="badge">{p.badge}</span>}
              <Link href={`/product/${p.id}`}><h3>{p.name}</h3></Link>
              <p className="muted">{p.notes}</p>
              <div className="row between"><span className="price">{gbp(p.price)}</span><AddToBasket id={p.id} /></div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
