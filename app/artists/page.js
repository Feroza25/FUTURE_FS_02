import ArtistCard from "../../components/ArtistCard";

const artists = [
  { name: "The Weeknd", image: "https://picsum.photos/200?6" },
  { name: "Drake", image: "https://picsum.photos/200?7" },
  { name: "Billie Eilish", image: "https://picsum.photos/200?8" },
  { name: "Arijit Singh", image: "https://picsum.photos/200?9" },
  { name: "Dua Lipa", image: "https://picsum.photos/200?10" },
];

export default function Artists() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">
        Popular Artists
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {artists.map((a) => (
          <ArtistCard
            key={a.name}
            name={a.name}
            image={a.image}
          />
        ))}
      </div>
    </>
  );
}
