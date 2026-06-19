import Link from "next/link"
import Image from "next/image"
import { ShieldCheck, Truck, Headphones } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-secondary text-secondary-foreground">
      <div className="absolute inset-0">
        <Image src="/hero-garage.png" alt="" fill priority className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/90 to-secondary/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-foreground ring-1 ring-primary/40">
            Quality parts. Honest prices.
          </span>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-balance md:text-5xl lg:text-6xl">
            Everything your vehicle needs, in one place
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-secondary-foreground/80 md:text-lg">
            Shop tires, brakes, batteries, fluids, and accessories from trusted brands. Guaranteed fitment, fast
            shipping, and expert support.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="#catalog">Shop all parts</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-secondary-foreground/30 bg-transparent">
              <Link href="/?category=Tires+%26+Wheels">Browse tires</Link>
            </Button>
          </div>
        </div>

        <div className="mt-12 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: Truck, title: "Free shipping", text: "On orders over $99" },
            { icon: ShieldCheck, title: "Fitment guarantee", text: "Right part or refund" },
            { icon: Headphones, title: "Expert support", text: "7 days a week" },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3 rounded-lg bg-background/10 p-3 backdrop-blur">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-secondary-foreground/70">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
