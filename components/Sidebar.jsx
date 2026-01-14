import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-black p-6">
      <img src="/logo.png" className="w-32 mb-10" />

      <nav className="flex flex-col gap-4 text-gray-400">
        <Link href="/" className="hover:text-white">Home</Link>
        <Link href="/explore" className="hover:text-white">Explore</Link>
        <Link href="/artists" className="hover:text-white">Artists</Link>
      </nav>
    </aside>
  );
}
