"use client"

import Link from "next/link"
import Image from "next/image"
import { Heart, Menu, Search, ShoppingCart, Wrench, X } from "lucide-react"
import { useState } from "react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useStore } from "@/lib/store-context"
import { CATEGORIES, formatPrice } from "@/lib/products"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const { cartCount, favorites, cartDetailed, cartTotal, setQty, removeFromCart } = useStore()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur">
      {/* Top utility bar */}
      <div className="hidden bg-secondary text-secondary-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs">
          <p>Free shipping on orders over $99 — guaranteed fitment or your money back</p>
          <div className="flex items-center gap-4">
            <span>Track order</span>
            <span>Help center</span>
            <span>1-800-AUTO-PRO</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>

        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Wrench className="size-5" />
          </span>
          <span className="text-lg font-bold tracking-tight">
            Apex<span className="text-primary">Auto</span>
          </span>
        </Link>

        {/* Search */}
        <form action="/" className="relative hidden flex-1 md:block" role="search">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            name="q"
            placeholder="Search parts, brands, or vehicle..."
            className="pl-9"
            aria-label="Search products"
          />
        </form>

        <div className="ml-auto flex items-center gap-1">
          <Button asChild variant="ghost" size="icon" className="relative" aria-label="Favorites">
            <Link href="/favorites">
              <Heart className="size-5" />
              {favorites.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                  {favorites.length}
                </span>
              )}
            </Link>
          </Button>

          <Sheet>
            <SheetTrigger
              className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "relative")}
              aria-label="Open cart"
            >
              <ShoppingCart className="size-5" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                  {cartCount}
                </span>
              )}
            </SheetTrigger>
            <SheetContent className="flex w-full flex-col sm:max-w-md">
              <SheetHeader>
                <SheetTitle>Your Cart</SheetTitle>
                <SheetDescription>
                  {cartCount > 0 ? `${cartCount} item${cartCount > 1 ? "s" : ""} in your cart` : "Your cart is empty"}
                </SheetDescription>
              </SheetHeader>

              <div className="flex-1 overflow-y-auto px-4">
                {cartDetailed.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-muted-foreground">
                    <ShoppingCart className="size-10" />
                    <p>Add parts to get started.</p>
                  </div>
                ) : (
                  <ul className="flex flex-col gap-4 py-2">
                    {cartDetailed.map(({ product, qty }) => (
                      <li key={product.id} className="flex gap-3">
                        <div className="size-16 shrink-0 overflow-hidden rounded-md border border-border bg-muted">
                          <Image
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            width={64}
                            height={64}
                            className="size-full object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <p className="line-clamp-2 text-sm font-medium leading-snug">{product.name}</p>
                          <p className="text-xs text-muted-foreground">{product.brand}</p>
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center rounded-md border border-border">
                              <button
                                className="px-2 py-0.5 text-sm"
                                onClick={() => setQty(product.id, qty - 1)}
                                aria-label="Decrease quantity"
                              >
                                -
                              </button>
                              <span className="min-w-6 text-center text-sm">{qty}</span>
                              <button
                                className="px-2 py-0.5 text-sm"
                                onClick={() => setQty(product.id, qty + 1)}
                                aria-label="Increase quantity"
                              >
                                +
                              </button>
                            </div>
                            <span className="text-sm font-semibold">{formatPrice(product.price * qty)}</span>
                          </div>
                        </div>
                        <button
                          className="text-muted-foreground hover:text-destructive"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name}`}
                        >
                          <X className="size-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {cartDetailed.length > 0 && (
                <SheetFooter>
                  <div className="flex w-full items-center justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-lg font-bold">{formatPrice(cartTotal)}</span>
                  </div>
                  <Button asChild size="lg" className="w-full">
                    <Link href="/cart">Checkout</Link>
                  </Button>
                </SheetFooter>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Category nav */}
      <nav className="hidden border-t border-border md:block">
        <div className="mx-auto flex max-w-7xl items-center gap-1 px-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/?category=${encodeURIComponent(cat)}`}
              className="px-3 py-2.5 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {cat}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border md:hidden">
          <div className="px-4 py-3">
            <form action="/" className="relative" role="search">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input name="q" placeholder="Search parts..." className="pl-9" aria-label="Search products" />
            </form>
          </div>
          <Separator />
          <ul className="flex flex-col px-2 py-2">
            {CATEGORIES.map((cat) => (
              <li key={cat}>
                <Link
                  href={`/?category=${encodeURIComponent(cat)}`}
                  className={cn("block rounded-md px-3 py-2.5 text-sm font-medium hover:bg-muted")}
                  onClick={() => setMobileOpen(false)}
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
