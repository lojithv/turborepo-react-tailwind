import { useLoaderData } from "react-router";
import { Button } from "@repo/ui";
import { ProductGrid } from "../components/product-grid";
import type { ProductsData } from "../routes";

export function ProductsPage() {
  const { products } = useLoaderData<ProductsData>();

  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Products</h1>
          <p className="mt-1 text-gray-500">
            {products.length} products &middot; ${totalValue.toLocaleString()} total inventory value
          </p>
        </div>
        <Button>Add Product</Button>
      </div>

      <ProductGrid products={products} />
    </div>
  );
}
