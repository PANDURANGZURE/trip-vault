
import Link from "next/link";

export default function TripCard({ trip }) {
  return (
    <Link
      href={`/trips/${trip.id}`}
      className="group block overflow-hidden rounded-2xl bg-white border border-neutral-200 hover:shadow-xl transition duration-500"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={trip.coverImage}
          alt={trip.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <span className="absolute top-4 left-4 rounded-full bg-black/50 px-3 py-1 text-xs text-white backdrop-blur-md">
          {trip.category}
        </span>

        {trip.isFavorite && (
          <span className="absolute top-4 right-4 text-white text-xl">
            ♥
          </span>
        )}
      </div>

      <div className="p-5">
        <p className="text-xs uppercase tracking-widest text-neutral-500">
          {trip.location}, {trip.state}
        </p>

        <h2 className="mt-2 text-xl font-semibold text-neutral-900">
          {trip.title}
        </h2>

        <p className="mt-2 text-sm text-neutral-500 line-clamp-2">
          {trip.description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t pt-4">
          <span className="text-xs text-neutral-500">
            {trip.startDate} — {trip.endDate}
          </span>

          <span className="text-sm font-medium group-hover:translate-x-1 transition">
            Explore →
          </span>
        </div>
      </div>
    </Link>
  );
}
