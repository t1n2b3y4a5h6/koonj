"use client";

export default function AdminForm() {
  async function handleSubmit(e: any) {
    e.preventDefault();
    const formData = new FormData(e.target);

    await fetch("/api/products", {
      method: "POST",
      body: formData,
    });

    location.reload();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-100 p-6 rounded-xl"
    >
      <input name="name" placeholder="Name" required className="block mb-3 p-2 w-full" />
      <input name="price" placeholder="Price" required className="block mb-3 p-2 w-full" />
      <input name="image" type="file" required className="block mb-3" />
      <button className="bg-black text-white px-4 py-2">
        Add Product
      </button>
    </form>
  );
}