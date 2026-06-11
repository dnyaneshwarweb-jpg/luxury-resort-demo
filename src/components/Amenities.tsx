"use client";

import Image from "next/image";
import FadeUp from "@/components/ui/FadeUp";

const amenities = [
  {
    title: "Infinity Pool",
    image: "/images/amenities/pool.jpg",
    description:
      "Relax in our breathtaking infinity pool overlooking spectacular landscapes.",
  },
  {
    title: "Spa & Wellness",
    image: "/images/amenities/spa.jpg",
    description:
      "Rejuvenate your body and mind with world-class wellness experiences.",
  },
  {
    title: "Fine Dining",
    image: "/images/amenities/restaurant.jpg",
    description:
      "Enjoy exceptional culinary experiences crafted by expert chefs.",
  },
];

export default function Amenities() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <FadeUp>
          <div className="mb-16 text-center">
            <p className="mb-4 uppercase tracking-[4px] text-[#D4AF37]">
              Resort Amenities
            </p>

            <h2 className="text-4xl font-bold md:text-6xl">
              Exceptional Experiences
            </h2>
          </div>
        </FadeUp>

        <div className="grid gap-8 lg:grid-cols-3">
          {amenities.map((item, index) => (
            <FadeUp key={item.title} delay={index * 0.15}>
              <div className="group overflow-hidden rounded-[32px] bg-[#FAF9F6] shadow-lg">
                <div className="relative h-[300px] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  <h3 className="absolute bottom-6 left-6 text-3xl font-bold text-white">
                    {item.title}
                  </h3>
                </div>

                <div className="p-8">
                  <p className="leading-7 text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}