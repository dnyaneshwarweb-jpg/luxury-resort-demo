"use client";

import FadeUp from "@/components/ui/FadeUp";

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-padding bg-[#FAF9F6]"
    >
      <div className="container-custom">
        <FadeUp>
          <div className="mb-16 text-center">
            <p className="mb-4 uppercase tracking-[4px] text-[#D4AF37]">
              Get In Touch
            </p>

            <h2 className="text-4xl font-bold md:text-6xl">
              Plan Your Perfect Escape
            </h2>
          </div>
        </FadeUp>

        <div className="grid gap-8 lg:grid-cols-2">
          <FadeUp>
            <div className="rounded-[32px] bg-white p-10 shadow-xl">
              <h3 className="mb-8 text-2xl font-bold">
                Send An Inquiry
              </h3>

              <div className="space-y-5">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full rounded-xl border p-4"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-xl border p-4"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full rounded-xl border p-4"
                />

                <textarea
                  rows={5}
                  placeholder="Tell us about your stay..."
                  className="w-full rounded-xl border p-4"
                />

                <button className="w-full rounded-xl bg-[#D4AF37] py-4 font-semibold text-black transition-all duration-300 hover:scale-[1.01]">
                  Send Inquiry
                </button>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="rounded-[32px] bg-[#07101f] p-10 text-white">
              <h3 className="text-2xl font-bold">
                Resort Information
              </h3>

              <div className="mt-10 space-y-8">
                <div>
                  <p className="text-sm text-gray-400">
                    Reservations
                  </p>

                  <p className="mt-2 text-lg">
                    +91 98765 43210
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-400">
                    Email
                  </p>

                  <p className="mt-2 text-lg">
                    reservations@azurehaven.com
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-400">
                    Location
                  </p>

                  <p className="mt-2 text-lg">
                    Luxury Resort Destination
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-400">
                    Concierge Service
                  </p>

                  <p className="mt-2 text-lg">
                    Available 24/7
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