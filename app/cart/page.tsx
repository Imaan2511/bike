"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Minus, Plus, ShoppingCart, Trash2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useStore } from "@/lib/store-context"
import { formatPrice } from "@/lib/products"

export default function CartPage() {
  const { cartDetailed, cartTotal, setQty, removeFromCart, clearCart, cartCount } = useStore()
  const [placed, setPlaced] = useState(false)

  const shipping = cartTotal > 99 || cartTotal === 0 ? 0 : 12.99
  const tax = cartTotal * 0.08
  const total = cartTotal + shipping + tax

  if (placed) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-8" />
        </span>
        <h1 className="mt-6 text-2xl font-bold">Order placed!</h1>
        <p className="mt-2 text-muted-foreground">
          Thanks for your order. This is a demo store, so no payment was processed. A confirmation would normally be
          emailed to you.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Continue shopping</Link>
        </Button>
      </div>
    )
  }

  if (cartCount === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-muted">
          <ShoppingCart className="size-8 text-muted-foreground" />
        </span>
        <h1 className="mt-6 text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-muted-foreground">Browse our catalog and add the parts you need.</p>
        <Button asChild className="mt-6">
          <Link href="/">Shop parts</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold md:text-3xl">Shopping Cart</h1>
        <button onClick={clearCart} className="text-sm text-muted-foreground hover:text-destructive">
          Clear cart
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        {/* Items */}
        <ul className="flex flex-col gap-4">
          {cartDetailed.map(({ product, qty }) => (
            <li
              key={product.id}
              className="flex gap-4 rounded-lg border border-border bg-card p-4"
            >
              <Link
                href={`/product/${product.id}`}
                className="size-24 shrink-0 overflow-hidden rounded-md border border-border bg-muted"
              >
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  width={96}
                  height={96}
                  className="size-full object-cover"
                />
              </Link>
              <div className="flex flex-1 flex-col">
                <Link href={`/product/${product.id}`} className="font-medium leading-snug hover:text-primary">
                  {product.name}
                </Link>
                <p className="text-sm text-muted-foreground">{product.brand}</p>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="flex items-center rounded-md border border-border">
                    <button
                      className="flex size-8 items-center justify-center hover:bg-muted"
                      onClick={() => setQty(product.id, qty - 1)}
                      aria-label="Decrease quantity"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="min-w-8 text-center text-sm font-medium">{qty}</span>
                    <button
                      className="flex size-8 items-center justify-center hover:bg-muted"
                      onClick={() => setQty(product.id, qty + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                  <span className="font-semibold">{formatPrice(product.price * qty)}</span>
                </div>
              </div>
              <button
                onClick={() => removeFromCart(product.id)}
                className="self-start text-muted-foreground hover:text-destructive"
                aria-label={`Remove ${product.name}`}
              >
                <Trash2 className="size-4" />
              </button>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <aside className="h-fit rounded-lg border border-border bg-card p-6 lg:sticky lg:top-28">
          <h2 className="text-lg font-bold">Order Summary</h2>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Estimated tax</span>
              <span>{formatPrice(tax)}</span>
            </div>
          </div>
          <Separator className="my-4" />
          <div className="flex justify-between text-base font-bold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>

          <div className="mt-5 flex gap-2">
            <Input placeholder="Promo code" aria-label="Promo code" />
            <Button variant="outline">Apply</Button>
          </div>

          <Separator className="my-5" />

          <h3 className="text-sm font-semibold">Contact</h3>
          <div className="mt-2 flex flex-col gap-2">
            <Label htmlFor="email" className="sr-only">
              Email address
            </Label>
            <Input id="email" type="email" placeholder="Email address" />
          </div>

          <Button size="lg" className="mt-4 w-full" onClick={() => setPlaced(true)}>
            Place order
          </Button>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Demo checkout — no payment is processed.
          </p>
        </aside>
      </div>
    </div>
  )
}
