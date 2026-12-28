
"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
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

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13 },
  },
};

export default function Home() {
  const trips = useMemo(
    () =>
      [...tripsData.trips].sort(
        (a, b) => new Date(b.startDate) - new Date(a.startDate)
      ),
    []
  );

  const totalPhotos = trips.reduce(
    (total, trip) => total + (trip.gallery?.length || 0),
    0
  );

  const destinations = new Set(
    trips.map((trip) => trip.location)
  ).size;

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

      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-6 md:px-16 py-7 flex items-center justify-between"
      >
        <a href="#" className="text-xl font-bold tracking-tight">
          JOURNAL<span className="text-[#a18b6d]">.</span>
        </a>

        <div className="flex items-center gap-7 text-sm text-neutral-500">
          <a href="#trips" className="hover:text-black transition">
            Explore
          </a>
          <a href="#about" className="hover:text-black transition">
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

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 pt-20 md:pt-28 pb-20">

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-3 text-xs tracking-[0.3em] uppercase text-[#a18b6d]"
          >
            <span className="w-8 h-px bg-[#a18b6d]" />
            The Journey Journal
            <Sparkles size={14} />
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-8 text-[clamp(3.5rem,9vw,8rem)] leading-[0.95] tracking-[-0.065em] font-medium"
          >
            Life is made of
            <br />
            <span className="font-serif italic text-[#a18b6d] font-normal">
              little journeys.
            </span>
          </motion.h1>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col md:flex-row md:items-end justify-between gap-8"
          >
            <p className="max-w-md text-neutral-500 leading-8 text-base md:text-lg">
              A visual diary of places explored, roads travelled,
              people met and moments that deserve to live forever.
            </p>

            <a
              href="#trips"
              className="group flex items-center gap-4 text-sm font-medium"
            >
              Explore memories
              <span className="w-11 h-11 rounded-full border border-neutral-300 flex items-center justify-center group-hover:bg-[#24231f] group-hover:text-white group-hover:border-[#24231f] transition duration-300">
                <ArrowDown size={17} />
              </span>
            </a>
          </motion.div>
        </motion.div>

        {/* Decorative visual */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="mt-20 relative"
        >
          <div className="h-[250px] md:h-[430px] rounded-[2rem] overflow-hidden relative bg-[#d9d2c6]">
            <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent z-10" />

            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[2000ms] hover:scale-105"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=2000&q=85')",
              }}
            />

            <div className="absolute bottom-8 left-8 md:bottom-14 md:left-14 z-20 text-white">
              <p className="text-xs tracking-[0.3em] uppercase text-white/70">
                Collect moments, not things
              </p>
              <h2 className="mt-3 text-3xl md:text-5xl font-serif italic">
                Somewhere, beyond.
              </h2>
            </div>

            <div className="absolute right-8 bottom-10 z-20 hidden md:flex items-center gap-3 text-white text-xs tracking-widest">
              <span className="w-10 h-px bg-white/60" />
              THE WORLD IS YOURS
            </div>
          </div>
        </motion.div>
      </section>

      {/* Statistics */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 pb-24">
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
                  index !== 0 ? "border-l border-neutral-200" : ""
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
      </section>

      {/* Trips */}
      <section
        id="trips"
        className="max-w-7xl mx-auto px-6 md:px-16 pb-32"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-5"
        >
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-[#a18b6d]">
              The collection
            </p>

            <h2 className="mt-4 text-4xl md:text-6xl font-medium tracking-tight">
              All journeys<span className="text-[#a18b6d]">.</span>
            </h2>

            <p className="mt-4 text-neutral-400">
              Every destination holds a different story.
            </p>
          </div>

          <span className="text-sm text-neutral-400">
            {trips.length} memories collected
          </span>
        </motion.div>

        {trips.length === 0 ? (
          <div className="py-24 text-center border border-dashed border-neutral-300 rounded-3xl">
            <Camera className="mx-auto text-neutral-400 mb-4" size={30} />
            <p className="text-neutral-500">
              Your next adventure starts here.
            </p>
          </div>
        ) : (
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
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
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-[#a18b6d]">
            A reminder
          </p>

          <h2 className="mt-7 text-4xl md:text-6xl font-serif italic leading-tight">
            "We travel not to escape life, but for life not to escape us."
          </h2>

          <p className="mt-7 text-neutral-500 text-sm tracking-widest uppercase">
            Made of memories, moments and miles.
          </p>
        </motion.div>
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
            Back to top <ArrowRight size={15} />
          </a>
        </div>
      </footer>

    </main>
  );
}
