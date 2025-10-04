// Demo data for when MongoDB is not connected
export interface DemoProduct {
  _id: string
  name: string
  description: string
  price: number
  category: string
  imageUrl: string
  stock: number
  createdAt: string
  updatedAt: string
}

const demoProducts: DemoProduct[] = [
  {
    _id: "1",
    name: "Premium Wireless Headphones",
    description:
      "High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
    price: 299.99,
    category: "Electronics",
    imageUrl: "/wireless-headphones.png",
    stock: 45,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: "2",
    name: "Organic Cotton T-Shirt",
    description: "Comfortable and sustainable organic cotton t-shirt. Available in multiple colors and sizes.",
    price: 29.99,
    category: "Clothing",
    imageUrl: "/cotton-tshirt.png",
    stock: 120,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: "3",
    name: "Stainless Steel Water Bottle",
    description: "Eco-friendly insulated water bottle that keeps drinks cold for 24 hours or hot for 12 hours.",
    price: 34.99,
    category: "Home & Kitchen",
    imageUrl: "/reusable-water-bottle.png",
    stock: 78,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: "4",
    name: "Leather Laptop Bag",
    description: "Professional leather laptop bag with multiple compartments. Fits laptops up to 15 inches.",
    price: 149.99,
    category: "Accessories",
    imageUrl: "/leather-laptop-bag.jpg",
    stock: 32,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

export const getDemoProducts = () => demoProducts

export const getDemoProductById = (id: string) => demoProducts.find((p) => p._id === id)

export const createDemoProduct = (product: Omit<DemoProduct, "_id" | "createdAt" | "updatedAt">) => {
  const newProduct: DemoProduct = {
    ...product,
    _id: String(Date.now()),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  demoProducts.push(newProduct)
  return newProduct
}

export const updateDemoProduct = (id: string, updates: Partial<DemoProduct>) => {
  const index = demoProducts.findIndex((p) => p._id === id)
  if (index === -1) return null

  demoProducts[index] = {
    ...demoProducts[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  return demoProducts[index]
}

export const deleteDemoProduct = (id: string) => {
  const index = demoProducts.findIndex((p) => p._id === id)
  if (index === -1) return false

  demoProducts.splice(index, 1)
  return true
}
