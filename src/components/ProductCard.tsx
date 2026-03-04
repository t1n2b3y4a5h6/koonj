interface ProductType {
  id: string;
  name: string;
  price: number;
  image: string;
  createdAt: Date;
}

export default function ProductCard({
  product,
}: {
  product: ProductType;
}) {
  return (
    <div className="bg-white shadow-xl rounded-xl p-4">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-64 object-cover rounded-lg"
      />
      <h2 className="text-xl font-bold mt-4">{product.name}</h2>
      <p className="text-gray-600">${product.price}</p>
    </div>
  );
}