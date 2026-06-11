"use client";

import FadeUp from "@/components/ui/FadeUp";

const stats = [
  {
    value: "10K+",
    label: "Happy Guests",
  },
  {
    value: "120+",
    label: "Luxury Suites",
  },
  {
    value: "15+",
    label: "Years Excellence",
  },
  {
    value: "4.9★",
    label: "Guest Rating",
  },
];

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-[#0F172A] py-24">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-[#D4AF37] blur-3xl" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-[#D4AF37] blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <FadeUp>
          <div className="mb-16 text-center">
            <p className="mb-4 uppercase tracking-[4px] text-[#D4AF37]">
              Our Legacy
            </p>

            <h2 className="text-4xl font-bold text-white md:text-5xl">
              Trusted By Travelers Worldwide
            </h2>
          </div>
        </FadeUp>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <FadeUp key={stat.label} delay={index * 0.15}>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:bg-white/10">
                <h3 className="text-5xl font-bold text-[#D4AF37]">
                  {stat.value}
                </h3>

                <p className="mt-4 text-gray-300">
                  {stat.label}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}