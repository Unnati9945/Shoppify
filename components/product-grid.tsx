"use client"

import { useEffect, useState } from "react"
import { ProductCard } from "@/components/product-card"
import { Spinner } from "@/components/ui/spinner"
import { Alert } from "@/components/ui/alert"

interface Product {
  _id: string
  name: string
  description: string
  price: number
  category: string
  imageUrl: string
  stock: number
}

export function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/products")
      const result = await response.json()

      if (result.success) {
        setProducts(result.data)
      } else {
        setError(result.error || "Failed to load products")
      }
    } catch (err) {
      console.error("[v0] Error fetching products:", err)
      setError("Failed to load products")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Spinner className="h-8 w-8" />
      </div>
    )
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <p>{error}</p>
      </Alert>
    )
  }

  if (products.length === 0) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-border p-12 text-center">
        <p className="text-lg font-medium text-muted-foreground">No products available</p>
        <p className="text-sm text-muted-foreground">Add products from the admin dashboard to get started</p>
      </div>
    )
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  )
}
