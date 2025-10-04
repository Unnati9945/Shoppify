import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

interface Product {
  _id: string
  name: string
  description: string
  price: number
  category: string
  imageUrl: string
  stock: number
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.imageUrl || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.stock === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/80">
            <Badge variant="secondary" className="text-sm">
              Out of Stock
            </Badge>
          </div>
        )}
      </div>
      <CardContent className="p-6">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 font-serif text-xl font-semibold">{product.name}</h3>
          <Badge variant="outline" className="shrink-0 text-xs">
            {product.category}
          </Badge>
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
      </CardContent>
      <CardFooter className="flex items-center justify-between border-t border-border p-6">
        <div>
          <p className="text-2xl font-bold">${product.price.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground">{product.stock} in stock</p>
        </div>
      </CardFooter>
    </Card>
  )
}
