import { Card, CardHeader, CardTitle, CardContent } from "@repo/ui";
import { cn } from "@repo/utils";

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
}

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <Card key={product.id} className="flex flex-col justify-between">
          <CardHeader>
            <div className="flex items-start justify-between">
              <CardTitle>{product.name}</CardTitle>
              <span className="text-lg font-bold text-primary-700">
                ${product.price}
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                {product.category}
              </span>
              <span
                className={cn(
                  "text-xs font-medium",
                  product.stock > 20
                    ? "text-green-600"
                    : product.stock > 0
                      ? "text-amber-600"
                      : "text-red-600",
                )}
              >
                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
