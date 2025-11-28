import type { Product } from "@/app/api/db";
import { Suspense } from "react";
import Loading from "./loading";
import ProductCard from "./product-card";

async function ProductList() {
  const products = await fetch("http://localhost:3000/api/get_products");
  const productsData = await products.json();
  return (
    <div className="flex flex-wrap gap-4 w-full p-2 justify-center">
      {productsData.map((product: Product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default function Products() {
  return (
    <div className="flex w-5xl flex-col items-center p-10">
      <Suspense fallback={<Loading />}>
        <ProductList />
      </Suspense>
    </div>
  );
}
