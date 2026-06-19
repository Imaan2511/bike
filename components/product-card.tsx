"use client"

import Link from "next/link"
import Image from "next/image"
import { Heart, Star, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useStore } from "@/lib/store-context"
import { formatPrice, type Product } from "@/lib/products"
import { cn } from "@/lib/utils"

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleFavorite, isFavorite } = useStore()
  const favorite = isFavorite(product.id)

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-md">
      <button
        onClick={() => toggleFavorite(product.id)}
        aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
        className="absolute right-2 top-2 z-10 flex size-8 items-center justify-center rounded-full bg-background/80 backdrop-blur transition-colors hover:bg-background"
      >
        <Heart className={cn("size-4", favorite ? "fill-primary text-primary" : "text-muted-foreground")} />
      </button>

      <Link href={`/product/${product.id}`} className="relative block aspect-square overflow-hidden bg-muted">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          width={400}
          height={400}
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.badge && (
          <Badge
            className={cn(
              "absolute left-2 top-2",
              product.badge === "Sale" && "bg-primary",
              product.badge === "New" && "bg-secondary",
            )}
          >
            {product.badge}
          </Badge>
        )}
        {!product.inStock && (
          <span className="absolute inset-0 flex items-center justify-center bg-background/60 text-sm font-semibold uppercase tracking-wide">
            Out of stock
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{product.brand}</p>
        <Link href={`/product/${product.id}`} className="mt-1">
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-pretty hover:text-primary">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="size-3.5 fill-chart-3 text-chart-3" />
          <span className="font-medium text-foreground">{product.rating}</span>
          <span>({product.reviews})</span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-lg font-bold">{formatPrice(product.price)}</span>
          <Button
            size="sm"
            disabled={!product.inStock}
            onClick={() => addToCart(product.id)}
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart className="size-4" />
            Add
          </Button>
        </div>
      </div>
    </div>
  )
}
