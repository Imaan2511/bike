"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Heart, Minus, Plus, ShoppingCart, Star, Check, Truck, ShieldCheck, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ProductCard } from "@/components/product-card"
import { useStore } from "@/lib/store-context"
import { formatPrice, PRODUCTS, type Product } from "@/lib/products"
import { cn } from "@/lib/utils"

export function ProductDetail({ product }: { product: Product }) {
  const { addToCart, toggleFavorite, isFavorite } = useStore()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const favorite = isFavorite(product.id)

  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  const handleAdd = () => {
    addToCart(product.id, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-1 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <ChevronRight className="size-4" />
        <Link href={`/?category=${encodeURIComponent(product.category)}`} className="hover:text-primary">
          {product.category}
        </Link>
        <ChevronRight className="size-4" />
        <span className="line-clamp-1 text-foreground">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Image */}
        <div className="relative overflow-hidden rounded-xl border border-border bg-muted">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            width={800}
            height={800}
            className="aspect-square w-full object-cover"
            priority
          />
          {product.badge && <Badge className="absolute left-4 top-4">{product.badge}</Badge>}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">{product.brand}</p>
          <h1 className="mt-1 text-2xl font-bold leading-tight text-balance md:text-3xl">{product.name}</h1>

          <div className="mt-3 flex items-center gap-2 text-sm">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "size-4",
                    i < Math.round(product.rating) ? "fill-chart-3 text-chart-3" : "text-muted-foreground/40",
                  )}
                />
              ))}
            </div>
            <span className="font-medium">{product.rating}</span>
            <span className="text-muted-foreground">({product.reviews} reviews)</span>
          </div>

          <p className="mt-4 text-3xl font-bold">{formatPrice(product.price)}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm">
            {product.inStock ? (
              <>
                <span className="flex size-2 rounded-full bg-green-600" />
                <span className="font-medium text-green-700">In stock — ready to ship</span>
              </>
            ) : (
              <span className="font-medium text-destructive">Currently out of stock</span>
            )}
          </p>

          <p className="mt-4 leading-relaxed text-muted-foreground">{product.description}</p>

          {/* Quantity + actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-md border border-border">
              <button
                className="flex size-10 items-center justify-center hover:bg-muted"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus className="size-4" />
              </button>
              <span className="min-w-10 text-center font-medium">{qty}</span>
              <button
                className="flex size-10 items-center justify-center hover:bg-muted"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus className="size-4" />
              </button>
            </div>

            <Button size="lg" className="flex-1 sm:flex-none" disabled={!product.inStock} onClick={handleAdd}>
              {added ? <Check className="size-5" /> : <ShoppingCart className="size-5" />}
              {added ? "Added to cart" : "Add to cart"}
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => toggleFavorite(product.id)}
              aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
            >
              <Heart className={cn("size-5", favorite && "fill-primary text-primary")} />
            </Button>
          </div>

          {/* Perks */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-2 rounded-lg border border-border p-3 text-sm">
              <Truck className="size-5 text-primary" />
              <span>Free shipping over $99</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border p-3 text-sm">
              <ShieldCheck className="size-5 text-primary" />
              <span>Fitment guarantee</span>
            </div>
          </div>

          {/* Fits */}
          <div className="mt-6">
            <h2 className="text-sm font-semibold">Compatible with</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.fits.map((fit) => (
                <Badge key={fit} variant="secondary">
                  {fit}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Specs */}
      <div className="mt-12">
        <h2 className="text-xl font-bold">Specifications</h2>
        <Separator className="my-4" />
        <dl className="grid grid-cols-1 gap-x-12 gap-y-3 sm:grid-cols-2">
          {product.specs.map((spec) => (
            <div key={spec.label} className="flex items-center justify-between border-b border-border py-2">
              <dt className="text-muted-foreground">{spec.label}</dt>
              <dd className="font-medium">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-14">
          <h2 className="mb-6 text-xl font-bold">You might also need</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
