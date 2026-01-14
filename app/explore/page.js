import PlaylistCard from "../../components/PlaylistCard";

const playlists = [
  { title: "Top Global", image: "https://picsum.photos/300?1" },
  { title: "RapCaviar", image: "https://picsum.photos/300?2" },
  { title: "Chill Hits", image: "https://picsum.photos/300?3" },
  { title: "Workout", image: "https://picsum.photos/300?4" },
  { title: "Mood Booster", image: "https://picsum.photos/300?5" },
];

export default function Explore() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Browse All</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {playlists.map((p) => (
          <PlaylistCard
            key={p.title}
            title={p.title}
            image={p.image}
          />
        ))}
      </div>
    </>
  );
}
