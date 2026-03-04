"use client";

import { useRouter } from "next/navigation";

interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
}

export default function ProductsList({
  products,
}: {
  products: Product[];
}) {
  const router = useRouter();

  async function handleDelete(id: string) {
    await fetch(`/api/products/${id}`, {
      method: "DELETE",
    });

    router.refresh(); // production-safe reload
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
      {products.map((p) => (
        <div key={p.id} className="border p-4 rounded-lg shadow">
          <img
            src={p.image}
            className="h-40 w-full object-cover rounded"
          />
          <h3 className="font-semibold mt-2">{p.name}</h3>
          <p className="text-gray-500">${p.price}</p>

          <button
            onClick={() => handleDelete(p.id)}
            className="bg-red-600 text-white px-3 py-1 mt-2 rounded"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}