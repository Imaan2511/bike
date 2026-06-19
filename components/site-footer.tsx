import Link from "next/link"
import { Wrench } from "lucide-react"

const columns = [
  {
    title: "Shop",
    links: ["Tires & Wheels", "Brakes", "Batteries", "Oils & Fluids", "Accessories"],
  },
  {
    title: "Support",
    links: ["Help center", "Track order", "Returns", "Fitment guide", "Contact us"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Wholesale", "Store locator", "Reviews"],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Wrench className="size-5" />
            </span>
            <span className="text-lg font-bold">
              Apex<span className="text-primary">Auto</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-secondary-foreground/70">
            Your trusted source for quality auto parts and accessories since 2009.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="mb-3 text-sm font-semibold">{col.title}</h3>
            <ul className="flex flex-col gap-2 text-sm text-secondary-foreground/70">
              {col.links.map((link) => (
                <li key={link}>
                  <Link href="/" className="transition-colors hover:text-primary">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-secondary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-secondary-foreground/60 sm:flex-row">
          <p>© {new Date().getFullYear()} ApexAuto Parts. All rights reserved.</p>
          <p>Demo store — prices and products are for demonstration only.</p>
        </div>
      </div>
    </footer>
  )
}
