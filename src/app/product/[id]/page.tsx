import Link from "next/link"
import { notFound } from "next/navigation"

import { AddToBasket } from "@/components/Basket"
import { categories, gbp, productById } from "@/lib/products"

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const product = productById((await params).id)
  if (!product) notFound()
  const category = categories.find((c) => c.slug === product.category)
  return (
    <div className="wrap section narrow">
      <nav className="crumbs"><Link href="/shop">Shop</Link> / <Link href={`/shop?cat=${category?.slug}`}>{category?.name}</Link></nav>
      <div className="card pdp">
        <span className="pdp-icon" aria-hidden>{category?.icon}</span>
        <div>
          {product.badge && <span className="badge">{product.badge}</span>}
          <h1>{product.name}</h1>
          <p className="muted">{product.notes}</p>
          <p>{product.detail}</p>
          <div className="row between"><span className="price big">{gbp(product.price)}</span><AddToBasket id={product.id} /></div>
        </div>
      </div>
    </div>
  )
}
