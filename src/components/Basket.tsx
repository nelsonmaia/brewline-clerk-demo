"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

import { gbp, productById } from "@/lib/products"

// The basket lives in localStorage (demo only); components stay in sync through a custom event.
const KEY = "brewline-basket"
const EVENT = "brewline-basket-change"
type Lines = Record<string, number>

function read(): Lines {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") as Lines
  } catch {
    return {}
  }
}
function write(lines: Lines) {
  try {
    localStorage.setItem(KEY, JSON.stringify(lines))
  } catch {}
  window.dispatchEvent(new Event(EVENT))
}

export function useBasket() {
  const [lines, setLines] = useState<Lines>({})
  useEffect(() => {
    const sync = () => setLines(read())
    sync()
    window.addEventListener(EVENT, sync)
    window.addEventListener("storage", sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener("storage", sync)
    }
  }, [])
  const items = Object.entries(lines)
    .map(([id, qty]) => ({ product: productById(id), qty }))
    .filter((l): l is { product: NonNullable<ReturnType<typeof productById>>; qty: number } => Boolean(l.product) && l.qty > 0)
  const total = items.reduce((s, l) => s + l.product.price * l.qty, 0)
  return {
    items,
    total,
    count: items.reduce((s, l) => s + l.qty, 0),
    set: (id: string, qty: number) => write({ ...read(), [id]: Math.max(0, qty) }),
    clear: () => write({}),
  }
}

export function AddToBasket({ id, label = "Add to basket" }: { id: string; label?: string }) {
  const [added, setAdded] = useState(false)
  return (
    <button
      type="button"
      className="btn btn-primary"
      onClick={() => {
        const lines = read()
        write({ ...lines, [id]: (lines[id] ?? 0) + 1 })
        setAdded(true)
        setTimeout(() => setAdded(false), 1200)
      }}
    >
      {added ? "Added ✓" : label}
    </button>
  )
}

export function BasketCount() {
  const { count } = useBasket()
  return count ? <span className="count">{count}</span> : null
}

export function BasketView() {
  const { items, total, set } = useBasket()
  if (!items.length) {
    return (
      <div className="card">
        <p>Your basket is empty.</p>
        <Link href="/shop" className="btn btn-primary">Browse the shop</Link>
      </div>
    )
  }
  return (
    <div className="card basket">
      <ul className="lines">
        {items.map(({ product, qty }) => (
          <li key={product.id}>
            <Link href={`/product/${product.id}`}>{product.name}</Link>
            <span className="qty">
              <button type="button" aria-label={`One less ${product.name}`} onClick={() => set(product.id, qty - 1)}>−</button>
              {qty}
              <button type="button" aria-label={`One more ${product.name}`} onClick={() => set(product.id, qty + 1)}>+</button>
            </span>
            <span className="price">{gbp(product.price * qty)}</span>
          </li>
        ))}
      </ul>
      <div className="total"><span>Total</span><strong>{gbp(total)}</strong></div>
      <Link href="/checkout" className="btn btn-primary">Checkout</Link>
    </div>
  )
}
