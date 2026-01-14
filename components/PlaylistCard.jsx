export default function PlaylistCard({ title, image }) {
  return (
    <div className="bg-card hover:bg-hover p-4 rounded-lg transition cursor-pointer">
      <img src={image} className="rounded mb-4" />
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-gray-400">Spotify</p>
    </div>
  );
}
