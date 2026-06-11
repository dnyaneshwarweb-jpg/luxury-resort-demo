"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">
      <Image
        src="/images/hero/hero.jpg"
        alt="Azure Haven Resort"
        fill
        priority
        className="object-cover scale-105"
      />

      <div className="absolute inset-0 bg-black/50" />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 flex h-full items-center justify-center"
      >
        <div className="container-custom text-center text-white">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="mb-5 uppercase tracking-[6px] text-[#D4AF37]"
          >
            Luxury Resort & Spa
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.4,
            }}
            className="mx-auto max-w-5xl text-5xl font-bold leading-tight md:text-7xl"
          >
            Escape Into Timeless Luxury
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.7,
            }}
            className="mx-auto mt-8 max-w-2xl text-lg text-gray-200 md:text-xl"
          >
            Experience breathtaking views, world-class hospitality,
            luxury accommodations, and unforgettable moments crafted
            for modern travelers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 1,
            }}
            className="mt-10 flex flex-col justify-center gap-4 sm:flex-row"
          >
            <button className="rounded-full bg-[#D4AF37] px-8 py-4 font-semibold text-black transition-all duration-300 hover:scale-105 hover:shadow-2xl">
              Explore Suites
            </button>

            <button className="rounded-full border border-white px-8 py-4 transition-all duration-300 hover:bg-white hover:text-black">
              Reserve Stay
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 1.2,
            }}
            className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-6"
          >
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
              <h3 className="text-3xl font-bold text-[#D4AF37]">
                120+
              </h3>

              <p className="mt-2 text-sm text-gray-300">
                Luxury Suites
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
              <h3 className="text-3xl font-bold text-[#D4AF37]">
                10K+
              </h3>

              <p className="mt-2 text-sm text-gray-300">
                Happy Guests
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
              <h3 className="text-3xl font-bold text-[#D4AF37]">
                4.9★
              </h3>

              <p className="mt-2 text-sm text-gray-300">
                Guest Rating
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white">
        <motion.div
          animate={{
            y: [0, 12, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="text-sm tracking-[3px]"
        >
          SCROLL
        </motion.div>
      </div>
    </section>
  );
}