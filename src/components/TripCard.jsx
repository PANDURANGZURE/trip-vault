
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  CalendarDays,
} from "lucide-react";

import Link from "next/link";

export default function TripCard({ trip }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35 }}
      className="group"
    >
      <Link href={`/trips/${trip.id}`}>
        <div className="relative h-[380px] overflow-hidden rounded-2xl bg-neutral-200">

          <motion.img
            src={trip.coverImage}
            alt={trip.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.7 }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

          <span className="absolute top-5 left-5 text-xs text-white bg-white/20 backdrop-blur-md px-4 py-2 rounded-full">
            {trip.category || "Adventure"}
          </span>

          <div className="absolute bottom-6 left-6 right-6 text-white">

            <div className="flex items-center gap-2 text-xs text-white/75 mb-3">
              <MapPin size={13} />
              {trip.location}
            </div>

            <div className="flex items-end justify-between">
              <div>
                <h3 className="text-2xl font-medium">
                  {trip.title}
                </h3>

                <p className="mt-2 flex items-center gap-2 text-xs text-white/70">
                  <CalendarDays size={13} />
                  {trip.startDate}
                </p>
              </div>

              <span className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center group-hover:bg-[#a18b6d] group-hover:text-white transition">
                <ArrowUpRight size={19} />
              </span>
            </div>

          </div>
        </div>
      </Link>
    </motion.div>
  );
}
