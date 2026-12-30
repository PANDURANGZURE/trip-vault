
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

  const highlights = trip.highlights || [];
  const gallery = trip.gallery || [];
  const memories = trip.memories || [];
  const tags = trip.tags || [];
  const companions = trip.companions || [];

  return (
    <main className="min-h-screen bg-[#faf9f6] text-neutral-900">

      {/* Back Navigation */}
      <nav className="max-w-6xl mx-auto px-6 py-7">
        <Link
          href="/"
          className="text-sm text-neutral-500 hover:text-black transition"
        >
          ← Back to all trips
        </Link>
      </nav>

      {/* Cover Image */}
      <section className="max-w-6xl mx-auto px-6">
        <div className="relative h-[350px] md:h-[550px] rounded-3xl overflow-hidden bg-neutral-200">

          {trip.highlightImage && (
            <img
              src={trip.highlightImage}
              alt={trip.title}
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          )}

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
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-neutral-300 px-4 py-2 text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Trip Information */}
          <aside className="bg-white border border-neutral-200 rounded-2xl p-6 h-fit">
            <h3 className="font-semibold text-lg mb-5">
              Trip Information
            </h3>

            <div className="space-y-5 text-sm">

              <div>
                <p className="text-neutral-400">Destination</p>
                <p className="mt-1">
                  {trip.location}, {trip.country}
                </p>
              </div>

              <div>
                <p className="text-neutral-400">Category</p>
                <p className="mt-1">
                  {trip.category || "Travel"}
                </p>
              </div>

              <div>
                <p className="text-neutral-400">Travelled distance</p>
                <p className="mt-1">
                  {trip.distance || "Not specified"}
                </p>
              </div>

              <div>
                <p className="text-neutral-400">Travel companions</p>
                <p className="mt-1">
                  {companions.join(", ") || "Not specified"}
                </p>
              </div>

              <div>
                <p className="text-neutral-400">Rating</p>
                <p className="mt-1">
                  {"★".repeat(
                    Math.max(0, Math.min(5, Number(trip.rating) || 0))
                  )}
                </p>
              </div>

              <div>
                <p className="text-neutral-400">Duration</p>
                <p className="mt-1">
                  {trip.duration || "Not specified"}
                </p>
              </div>

            </div>
          </aside>
        </div>
      </section>

      {/* Highlights */}
      {highlights.length > 0 && (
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
            {highlights.map((highlight, index) => {
              const image =
                typeof highlight === "string"
                  ? highlight
                  : highlight.image;

              const title =
                typeof highlight === "string"
                  ? `Highlight ${index + 1}`
                  : highlight.title || `Highlight ${index + 1}`;

              return (
                <div
                  key={index}
                  className="group overflow-hidden rounded-2xl bg-white border border-neutral-200"
                >
                  <div className="h-[260px] overflow-hidden bg-neutral-200">
                    {image && (
                      <img
                        src={image}
                        alt={title}
                        loading="lazy"
                        className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    )}
                  </div>

                  <div className="p-5">
                    <span className="text-xs text-neutral-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="text-lg font-medium mt-2">
                      {title}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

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
            {gallery.length} photographs from this journey
          </p>
        </div>

        {gallery.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">

            {gallery.map((photo, index) => {
              const image =
                typeof photo === "string"
                  ? photo
                  : photo.image;

              const caption =
                typeof photo === "string"
                  ? `Memory ${String(index + 1).padStart(2, "0")}`
                  : photo.caption ||
                    photo.title ||
                    `Memory ${index + 1}`;

              return (
                <div
                  key={
                    typeof photo === "string"
                      ? photo
                      : photo.id || index
                  }
                  className="break-inside-avoid group"
                >

                  {image && (
                    <img
                      src={image}
                      alt={caption}
                      loading="lazy"
                      className="w-full rounded-2xl object-cover transition duration-500 group-hover:brightness-90"
                    />
                  )}

                  <div className="">
                    

                    {typeof photo !== "string" && (
                      <p className="text-xs text-neutral-400 mt-1">
                        {[photo.location, photo.date]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                  </div>

                </div>
              );
            })}

          </div>
        ) : (
          <p className="text-neutral-400 text-sm">
            No photographs added yet.
          </p>
        )}
      </section>

      {/* Videos */}
      {(trip.videos || []).length > 0 && (
        <section className="max-w-6xl mx-auto px-6 pb-20">

          <div className="mb-8">
            <p className="text-xs tracking-[0.25em] uppercase text-neutral-400">
              Moving Memories
            </p>

            <h2 className="text-3xl font-semibold mt-2">
              Trip Videos
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {trip.videos.map((video, index) => {
              const videoSrc =
                typeof video === "string"
                  ? video
                  : video.src || video.url;

              return (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl bg-black"
                >
                  <video
                    src={videoSrc}
                    controls
                    preload="metadata"
                    playsInline
                    className="w-full aspect-video"
                  />
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Memories */}
      {memories.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 pb-20">

          <h2 className="text-3xl font-semibold mb-8">
            Little Memories
          </h2>

          <div className="space-y-6">
            {memories.map((memory, index) => (
              <div
                key={index}
                className="border-l-2 border-neutral-300 pl-6 py-2"
              >

                {memory.date && (
                  <p className="text-xs text-neutral-400">
                    {memory.date}
                  </p>
                )}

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

      {/* Footer */}
      <footer className="border-t border-neutral-200 py-8 text-center text-sm text-neutral-500">
        Every journey leaves a memory ♥
      </footer>

    </main>
  );
}
