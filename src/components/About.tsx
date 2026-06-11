"use client";

import Image from "next/image";
import FadeUp from "@/components/ui/FadeUp";

export default function About() {
  return (
    <section
      id="about"
      className="section-padding bg-white overflow-hidden"
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <div className="relative">
              <div className="relative h-[500px] overflow-hidden rounded-[32px]">
                <Image
                  src="/images/about/about.jpg"
                  alt="Azure Haven Resort"
                  fill
                  className="object-cover transition duration-700 hover:scale-110"
                />
              </div>

              <div className="absolute -bottom-8 -right-8 rounded-3xl bg-[#D4AF37] p-8 shadow-2xl">
                <h3 className="text-4xl font-bold text-black">
                  15+
                </h3>

                <p className="mt-2 text-sm font-medium text-black">
                  Years Of Excellence
                </p>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div>
              <p className="mb-4 uppercase tracking-[4px] text-[#D4AF37]">
                About Azure Haven
              </p>

              <h2 className="text-4xl font-bold leading-tight md:text-6xl">
                Where Luxury Meets
                <span className="block text-[#D4AF37]">
                  Timeless Serenity
                </span>
              </h2>

              <p className="mt-8 text-lg leading-8 text-gray-600">
                Nestled in breathtaking surroundings, Azure Haven
                Resort & Spa offers an extraordinary escape designed
                for travelers who seek elegance, comfort, and
                unforgettable experiences.
              </p>

              <p className="mt-6 text-lg leading-8 text-gray-600">
                From luxurious suites and private villas to wellness
                retreats and world-class dining, every detail is
                thoughtfully crafted to deliver an exceptional stay.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-3xl font-bold text-[#D4AF37]">
                    120+
                  </h3>

                  <p className="mt-2 text-gray-600">
                    Premium Suites
                  </p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-[#D4AF37]">
                    10K+
                  </h3>

                  <p className="mt-2 text-gray-600">
                    Happy Guests
                  </p>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}