import Link from "next/link";

export default function Home() {
  const cards = [
    { title: "Liked Songs", href: "/explore" },
    { title: "Daily Mix", href: "/explore" },
    { title: "Top Hits", href: "/explore" },
    { title: "Chill Vibes", href: "/explore" },
  ];

  return (
    <section>
      <h1 className="text-3xl font-bold mb-6">Good Morning</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {cards.map((c) => (
          <Link
            key={c.title}
            href={c.href}
            className="bg-card hover:bg-hover p-4 rounded-lg transition cursor-pointer"
          >
            {c.title}
          </Link>
        ))}
      </div>

      {/* SECOND SECTION LIKE SPOTIFY */}
      <h2 className="text-2xl font-bold mt-12 mb-6">
        Popular Artists
      </h2>

      <Link
        href="/artists"
        className="inline-block bg-spotify text-black px-6 py-2 rounded-full font-semibold"
      >
        View Artists
      </Link>
    </section>
  );
}
