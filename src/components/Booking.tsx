"use client";

import FadeUp from "@/components/ui/FadeUp";

export default function Booking() {
  return (
    <section className="section-padding bg-[#0F172A]">
      <div className="container-custom">
        <FadeUp>
          <div className="mb-12 text-center">
            <p className="mb-4 uppercase tracking-[4px] text-[#D4AF37]">
              Reserve Your Stay
            </p>

            <h2 className="text-4xl md:text-6xl font-bold text-white">
              Luxury Awaits You
            </h2>
          </div>
        </FadeUp>

        <FadeUp delay={0.2}>
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Form */}

            <div className="lg:col-span-2 rounded-[32px] bg-white p-8 md:p-10 shadow-2xl">
              <div className="grid gap-6 md:grid-cols-2">
                <input
                  type="date"
                  className="rounded-xl border p-4"
                />

                <input
                  type="date"
                  className="rounded-xl border p-4"
                />

                <select className="rounded-xl border p-4">
                  <option>Guests</option>
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4 Guests</option>
                </select>

                <select className="rounded-xl border p-4">
                  <option>Room Type</option>
                  <option>Deluxe Garden Room</option>
                  <option>Ocean View Suite</option>
                  <option>Family Residence</option>
                  <option>Presidential Villa</option>
                </select>
              </div>

              <button className="mt-8 w-full rounded-xl bg-[#D4AF37] py-4 font-semibold text-black transition-all duration-300 hover:scale-[1.01]">
                Check Availability
              </button>
            </div>

            {/* Summary Card */}

            <div className="rounded-[32px] bg-white/10 backdrop-blur-xl border border-white/10 p-8 text-white">
              <h3 className="text-2xl font-bold">
                Booking Preview
              </h3>

              <div className="mt-8 space-y-5">
                <div>
                  <p className="text-gray-400 text-sm">
                    Room
                  </p>

                  <p className="font-medium">
                    Ocean View Suite
                  </p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Guests
                  </p>

                  <p className="font-medium">
                    2 Adults
                  </p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Stay Duration
                  </p>

                  <p className="font-medium">
                    3 Nights
                  </p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Experience
                  </p>

                  <p className="font-medium">
                    Luxury Package
                  </p>
                </div>
              </div>

              <div className="mt-10 border-t border-white/10 pt-6">
                <p className="text-gray-400 text-sm">
                  Starting From
                </p>

                <h4 className="mt-2 text-4xl font-bold text-[#D4AF37]">
                  ₹24,999
                </h4>

                <p className="mt-2 text-sm text-gray-400">
                  Per Night
                </p>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}