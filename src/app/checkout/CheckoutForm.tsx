"use client"

import Link from "next/link"
import { useState } from "react"

import { useBasket } from "@/components/Basket"
import { gbp } from "@/lib/products"

export function CheckoutForm({ name, email }: { name: string; email: string }) {
  const { items, total, clear } = useBasket()
  const [placed, setPlaced] = useState<string | null>(null)

  if (placed) {
    return (
      <div className="card">
        <h2>Order placed ☕</h2>
        <p>Thanks! Order <code>{placed}</code> is confirmed. (Demo: nothing is charged or shipped.)</p>
        <Link href="/shop" className="btn btn-primary">Keep shopping</Link>
      </div>
    )
  }
  if (!items.length) {
    return (
      <div className="card">
        <p>Your basket is empty.</p>
        <Link href="/shop" className="btn btn-primary">Browse the shop</Link>
      </div>
    )
  }
  return (
    <form
      className="card checkout"
      onSubmit={(e) => {
        e.preventDefault()
        setPlaced(`BL-${Math.random().toString(36).slice(2, 8).toUpperCase()}`)
        clear()
      }}
    >
      <ul className="lines">
        {items.map(({ product, qty }) => (
          <li key={product.id}><span>{qty} × {product.name}</span><span className="price">{gbp(product.price * qty)}</span></li>
        ))}
      </ul>
      <div className="total"><span>Total</span><strong>{gbp(total)}</strong></div>
      <label htmlFor="name">Name</label>
      <input id="name" name="name" defaultValue={name} autoComplete="name" required />
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" defaultValue={email} autoComplete="email" required />
      <label htmlFor="address">Delivery address</label>
      <textarea id="address" name="address" rows={3} autoComplete="street-address" required />
      <button type="submit" className="btn btn-primary">Place order</button>
    </form>
  )
}
