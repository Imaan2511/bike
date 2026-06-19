import { Hero } from "@/components/hero"
import { Catalog } from "@/components/catalog"

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>
}) {
  const { category, q } = await searchParams

  return (
    <>
      <Hero />
      <Catalog initialCategory={category} initialQuery={q} />
    </>
  )
}
