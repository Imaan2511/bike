"use client"

import { useMemo, useState } from "react"
import { Search, SlidersHorizontal } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ProductCard } from "@/components/product-card"
import { CATEGORIES, PRODUCTS, type Category } from "@/lib/products"
import { cn } from "@/lib/utils"

type SortKey = "popular" | "price-asc" | "price-desc" | "rating"

export function Catalog({
  initialCategory,
  initialQuery,
}: {
  initialCategory?: string
  initialQuery?: string
}) {
  const [query, setQuery] = useState(initialQuery ?? "")
  const [category, setCategory] = useState<string>(
    initialCategory && CATEGORIES.includes(initialCategory as Category) ? initialCategory : "All",
  )
  const [maxPrice, setMaxPrice] = useState(300)
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sort, setSort] = useState<SortKey>("popular")
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filtered = useMemo(() => {
    let items = PRODUCTS.filter((p) => {
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.fits.some((f) => f.toLowerCase().includes(q))
      const matchesCategory = category === "All" || p.category === category
      const matchesPrice = p.price <= maxPrice
      const matchesStock = !inStockOnly || p.inStock
      return matchesQuery && matchesCategory && matchesPrice && matchesStock
    })

    items = [...items].sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price
        case "price-desc":
          return b.price - a.price
        case "rating":
          return b.rating - a.rating
        default:
          return b.reviews - a.reviews
      }
    })
    return items
  }, [query, category, maxPrice, inStockOnly, sort])

  const Filters = (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="mb-3 text-sm font-semibold">Category</h3>
        <div className="flex flex-col gap-1">
          {["All", ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-md px-3 py-2 text-left text-sm transition-colors",
                category === cat ? "bg-primary text-primary-foreground" : "hover:bg-muted",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold">Max Price</h3>
          <span className="text-sm text-muted-foreground">${maxPrice}</span>
        </div>
        <input
          type="range"
          min={20}
          max={300}
          step={10}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-primary"
          aria-label="Maximum price"
        />
      </div>

      <Separator />

      <label className="flex cursor-pointer items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="size-4 accent-primary"
        />
        In stock only
      </label>
    </div>
  )

  return (
    <section id="catalog" className="mx-auto max-w-7xl px-4 py-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
        {/* Sidebar filters (desktop) */}
        <aside className="hidden lg:block">
          <h2 className="mb-4 text-lg font-bold">Filters</h2>
          {Filters}
        </aside>

        <div>
          {/* Toolbar */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search parts..."
                className="pl-9"
                aria-label="Search products"
              />
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="lg:hidden"
                onClick={() => setFiltersOpen((v) => !v)}
              >
                <SlidersHorizontal className="size-4" />
                Filters
              </Button>
              <div className="flex items-center gap-2">
                <Label htmlFor="sort" className="hidden whitespace-nowrap text-sm text-muted-foreground sm:block">
                  Sort by
                </Label>
                <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
                  <SelectTrigger id="sort" className="w-[160px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">Most popular</SelectItem>
                    <SelectItem value="price-asc">Price: low to high</SelectItem>
                    <SelectItem value="price-desc">Price: high to low</SelectItem>
                    <SelectItem value="rating">Top rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Mobile filters */}
          {filtersOpen && (
            <div className="mb-6 rounded-lg border border-border p-4 lg:hidden">{Filters}</div>
          )}

          <p className="mb-4 text-sm text-muted-foreground">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""}
            {category !== "All" && <span> in {category}</span>}
          </p>

          {filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border py-16 text-center text-muted-foreground">
              No products match your filters. Try adjusting your search.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
