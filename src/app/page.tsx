import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";

interface ProductType {
  id: string;
  name: string;
  price: number;
  image: string;
  createdAt: Date;
}

export default async function Home() {
  const products: ProductType[] = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
      {products.map((product: ProductType) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}