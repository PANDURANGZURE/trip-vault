
"use client";

import { useMemo } from "react";
import {
  motion,
  useScroll,
  useSpring,
} from "framer-motion";

import {
  ArrowDown,
  ArrowRight,
  Camera,
  MapPin,
  Compass,
  Sparkles,
} from "lucide-react";

import tripsData from "@/data/trips.json";
import TripCard from "@/components/TripCard";
import TravelMap from "@/components/TravelMap";
import ScrollReveal from "@/components/ScrollReveal";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

export default function Home() {
  // Sort trips according to serialNo
  const trips = useMemo(
    () =>
      [...tripsData.trips].sort(
        (a, b) => Number(a.serialNo) - Number(b.serialNo)
      ),
    []
  );

  const totalPhotos = trips.reduce(
    (total, trip) =>
      total + (trip.gallery?.length || 0),
    0
  );

  const destinations = new Set(
    trips.map((trip) => trip.location)
  ).size;

  // Scroll progress
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const stats = [
    {
      value: trips.length,
      label: "Adventures",
      icon: Compass,
    },
    {
      value: destinations,
      label: "Destinations",
      icon: MapPin,
    },
    {
      value: totalPhotos,
      label: "Photographs",
      icon: Camera,
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f7f4] text-[#24231f]">

      {/* Scroll Progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#a18b6d] z-[100]"
        style={{
          scaleX: smoothProgress,
          transformOrigin: "0%",
        }}
      />

      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-6 md:px-16 py-7 flex items-center justify-between"
      >
        <a
          href="#"
          className="text-xl font-bold tracking-tight"
        >
          JOURNAL<span className="text-[#a18b6d]">.</span>
        </a>

        <div className="flex items-center gap-5 md:gap-7 text-sm text-neutral-500">
          <a
            href="#trips"
            className="hover:text-black transition"
          >
            Explore
          </a>

          <a
            href="#map"
            className="hover:text-black transition"
          >
            Map
          </a>

          <a
            href="#about"
            className="hover:text-black transition hidden sm:block"
          >
            About
          </a>

          <a
            href="#trips"
            className="rounded-full bg-[#24231f] text-white px-5 py-2.5 hover:bg-[#a18b6d] transition"
          >
            Memories ↗
          </a>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 pt-16 md:pt-24 pb-20">

        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Personal travel diary · 2026
          </p>

          <div className="mt-8 grid md:grid-cols-2 gap-8 md:gap-16 items-end">

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-0.06em] leading-[0.95]">
              Places I've
              <br />
              <span className="font-serif italic font-normal text-neutral-400">
                been.
              </span>
            </h1>

            <div className="md:pb-2">
              <p className="max-w-sm text-sm md:text-base text-neutral-400 leading-7">
                A collection of places, people and moments
                from the journeys I've experienced.
                Nothing fancy, just memories worth keeping.
              </p>

              <a
                href="#trips"
                className="inline-flex items-center gap-3 mt-6 text-sm border-b border-white/50 pb-2 hover:border-white transition-colors"
              >
                Browse all journeys
                <ArrowDown size={15} />
              </a>
            </div>

          </div>
        </motion.div>

        {/* Hero Photograph */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mt-14 md:mt-20"
        >
          <div className="relative overflow-hidden bg-[#111111]">

            <img
              src="/heropic.jpeg"
              alt="A peaceful mountain lake surrounded by mountains"
              className="w-full h-[300px] md:h-[520px] object-cover grayscale-[35%]"
            />

            <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8 bg-gradient-to-t from-black/60 to-transparent">
              <p className="text-[10px] tracking-[0.2em] uppercase text-white/70">
                A collection of memories
              </p>

              <p className="text-white text-lg md:text-2xl mt-2 font-serif italic">
                The best moments are lived, not planned.
              </p>
            </div>

          </div>

          {/* Image Caption */}
          <div className="flex justify-between items-center mt-4 text-[10px] md:text-xs uppercase tracking-widest text-neutral-500">
            <span>Travel journal / 001</span>
            <span>India & beyond</span>
          </div>
        </motion.div>

      </section>

      {/* Statistics */}
      {/* <section className="max-w-7xl mx-auto px-6 md:px-16 pb-24">

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-3 border-y border-neutral-200 py-9"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                variants={fadeUp}
                key={stat.label}
                className={`px-3 md:px-10 ${
                  index !== 0
                    ? "border-l border-neutral-200"
                    : ""
                }`}
              >
                <Icon
                  size={19}
                  className="text-[#a18b6d] mb-5"
                />

                <h2 className="text-3xl md:text-5xl font-medium tracking-tight">
                  {stat.value.toString().padStart(2, "0")}
                  <span className="text-[#a18b6d]">.</span>
                </h2>

                <p className="mt-2 text-[10px] md:text-sm uppercase tracking-widest text-neutral-400">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </section> */}

      {/* Travel Map */}
      <div id="map">
        <TravelMap trips={trips} />
      </div>

      {/* All Trips */}
      <section
        id="trips"
        className="max-w-7xl mx-auto px-6 md:px-16 py-28"
      >
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-5">

            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-[#a18b6d]">
                The collection
              </p>

              <h2 className="mt-4 text-4xl md:text-6xl font-medium tracking-tight">
                All journeys
                <span className="text-[#a18b6d]">.</span>
              </h2>

              <p className="mt-4 text-neutral-400">
                Every destination holds a different story.
              </p>
            </div>

            <span className="text-sm text-neutral-400">
              {trips.length} memories collected
            </span>

          </div>
        </ScrollReveal>

        {trips.length === 0 ? (
          <div className="py-24 text-center border border-dashed border-neutral-300 rounded-3xl">
            <Camera
              className="mx-auto text-neutral-400 mb-4"
              size={30}
            />

            <p className="text-neutral-500">
              Your next adventure starts here.
            </p>
          </div>
        ) : (
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.08,
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12"
          >
            {trips.map((trip) => (
              <motion.div
                key={trip.id}
                variants={fadeUp}
              >
                <TripCard trip={trip} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>

      {/* About */}
      <section
        id="about"
        className="bg-[#eae7df] py-24 px-6 md:px-16"
      >
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center">

            <p className="text-xs tracking-[0.3em] uppercase text-[#a18b6d]">
              A reminder
            </p>

            <h2 className="mt-7 text-4xl md:text-6xl font-serif italic leading-tight">
              "We travel not to escape life, but for life not to escape us."
            </h2>

            <p className="mt-7 text-neutral-500 text-sm tracking-widest uppercase">
              Made of memories, moments and miles.
            </p>

          </div>
        </ScrollReveal>
      </section>

      {/* Footer */}
      <footer className="bg-[#24231f] text-white px-6 md:px-16 py-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5">

          <h2 className="text-xl font-bold tracking-tight">
            JOURNAL<span className="text-[#a18b6d]">.</span>
          </h2>

          <p className="text-sm text-white/40">
            Made with memories ♥
          </p>

          <a
            href="#"
            className="text-sm text-white/60 hover:text-white transition flex items-center gap-2"
          >
            Back to top
            <ArrowRight size={15} />
          </a>

        </div>
      </footer>

    </main>
  );
}
