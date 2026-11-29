export type Category = { slug: string; name: string; blurb: string; icon: string }

export const categories: Category[] = [
  { slug: "beans", name: "Coffee beans", blurb: "Roasted every Monday", icon: "🫘" },
  { slug: "brewers", name: "Brewers", blurb: "Pour-over, immersion, espresso", icon: "☕" },
  { slug: "grinders", name: "Grinders", blurb: "Consistent burrs, better cups", icon: "⚙️" },
  { slug: "kettles", name: "Kettles", blurb: "Gooseneck control", icon: "🫖" },
  { slug: "accessories", name: "Accessories", blurb: "Scales, filters, the small stuff", icon: "⚖️" },
]

export type Product = {
  id: string
  name: string
  category: string
  price: number // GBP
  notes: string
  detail: string
  badge?: string
}

export const products: Product[] = [
  { id: "yirgacheffe", name: "Ethiopia Yirgacheffe · Light roast", category: "beans", price: 11.5, notes: "Bergamot, jasmine, lemon curd · 250 g", detail: "Washed heirloom varieties from the Gedeo zone, roasted light to keep the florals. Brilliant as a V60.", badge: "Roaster's pick" },
  { id: "huila", name: "Colombia Huila · Medium roast", category: "beans", price: 10.5, notes: "Red apple, caramel, cocoa · 250 g", detail: "A balanced, sweet everyday coffee from smallholders around Pitalito. Works for filter and espresso." },
  { id: "sumatra", name: "Sumatra Mandheling · Dark roast", category: "beans", price: 10, notes: "Cedar, dark chocolate, molasses · 250 g", detail: "Wet-hulled, heavy-bodied and low in acidity. Made for French press and milk drinks." },
  { id: "house-espresso", name: "Brewline House Espresso", category: "beans", price: 12, notes: "Hazelnut, milk chocolate, cherry · 500 g", detail: "Our blend of Brazil and Guatemala, roasted for espresso machines and moka pots.", badge: "Bestseller" },
  { id: "decaf", name: "Swiss Water Decaf · Peru", category: "beans", price: 11, notes: "Brown sugar, almond, orange · 250 g", detail: "Chemical-free decaffeination, so you can have a third cup in the evening." },
  { id: "v60", name: "Ceramic V60 Dripper 02", category: "brewers", price: 24, notes: "1–4 cups · white ceramic", detail: "The classic spiral-ribbed cone. Pair it with 02 filters and a gooseneck kettle." },
  { id: "aeropress", name: "AeroPress Original", category: "brewers", price: 39.95, notes: "Immersion + pressure · travel friendly", detail: "Forgiving, fast and nearly unbreakable. Comes with 350 paper filters." },
  { id: "french-press", name: "Steel French Press 1 L", category: "brewers", price: 34, notes: "Double-walled · 8 cups", detail: "Keeps coffee hot for an hour. Fine-mesh filter means less silt." },
  { id: "moka", name: "Moka Pot 6-cup", category: "brewers", price: 29, notes: "Aluminium · gas and electric hobs", detail: "Stovetop espresso-style coffee. Induction adaptor sold separately." },
  { id: "hand-grinder", name: "Hand Grinder · Steel burrs", category: "grinders", price: 89, notes: "38 mm conical burrs · 40 clicks", detail: "Grinds a V60 dose in under a minute. Folding handle for travel.", badge: "New" },
  { id: "burr-grinder", name: "Electric Burr Grinder", category: "grinders", price: 179, notes: "Flat burrs · 41 settings · timer", detail: "From espresso to cold brew, with a single-dose hopper and low retention." },
  { id: "gooseneck", name: "Electric Gooseneck Kettle", category: "kettles", price: 69, notes: "0.9 L · variable temperature · hold", detail: "Set 92 °C for light roasts, 88 °C for dark. Precision spout for slow pours." },
  { id: "scale", name: "Brew Scale with Timer", category: "accessories", price: 32, notes: "0.1 g resolution · auto-tare", detail: "Weigh your dose and your pour. USB-C rechargeable." },
  { id: "filters", name: "V60 Paper Filters 02 · 100", category: "accessories", price: 6.5, notes: "Unbleached · fits 02 drippers", detail: "Rinse before brewing to remove paper taste." },
]

export const gbp = (n: number) => `£${n.toFixed(2)}`
export const productById = (id: string) => products.find((p) => p.id === id)
