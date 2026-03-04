import { prisma } from "@/lib/prisma";
import AdminForm from "@/components/AdminForm";
import ProductsList from "@/components/ProductsList";

export default async function Dashboard() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-10">
      <AdminForm />
      <ProductsList products={products} />
    </div>
  );
}