"use client";

import FadeUp from "@/components/ui/FadeUp";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Luxury Traveler",
    review:
      "One of the most breathtaking resort experiences we've ever had. Exceptional hospitality and unforgettable views.",
  },
  {
    name: "Michael Brown",
    role: "Business Executive",
    review:
      "The perfect blend of luxury, comfort, and personalized service. Every detail felt world-class.",
  },
  {
    name: "Emily Davis",
    role: "Family Guest",
    review:
      "An incredible family getaway. Beautiful accommodations, amazing amenities, and outstanding staff.",
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <FadeUp>
          <div className="mb-16 text-center">
            <p className="mb-4 uppercase tracking-[4px] text-[#D4AF37]">
              Guest Stories
            </p>

            <h2 className="text-4xl font-bold md:text-6xl">
              What Our Guests Say
            </h2>
          </div>
        </FadeUp>

        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <FadeUp key={item.name} delay={index * 0.15}>
              <div className="rounded-[32px] border border-gray-200 bg-[#FAF9F6] p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <div className="mb-6 text-[#D4AF37] text-3xl">
                  ★★★★★
                </div>

                <p className="leading-8 text-gray-600">
                  "{item.review}"
                </p>

                <div className="mt-8">
                  <h3 className="font-bold text-xl">
                    {item.name}
                  </h3>

                  <p className="text-gray-500">
                    {item.role}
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