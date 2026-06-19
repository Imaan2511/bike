"use client"

import Link from "next/link"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product-card"
import { useStore } from "@/lib/store-context"
import { PRODUCTS } from "@/lib/products"

export default function FavoritesPage() {
  const { favorites } = useStore()
  const items = PRODUCTS.filter((p) => favorites.includes(p.id))

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-2xl font-bold md:text-3xl">Your Favorites</h1>
      <p className="mt-1 text-muted-foreground">
        {items.length > 0 ? `${items.length} saved item${items.length > 1 ? "s" : ""}` : "No saved items yet"}
      </p>

      {items.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-border py-20 text-center">
          <Heart className="size-12 text-muted-foreground" />
          <div>
            <p className="font-medium">Your wishlist is empty</p>
            <p className="text-sm text-muted-foreground">Tap the heart on any product to save it for later.</p>
          </div>
          <Button asChild>
            <Link href="/">Browse parts</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
