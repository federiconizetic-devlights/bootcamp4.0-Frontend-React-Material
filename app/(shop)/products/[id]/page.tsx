import { Suspense } from "react";
import Loading from "./loading";
import Image from "next/image";

export async function Product({ id }: { id: string }) {
  const product = await fetch(
    `http://localhost:3000/api/get_products?id=${id}`
  );
  const productData = await product.json();
  return (
    <div className="flex gap-4 w-5xl justify-center">
      <Image
        src={productData.image}
        alt={productData.title}
        width={400}
        height={400}
      />
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">{productData.title}</h2>
        <p>{productData.description}</p>
        <p className="text-xl font-bold">${productData.price}</p>
      </div>
    </div>
  );
}

export default async function ShopItem({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="flex w-5xl flex-col p-10">
      <Suspense fallback={<Loading />}>
        <Product id={id} />
      </Suspense>
    </div>
  );
}
