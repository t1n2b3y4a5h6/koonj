import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center shadow-lg">
      <h1 className="text-2xl font-bold tracking-wider">KOONJ</h1>
      <div className="space-x-6">
        <Link href="/">Home</Link>
        <Link href="/admin/login">Admin</Link>
      </div>
    </nav>
  );
}