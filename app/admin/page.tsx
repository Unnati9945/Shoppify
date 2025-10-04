import { AdminDashboard } from "@/components/admin-dashboard"
import { ShoppingBag, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="h-8 w-8" />
              <div>
                <h1 className="text-3xl font-serif font-bold tracking-tight">Shoppify Admin</h1>
                <p className="text-sm text-muted-foreground">Manage your products</p>
              </div>
            </div>
            <Link
              href="/"
              className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Store
            </Link>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AdminDashboard />
      </div>
    </div>
  )
}
