import { ProductGrid } from "@/components/product-grid"
import { ShoppingBag } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="h-8 w-8" />
              <h1 className="text-3xl font-serif font-bold tracking-tight">Shoppify</h1>
            </div>
            <Link
              href="/admin"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Admin Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-balance font-serif text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
              Discover exceptional products
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Curated collection of premium items designed to elevate your everyday life. Quality, style, and
              functionality in perfect harmony.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h3 className="font-serif text-3xl font-bold tracking-tight">Our Products</h3>
          <p className="mt-2 text-muted-foreground">Browse our carefully selected collection</p>
        </div>
        <ProductGrid />
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Shoppify. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
