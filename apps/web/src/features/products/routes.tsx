import type { RouteObject } from "react-router";
import { ProductsPage } from "./pages/products-page";
import type { Product } from "./components/product-grid";

export interface ProductsData {
  products: Product[];
}

function productsLoader(): ProductsData {
  return {
    products: [
      { id: 1, name: "Design System Pro", category: "Software", price: 299, stock: 50 },
      { id: 2, name: "Component Kit", category: "Software", price: 149, stock: 120 },
      { id: 3, name: "Icon Pack Premium", category: "Assets", price: 49, stock: 0 },
      { id: 4, name: "Monorepo Template", category: "Templates", price: 79, stock: 200 },
      { id: 5, name: "CI/CD Pipeline", category: "DevOps", price: 199, stock: 35 },
      { id: 6, name: "Auth Module", category: "Software", price: 129, stock: 85 },
    ],
  };
}

export const productsRoutes: RouteObject[] = [
  {
    path: "products",
    element: <ProductsPage />,
    loader: productsLoader,
  },
];
