
import tripsData from "@/data/trips.json";
import TripCard from "@/components/TripCard";

export default function Home() {
  const trips = [...tripsData.trips].sort(
    (a, b) =>
      new Date(b.startDate) - new Date(a.startDate)
  );

  const totalPhotos = trips.reduce(
    (total, trip) => total + trip.gallery.length,
    0
  );

  return (
    <main className="min-h-screen bg-[#faf9f6] text-neutral-900">

      {/* Hero */}
      <section className="px-6 md:px-16 pt-24 pb-16 max-w-7xl mx-auto">
        <p className="text-sm tracking-[0.3em] uppercase text-neutral-500">
          The Journey Journal
        </p>

        <h1 className="mt-5 text-5xl md:text-7xl font-semibold tracking-tight">
          Every trip has
          <br />
          <span className="text-neutral-400 italic">
            a story to tell.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-neutral-500 leading-7">
          A collection of places, people, photographs and
          little moments that deserve to be remembered forever.
        </p>

        <a
          href="#trips"
          className="inline-block mt-8 bg-neutral-900 text-white px-7 py-3 rounded-full text-sm hover:bg-neutral-700 transition"
        >
          Explore memories ↓
        </a>
      </section>

      {/* Statistics */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 pb-16">
        <div className="grid grid-cols-3 gap-4 border-y border-neutral-200 py-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold">
              {trips.length}
            </h2>
            <p className="text-xs md:text-sm text-neutral-500 mt-2">
              Adventures
            </p>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-semibold">
              {new Set(trips.map(t => t.location)).size}
            </h2>
            <p className="text-xs md:text-sm text-neutral-500 mt-2">
              Destinations
            </p>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-semibold">
              {totalPhotos}
            </h2>
            <p className="text-xs md:text-sm text-neutral-500 mt-2">
              Photographs
            </p>
          </div>
        </div>
      </section>

      {/* All trips */}
      <section
        id="trips"
        className="max-w-7xl mx-auto px-6 md:px-16 pb-24"
      >
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-neutral-500">
              Memories Collection
            </p>

            <h2 className="text-3xl md:text-4xl font-semibold mt-2">
              All Journeys
            </h2>
          </div>

          <span className="text-sm text-neutral-500">
            {trips.length} trips
          </span>
        </div>

        {trips.length === 0 ? (
          <p className="text-neutral-500">No trips added yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {trips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        )}
      </section>

      <footer className="border-t border-neutral-200 py-8 text-center text-sm text-neutral-500">
        Made with memories ♥
      </footer>
    </main>
  );
}
