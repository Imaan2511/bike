export type Category =
  | "Tires & Wheels"
  | "Brakes"
  | "Batteries"
  | "Oils & Fluids"
  | "Lighting"
  | "Filters"
  | "Accessories"

export type Product = {
  id: string
  name: string
  brand: string
  category: Category
  price: number
  rating: number
  reviews: number
  image: string
  inStock: boolean
  badge?: "Best Seller" | "New" | "Sale"
  shortDescription: string
  description: string
  specs: { label: string; value: string }[]
  fits: string[]
}

export const CATEGORIES: Category[] = [
  "Tires & Wheels",
  "Brakes",
  "Batteries",
  "Oils & Fluids",
  "Lighting",
  "Filters",
  "Accessories",
]

export const PRODUCTS: Product[] = [
  {
    id: "all-season-tire-r18",
    name: "GripMax All-Season Performance Tire 225/45 R18",
    brand: "GripMax",
    category: "Tires & Wheels",
    price: 142.99,
    rating: 4.7,
    reviews: 318,
    image: "/products/tire.png",
    inStock: true,
    badge: "Best Seller",
    shortDescription: "Quiet, long-lasting all-season grip for sedans and crossovers.",
    description:
      "Engineered for confident handling in wet and dry conditions, the GripMax All-Season tire features an optimized tread pattern that reduces road noise while maximizing traction. A reinforced sidewall improves cornering stability and tread life.",
    specs: [
      { label: "Size", value: "225/45 R18" },
      { label: "Load Index", value: "95W" },
      { label: "Tread Depth", value: "10/32 in" },
      { label: "Warranty", value: "60,000 mi" },
    ],
    fits: ["Toyota Camry", "Honda Accord", "Mazda 3", "VW Golf"],
  },
  {
    id: "performance-brake-kit",
    name: "StopTech Drilled Brake Rotor & Caliper Kit",
    brand: "StopTech",
    category: "Brakes",
    price: 289.0,
    rating: 4.8,
    reviews: 142,
    image: "/products/brake.png",
    inStock: true,
    badge: "New",
    shortDescription: "Drilled rotors and red calipers for stronger, cooler braking.",
    description:
      "Upgrade your stopping power with cross-drilled rotors that dissipate heat faster and resist brake fade. The kit includes premium calipers and ceramic pads for smooth, low-dust performance.",
    specs: [
      { label: "Rotor Type", value: "Cross-drilled" },
      { label: "Diameter", value: "320 mm" },
      { label: "Pad Material", value: "Ceramic" },
      { label: "Includes", value: "2 rotors, 2 calipers, pads" },
    ],
    fits: ["BMW 3 Series", "Audi A4", "Subaru WRX"],
  },
  {
    id: "agm-car-battery",
    name: "VoltCore AGM Car Battery 60Ah",
    brand: "VoltCore",
    category: "Batteries",
    price: 169.5,
    rating: 4.6,
    reviews: 207,
    image: "/products/battery.png",
    inStock: true,
    shortDescription: "Maintenance-free AGM battery with strong cold-cranking power.",
    description:
      "A sealed AGM battery delivering reliable starts in extreme temperatures. Ideal for vehicles with start-stop systems and high electrical demand. Spill-proof and vibration resistant.",
    specs: [
      { label: "Capacity", value: "60 Ah" },
      { label: "CCA", value: "680 A" },
      { label: "Type", value: "AGM Sealed" },
      { label: "Warranty", value: "4 years" },
    ],
    fits: ["Most sedans", "SUVs", "Start-stop vehicles"],
  },
  {
    id: "full-synthetic-oil-5w30",
    name: "PureFlow Full Synthetic Motor Oil 5W-30 (5L)",
    brand: "PureFlow",
    category: "Oils & Fluids",
    price: 38.99,
    rating: 4.9,
    reviews: 512,
    image: "/products/oil.png",
    inStock: true,
    badge: "Best Seller",
    shortDescription: "Advanced synthetic protection for up to 10,000 miles.",
    description:
      "Full synthetic formula that keeps engines clean, reduces wear, and performs in extreme temperatures. Meets and exceeds major manufacturer specifications.",
    specs: [
      { label: "Viscosity", value: "5W-30" },
      { label: "Volume", value: "5 Liters" },
      { label: "Type", value: "Full Synthetic" },
      { label: "Change Interval", value: "Up to 10,000 mi" },
    ],
    fits: ["Most gasoline engines"],
  },
  {
    id: "premium-wiper-blades",
    name: "ClearView Premium Wiper Blades (Pair)",
    brand: "ClearView",
    category: "Accessories",
    price: 24.95,
    rating: 4.5,
    reviews: 389,
    image: "/products/wiper.png",
    inStock: true,
    shortDescription: "Streak-free all-weather silicone wiper blades.",
    description:
      "Aerodynamic beam blades that maintain even contact for a streak-free wipe. The silicone edge resists cracking in heat and cold for longer life.",
    specs: [
      { label: "Length", value: "22 in + 20 in" },
      { label: "Material", value: "Silicone" },
      { label: "Fit", value: "Universal J-hook" },
      { label: "Pack", value: "Pair" },
    ],
    fits: ["Most vehicles with J-hook arms"],
  },
  {
    id: "led-headlight-kit",
    name: "LumaBeam LED Headlight Conversion Kit H11",
    brand: "LumaBeam",
    category: "Lighting",
    price: 79.99,
    rating: 4.4,
    reviews: 176,
    image: "/products/headlight.png",
    inStock: true,
    badge: "Sale",
    shortDescription: "6000K bright white LED upgrade with easy plug-and-play install.",
    description:
      "Replace dim halogen bulbs with crisp 6000K LED light for better night visibility. Built-in cooling fan and canbus-ready driver ensure long, flicker-free performance.",
    specs: [
      { label: "Bulb Size", value: "H11" },
      { label: "Color Temp", value: "6000K" },
      { label: "Lumens", value: "12,000 lm/pair" },
      { label: "Lifespan", value: "30,000 hrs" },
    ],
    fits: ["Vehicles using H11 bulbs"],
  },
  {
    id: "all-weather-floor-mats",
    name: "TrailGuard All-Weather Floor Mats (Set of 4)",
    brand: "TrailGuard",
    category: "Accessories",
    price: 89.0,
    rating: 4.7,
    reviews: 254,
    image: "/products/floormat.png",
    inStock: false,
    shortDescription: "Heavy-duty rubber mats that trap mud, water, and snow.",
    description:
      "Custom-contoured rubber mats with deep channels to contain spills and debris. Anti-slip backing keeps mats firmly in place and they wipe clean in seconds.",
    specs: [
      { label: "Material", value: "Rubber TPE" },
      { label: "Set", value: "4 pieces" },
      { label: "Color", value: "Black" },
      { label: "Fit", value: "Universal trim-to-fit" },
    ],
    fits: ["Most sedans, SUVs, trucks"],
  },
  {
    id: "engine-air-filter",
    name: "AeroFlow Engine Air Filter",
    brand: "AeroFlow",
    category: "Filters",
    price: 21.49,
    rating: 4.6,
    reviews: 198,
    image: "/products/airfilter.png",
    inStock: true,
    shortDescription: "High-flow filtration for better airflow and efficiency.",
    description:
      "Multi-layer media captures dust and contaminants while improving airflow to the engine. A direct OE replacement that installs in minutes.",
    specs: [
      { label: "Type", value: "Panel filter" },
      { label: "Media", value: "Multi-layer" },
      { label: "Fit", value: "OE replacement" },
      { label: "Service Life", value: "12,000 mi" },
    ],
    fits: ["Check by vehicle make/model"],
  },
]

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id)
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value)
}
