"use client";

import Image from "next/image";
import FadeUp from "@/components/ui/FadeUp";

export default function Experiences() {
  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <div>
              <p className="mb-4 uppercase tracking-[4px] text-[#D4AF37]">
                Signature Experiences
              </p>

              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                More Than A Stay,
                <span className="block text-[#D4AF37]">
                  An Unforgettable Journey
                </span>
              </h2>

              <p className="mt-8 text-lg leading-8 text-gray-600">
                From romantic escapes and wellness retreats to family
                vacations and destination celebrations, every experience
                is crafted to create lasting memories.
              </p>

              <div className="mt-10 space-y-6">
                <div className="rounded-2xl border border-gray-200 p-6">
                  <h3 className="font-bold text-xl">
                    Romantic Getaways
                  </h3>
                </div>

                <div className="rounded-2xl border border-gray-200 p-6">
                  <h3 className="font-bold text-xl">
                    Family Retreats
                  </h3>
                </div>

                <div className="rounded-2xl border border-gray-200 p-6">
                  <h3 className="font-bold text-xl">
                    Destination Celebrations
                  </h3>
                </div>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="relative h-[600px] overflow-hidden rounded-[32px]">
              <Image
                src="/images/gallery/gallery-1.jpg"
                alt="Luxury Experience"
                fill
                className="object-cover"
              />
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}