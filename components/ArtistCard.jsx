export default function ArtistCard({ name, image }) {
  return (
    <div className="bg-card hover:bg-hover p-4 rounded-lg text-center transition">
      <img src={image} className="rounded-full mx-auto mb-4" />
      <h3 className="font-semibold">{name}</h3>
    </div>
  );
}
