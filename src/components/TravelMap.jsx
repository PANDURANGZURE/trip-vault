
"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  Line,
} from "react-simple-maps";

const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export default function TravelMap({ trips = [] }) {
  const destinations = useMemo(() => {
    const sorted = [...trips]
      .filter(
        (trip) =>
          Number.isFinite(Number(trip.latitude)) &&
          Number.isFinite(Number(trip.longitude))
      )
      .sort(
        (a, b) =>
          new Date(a.startDate) - new Date(b.startDate)
      );

    // Keep one marker per unique location.
    return sorted.filter(
      (trip, index, array) =>
        array.findIndex(
          (item) =>
            item.location === trip.location
        ) === index
    );
  }, [trips]);

  return (
    <section className="relative overflow-hidden bg-[#24231f] text-white py-24 md:py-32">

      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.08]">
        <div className="absolute w-[500px] h-[500px] rounded-full border border-white left-[-200px] top-[-200px]" />
        <div className="absolute w-[700px] h-[700px] rounded-full border border-white left-[-300px] top-[-300px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <p className="text-xs tracking-[0.35em] uppercase text-[#c2a780]">
            The world we explored
          </p>

          <h2 className="text-4xl md:text-7xl mt-5 font-medium tracking-tight">
            Our footprints<span className="text-[#c2a780]">.</span>
          </h2>

          <p className="text-white/45 mt-5 max-w-md leading-7">
            Every pin marks a place, every route
            connects a memory.
          </p>
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.1 }}
          className="relative rounded-[2rem] border border-white/10 bg-white/[0.035] backdrop-blur-sm p-3 md:p-8"
        >
          <div className="absolute top-6 left-7 text-[10px] tracking-[0.3em] uppercase text-white/30">
            Interactive travel map
          </div>

          <ComposableMap
            projection="geoMercator"
            projectionConfig={{
              scale: 125,
              center: [10, 15],
            }}
            width={900}
            height={480}
            style={{
              width: "100%",
              height: "auto",
            }}
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#77766c"
                    stroke="#34342f"
                    strokeWidth={0.6}
                    style={{
                      outline: "none",
                    }}
                  />
                ))
              }
            </Geographies>

            {/* Animated connecting routes */}
            {destinations.slice(1).map((trip, index) => {
              const previous = destinations[index];

              return (
                <Line
                  key={`route-${trip.id}`}
                  from={[
                    Number(previous.longitude),
                    Number(previous.latitude),
                  ]}
                  to={[
                    Number(trip.longitude),
                    Number(trip.latitude),
                  ]}
                  stroke="#d4ad79"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  className="travel-route"
                />
              );
            })}

            {/* Destination pins */}
            {destinations.map((trip, index) => (
              <Marker
                key={trip.id}
                coordinates={[
                  Number(trip.longitude),
                  Number(trip.latitude),
                ]}
              >
                <g
                  className="map-marker"
                  style={{
                    animationDelay: `${index * 0.25}s`,
                  }}
                >
                  <circle
                    r="12"
                    fill="#d4ad79"
                    opacity="0.18"
                    className="marker-pulse"
                  />

                  <circle
                    r="5"
                    fill="#d4ad79"
                    stroke="#fff"
                    strokeWidth="1.5"
                  />

                  <text
                    y="-14"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="10"
                    fontWeight="500"
                    style={{
                      paintOrder: "stroke",
                      stroke: "#24231f",
                      strokeWidth: 3,
                    }}
                  >
                    {trip.location.split(",")[0]}
                  </text>
                </g>
              </Marker>
            ))}
          </ComposableMap>

          {/* Map footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 px-3">
            <div className="flex items-center gap-3 text-xs text-white/50">
              <span className="w-2 h-2 rounded-full bg-[#d4ad79] animate-pulse" />
              {destinations.length} destinations discovered
            </div>

            <span className="text-xs tracking-widest text-white/30 uppercase">
              Memories around the world
            </span>
          </div>
        </motion.div>

        {/* Destination list */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {destinations.map((trip, index) => (
            <motion.div
              key={trip.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              className="border-t border-white/15 pt-5"
            >
              <p className="text-xs text-[#c2a780]">
                0{index + 1}
              </p>

              <h3 className="mt-2 text-sm md:text-base">
                {trip.location}
              </h3>

              <p className="mt-1 text-xs text-white/35">
                {trip.startDate}
              </p>
            </motion.div>
          ))}
        </div>

        {destinations.length === 0 && (
          <p className="text-center text-white/40 py-5 text-sm">
            Add destination coordinates to display your travel map.
          </p>
        )}

      </div>
    </section>
  );
}
