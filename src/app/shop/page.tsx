import Link from "next/link"

import { AddToBasket } from "@/components/Basket"
import { categories, gbp, products } from "@/lib/products"

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ cat?: string; q?: string }> }) {
  const { cat, q } = await searchParams
  const category = categories.find((c) => c.slug === cat)
  const query = q?.trim().toLowerCase()
  const list = products.filter((p) => (!category || p.category === category.slug) && (!query || `${p.name} ${p.notes}`.toLowerCase().includes(query)))
  return (
    <div className="wrap section">
      <h1>{category ? category.name : query ? `Results for “${q}”` : "Everything"}</h1>
      <p className="muted">{list.length} {list.length === 1 ? "product" : "products"}</p>
      <div className="grid">
        {list.map((p) => (
          <article key={p.id} className="product">
            {p.badge && <span className="badge">{p.badge}</span>}
            <Link href={`/product/${p.id}`}><h3>{p.name}</h3></Link>
            <p className="muted">{p.notes}</p>
            <div className="row between"><span className="price">{gbp(p.price)}</span><AddToBasket id={p.id} /></div>
          </article>
        ))}
      </div>
    </div>
  )
}
