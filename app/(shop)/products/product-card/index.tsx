"use client";

import { Product } from "@/app/api/db";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  return (
    <div
      className="flex flex-col gap-2 w-[280px] p-3 bg-blue-100 rounded-md text-slate-800 cursor-pointer hover:shadow-lg transition-all duration-300 hover:shadow-emerald-500"
      onClick={() => router.push(`/products/${product.id}`)}
    >
      <Image src={product.image} alt={product.title} width={400} height={400} />
      <h2 className="text-lg font-bold">{product.title}</h2>
      <p>{product.description}</p>
      <p className="text-xl font-bold">${product.price}</p>
    </div>
  );
}
