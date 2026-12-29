
import tripsData from "@/data/trips.json";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return tripsData.trips.map((trip) => ({
    id: trip.id,
  }));
}

export default async function TripDetails({ params }) {
  const { id } = await params;

  const trip = tripsData.trips.find(
    (item) => item.id === id
  );

  if (!trip) notFound();

  return (
    <main className="min-h-screen bg-[#faf9f6] text-neutral-900">

      {/* Back Navigation */}
      <nav className="max-w-6xl mx-auto px-6 py-7">
        <Link
          href="/"
          className="text-sm text-neutral-500 hover:text-black"
        >
          ← Back to all trips
        </Link>
      </nav>

      {/* Cover Image */}
      <section className="max-w-6xl mx-auto px-6">
        <div className="relative h-[350px] md:h-[550px] rounded-3xl overflow-hidden">
          <img
            src={trip.highlightImage}
            alt={trip.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          <div className="absolute bottom-8 left-7 md:left-12 text-white">
            <p className="text-sm uppercase tracking-widest">
              {trip.location}, {trip.state}
            </p>

            <h1 className="text-4xl md:text-6xl font-semibold mt-3">
              {trip.title}
            </h1>

            <p className="mt-3 text-sm text-white/80">
              {trip.startDate} — {trip.endDate}
            </p>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-10">

          <div className="md:col-span-2">
            <p className="text-xs tracking-[0.25em] uppercase text-neutral-400">
              The Story
            </p>

            <h2 className="text-3xl font-semibold mt-3">
              A journey to remember.
            </h2>

            <p className="text-neutral-600 leading-8 mt-5">
              {trip.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-6">
              {trip.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-neutral-300 px-4 py-2 text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <aside className="bg-white border border-neutral-200 rounded-2xl p-6 h-fit">
            <h3 className="font-semibold text-lg mb-5">
              Trip Information
            </h3>

            <div className="space-y-5 text-sm">
              <div>
                <p className="text-neutral-400">Destination</p>
                <p className="mt-1">{trip.location}, {trip.country}</p>
              </div>

              <div>
                <p className="text-neutral-400">Category</p>
                <p className="mt-1">{trip.category}</p>
              </div>

              <div>
                <p className="text-neutral-400">Travelled distance</p>
                <p className="mt-1">{trip.distance}</p>
              </div>

              <div>
                <p className="text-neutral-400">Travel companions</p>
                <p className="mt-1">
                  {trip.companions.join(", ")}
                </p>
              </div>

              <div>
                <p className="text-neutral-400">Rating</p>
                <p className="mt-1">{"★".repeat(trip.rating)}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Highlights */}
      {/* Highlights */}
<section className="max-w-6xl mx-auto px-6 pb-14">
  <div className="mb-8">
    <p className="text-xs tracking-[0.25em] uppercase text-neutral-400">
      Best Moments
    </p>

    <h2 className="text-3xl font-semibold mt-2">
      Trip Highlights
    </h2>
  </div>

  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {trip.highlights.map((highlight, index) => (
      <div
        key={index}
        className="group overflow-hidden rounded-2xl bg-white border border-neutral-200"
      >
        <div className="h-[260px] overflow-hidden">
          <img
            src={highlight.image}
            alt={highlight.title}
            loading="lazy"
            className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
          />
        </div>

        <div className="p-5">
          <span className="text-xs text-neutral-400">
            0{index + 1}
          </span>

          <h3 className="text-lg font-medium mt-2">
            {highlight.title}
          </h3>
        </div>
      </div>
    ))}
  </div>
</section>

      {/* Photo Gallery */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="mb-8">
          <p className="text-xs tracking-[0.25em] uppercase text-neutral-400">
            Captured Moments
          </p>

          <h2 className="text-3xl font-semibold mt-2">
            Photo Gallery
          </h2>

          <p className="text-sm text-neutral-500 mt-2">
            {trip.gallery.length} photographs from this journey
          </p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {trip.gallery.map((photo) => (
            <div
              key={photo.id}
              className="break-inside-avoid group"
            >
              <img
                src={photo.image}
                alt={photo.caption}
                loading="lazy"
                className="w-full rounded-2xl object-cover transition duration-500 group-hover:brightness-90"
              />

              <div className="py-3">
                <p className="font-medium">{photo.caption}</p>
                <p className="text-xs text-neutral-400 mt-1">
                  {photo.location} · {photo.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Memories */}
      {trip.memories.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 pb-20">
          <h2 className="text-3xl font-semibold mb-8">
            Little Memories
          </h2>

          <div className="space-y-6">
            {trip.memories.map((memory, index) => (
              <div
                key={index}
                className="border-l-2 border-neutral-300 pl-6 py-2"
              >
                <p className="text-xs text-neutral-400">
                  {memory.date}
                </p>
                <h3 className="text-xl font-semibold mt-2">
                  {memory.title}
                </h3>
                <p className="text-neutral-500 mt-2 leading-7">
                  {memory.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="border-t border-neutral-200 py-8 text-center text-sm text-neutral-500">
        Every journey leaves a memory ♥
      </footer>

    </main>
  );
}
