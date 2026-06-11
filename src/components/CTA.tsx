"use client";

import FadeUp from "@/components/ui/FadeUp";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#07101f] py-24">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-[#D4AF37] blur-3xl" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-[#D4AF37] blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <FadeUp>
          <div className="mx-auto max-w-4xl text-center text-white">
            <p className="mb-4 uppercase tracking-[4px] text-[#D4AF37]">
              Exclusive Luxury Escape
            </p>

            <h2 className="text-4xl font-bold leading-tight md:text-6xl">
              Your Dream Getaway Starts Here
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-lg text-gray-300">
              Discover world-class hospitality, breathtaking views,
              luxury accommodations, and unforgettable experiences.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <button className="rounded-full bg-[#D4AF37] px-8 py-4 font-semibold text-black transition-all duration-300 hover:scale-105">
                Book Your Stay
              </button>

              <button className="rounded-full border border-white px-8 py-4 transition-all duration-300 hover:bg-white hover:text-black">
                Contact Concierge
              </button>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}