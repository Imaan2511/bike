import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { ProductDetail } from "@/components/product-detail"
import { getProduct, PRODUCTS } from "@/lib/products"

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const product = getProduct(id)
  if (!product) return { title: "Product not found" }
  return {
    title: `${product.name} — ApexAuto Parts`,
    description: product.shortDescription,
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = getProduct(id)
  if (!product) notFound()

  return <ProductDetail product={product} />
}
