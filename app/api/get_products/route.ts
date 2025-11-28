import { getProducts, getProduct } from "./actions";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (id) {
    const product = await getProduct(parseInt(id));
    return Response.json(product);
  } else {
    const products = await getProducts();
    return Response.json(products);
  }
}
