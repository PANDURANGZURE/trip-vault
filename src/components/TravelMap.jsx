
"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  Line,
  ZoomableGroup,
} from "react-simple-maps";

import { geoCentroid } from "d3-geo";
import { ArrowLeft, MapPin } from "lucide-react";

const worldMap =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const indiaStates = "/maps/india-states.geojson";

const INDIA_CENTER = [80, 22];

export default function TravelMap({ trips = [] }) {
  const [selectedState, setSelectedState] = useState(null);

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
        return Number(a.routeOrder) - Number(b.routeOrder);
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

  // Show only trips belonging to the selected state
  const visibleDestinations = useMemo(() => {
    if (!selectedState) return destinations;

    return destinations.filter(
      (trip) =>
        trip.state?.toLowerCase().trim() ===
        selectedState.name.toLowerCase().trim()
    );
  }, [destinations, selectedState]);

  // Zoom into a selected state
  const handleStateClick = (geo) => {
    const properties = geo.properties || {};

    const stateName =
      properties.st_nm ||
      properties.NAME_1 ||
      properties.name ||
      properties.NAME ||
      properties.state;

    if (!stateName) return;

    const center = geoCentroid(geo);

    setSelectedState({
      name: stateName,
      center,
    });
  };

  // Zoom back to India
  const resetMap = () => {
    setSelectedState(null);
  };

  const mapCenter = selectedState
    ? selectedState.center
    : INDIA_CENTER;

  const mapZoom = selectedState ? 3.5 : 1;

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

          {/* Map header */}
          <div className="absolute top-6 left-7 right-7 flex items-center justify-between z-20">

            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-white/40">
                {selectedState ? "Selected State" : "India Travel Map"}
              </p>

              {selectedState && (
                <h3 className="text-sm mt-2 text-white font-medium">
                  {selectedState.name}
                </h3>
              )}
            </div>

            {selectedState && (
              <button
                onClick={resetMap}
                className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs text-white hover:bg-white hover:text-black transition-all"
              >
                <ArrowLeft size={14} />
                Back to India
              </button>
            )}
          </div>

          {/* Map */}
          <ComposableMap
            projection="geoMercator"
            projectionConfig={{
              scale: 650,
              center: INDIA_CENTER,
            }}
            width={900}
            height={600}
            style={{
              width: "100%",
              height: "auto",
            }}
          >
            <ZoomableGroup
              center={mapCenter}
              zoom={mapZoom}
              minZoom={1}
              maxZoom={8}
              onMoveEnd={({ coordinates, zoom }) => {
                // Keep the map controlled by the selected state.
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

              {/* Indian states */}
              <Geographies geography={indiaStates}>
                {({ geographies }) =>
                  geographies.map((geo) => {
                    const properties = geo.properties || {};

                    const stateName =
                      properties.st_nm ||
                      properties.NAME_1 ||
                      properties.name ||
                      properties.NAME ||
                      properties.state;

                    const isSelected =
                      selectedState?.name === stateName;

                    return (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        onClick={() => handleStateClick(geo)}
                        fill={
                          selectedState
                            ? isSelected
                              ? "#ffffff"
                              : "#303030"
                            : "#ffffff"
                        }
                        stroke="#777777"
                        strokeWidth={0.8}
                        style={{
                          default: {
                            outline: "none",
                            cursor: "pointer",
                          },
                          hover: {
                            fill: "#b8a58a",
                            outline: "none",
                            cursor: "pointer",
                          },
                          pressed: {
                            fill: "#b8a58a",
                            outline: "none",
                          },
                        }}
                      />
                    );
                  })
                }
              </Geographies>

              {/* Travel routes */}
              {visibleDestinations.slice(1).map((trip, index) => {
                const previous = visibleDestinations[index];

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
                  />
                );
              })}

              {/* Destination markers */}
              {visibleDestinations.map((trip, index) => (
                <Marker
                  key={trip.id}
                  coordinates={[
                    Number(trip.longitude),
                    Number(trip.latitude),
                  ]}
                >
                  <g
                    style={{
                      cursor: "pointer",
                    }}
                  >
                    <circle
                      r="13"
                      fill="#ffffff"
                      opacity="0.2"
                    />

                    <circle
                      r="7"
                      fill="#ffffff"
                      stroke="#000000"
                      strokeWidth="1.5"
                    />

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

                    <title>
                      {trip.location} - {trip.startDate}
                    </title>
                  </g>
                </Marker>
              ))}

            </ZoomableGroup>
          </ComposableMap>

          {/* Map footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 px-3">

            <div className="flex items-center gap-3 text-xs text-white/50">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />

              {visibleDestinations.length} destinations
              {selectedState ? ` in ${selectedState.name}` : " explored"}
            </div>

            <span className="text-xs tracking-widest text-white/30 uppercase">
              Memories around the world
            </span>
          </div>
        </motion.div>

        {/* Destination cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

          {visibleDestinations.map((trip, index) => (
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

              <div className="w-10 h-10 shrink-0 rounded-full bg-white text-black flex items-center justify-center text-sm font-semibold">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-medium truncate text-white">
                  {trip.location.split(",")[0]}
                </h3>

                <p className="text-xs text-white/40 mt-1 truncate">
                  {trip.state}, {trip.country}
                </p>

                <p className="text-xs text-white/30 mt-1">
                  {trip.startDate}
                </p>
              </div>
            </motion.div>
          ))}

        </div>

        {/* Empty state */}
        {visibleDestinations.length === 0 && (
          <p className="text-center text-white/40 py-5 text-sm">
            {selectedState
              ? `No trips added in ${selectedState.name} yet.`
              : "Add destination coordinates to display your travel map."}
          </p>
        )}

      </div>
    </section>
  );
}
