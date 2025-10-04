import { type NextRequest, NextResponse } from "next/server"
import connectDB from "@/lib/mongodb"
import Product from "@/models/Product"
import { getDemoProducts, createDemoProduct } from "@/lib/demo-data"

// GET all products
export async function GET() {
  try {
    const db = await connectDB()

    if (!db) {
      // Demo mode - return demo products
      const products = getDemoProducts()
      return NextResponse.json({ success: true, data: products })
    }

    const products = await Product.find({}).sort({ createdAt: -1 })
    return NextResponse.json({ success: true, data: products })
  } catch (error) {
    console.error("[v0] Error fetching products:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch products" }, { status: 500 })
  }
}

// POST create new product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, price, category, imageUrl, stock } = body

    // Validation
    if (!name || !description || !price || !category) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields: name, description, price, category",
        },
        { status: 400 },
      )
    }

    const db = await connectDB()

    if (!db) {
      // Demo mode - create demo product
      const newProduct = createDemoProduct({
        name,
        description,
        price: Number(price),
        category,
        imageUrl: imageUrl || "/placeholder.svg?key=syqtl",
        stock: Number(stock) || 0,
      })
      return NextResponse.json({ success: true, data: newProduct }, { status: 201 })
    }

    const product = await Product.create({
      name,
      description,
      price: Number(price),
      category,
      imageUrl: imageUrl || "/placeholder.svg?key=syqtl",
      stock: Number(stock) || 0,
    })

    return NextResponse.json({ success: true, data: product }, { status: 201 })
  } catch (error: any) {
    console.error("[v0] Error creating product:", error)
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to create product",
      },
      { status: 500 },
    )
  }
}
