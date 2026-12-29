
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

const worldMap =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const indiaStates = "/maps/india-states.geojson";

export default function TravelMap({ trips = [] }) {
  const destinations = useMemo(() => {
    const validTrips = [...trips].filter(
      (trip) =>
        trip.latitude !== "" &&
        trip.longitude !== "" &&
        trip.latitude != null &&
        trip.longitude != null &&
        Number.isFinite(Number(trip.latitude)) &&
        Number.isFinite(Number(trip.longitude))
    );

    validTrips.sort((a, b) => {
      if (a.routeOrder != null && b.routeOrder != null) {
        return a.routeOrder - b.routeOrder;
      }

      return new Date(a.startDate) - new Date(b.startDate);
    });

    return validTrips.filter(
      (trip, index, array) =>
        array.findIndex(
          (item) => item.location === trip.location
        ) === index
    );
  }, [trips]);

  return (
    <section className="relative overflow-hidden bg-black text-white py-24 md:py-32">

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]">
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
          <p className="text-xs tracking-[0.35em] uppercase text-white/50">
            Exploring India & Beyond
          </p>

          <h2 className="text-4xl md:text-7xl mt-5 font-medium tracking-tight">
            Our footprints
            <span className="text-white/40">.</span>
          </h2>

          <p className="text-white/45 mt-5 max-w-md leading-7">
            Every pin marks a destination, every route connects a memory.
          </p>
        </motion.div>

        {/* Map container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1 }}
          className="relative rounded-[2rem] border border-white/15 bg-[#0a0a0a] backdrop-blur-sm p-3 md:p-8"
        >
          <div className="absolute top-6 left-7 text-[10px] tracking-[0.3em] uppercase text-white/40 z-10">
            India travel map
          </div>

          <ComposableMap
            projection="geoMercator"
            projectionConfig={{
              scale: 650,
              center: [80, 22],
            }}
            width={900}
            height={600}
            style={{
              width: "100%",
              height: "auto",
            }}
          >
            {/* World countries */}
            <Geographies geography={worldMap}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const isIndia =
                    geo.properties.name === "India";

                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={isIndia ? "#ffffff" : "#292929"}
                      stroke="#555555"
                      strokeWidth={0.7}
                      style={{
                        default: { outline: "none" },
                        hover: {
                          fill: isIndia ? "#eeeeee" : "#444444",
                          outline: "none",
                        },
                        pressed: { outline: "none" },
                      }}
                    />
                  );
                })
              }
            </Geographies>

            {/* Indian state boundaries */}
            <Geographies geography={indiaStates}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#ffffff"
                    stroke="#777777"
                    strokeWidth={0.8}
                    style={{
                      default: { outline: "none" },
                      hover: {
                        fill: "#dddddd",
                        outline: "none",
                      },
                      pressed: { outline: "none" },
                    }}
                  />
                ))
              }
            </Geographies>

            {/* Travel routes */}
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
                  stroke="#ffffff"
                  strokeWidth={2}
                  strokeLinecap="round"
                  className="travel-route"
                />
              );
            })}

            {/* Numbered destination markers */}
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
                    cursor: "pointer",
                  }}
                >
                  {/* Pulse */}
                  <circle
                    r="13"
                    fill="#ffffff"
                    opacity="0.2"
                    className="marker-pulse"
                  />

                  {/* Marker */}
                  <circle
                    r="7"
                    fill="#ffffff"
                    stroke="#000000"
                    strokeWidth="1.5"
                  />

                  {/* Number */}
                  <text
                    y="3"
                    textAnchor="middle"
                    fill="#000000"
                    fontSize="8"
                    fontWeight="bold"
                    pointerEvents="none"
                  >
                    {index + 1}
                  </text>

                  {/* Tooltip */}
                  <title>
                    {trip.location} - {trip.startDate}
                  </title>
                </g>
              </Marker>
            ))}
          </ComposableMap>

          {/* Map footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 px-3">
            <div className="flex items-center gap-3 text-xs text-white/50">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />

              {destinations.length} destinations explored
            </div>

            <span className="text-xs tracking-widest text-white/30 uppercase">
              Memories around the world
            </span>
          </div>
        </motion.div>

        {/* Destination cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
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
              className="flex items-center gap-4 border border-white/10 rounded-2xl p-5 bg-[#0a0a0a] hover:bg-[#171717] hover:border-white/30 transition-all duration-300"
            >
              {/* Number */}
              <div className="w-10 h-10 shrink-0 rounded-full bg-white text-black flex items-center justify-center text-sm font-semibold">
                {String(index + 1).padStart(2, "0")}
              </div>

              {/* Destination details */}
              <div className="min-w-0">
                <h3 className="text-sm font-medium truncate text-white">
                  {trip.location.split(",")[0]}
                </h3>

                <p className="text-xs text-white/40 mt-1 truncate">
                  {trip.location.split(",").slice(1).join(",").trim()}
                </p>

                <p className="text-xs text-white/30 mt-1">
                  {trip.startDate}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty state */}
        {destinations.length === 0 && (
          <p className="text-center text-white/40 py-5 text-sm">
            Add destination coordinates to display your travel map.
          </p>
        )}

      </div>
    </section>
  );
}
