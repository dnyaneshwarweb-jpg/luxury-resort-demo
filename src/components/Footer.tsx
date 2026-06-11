"use client";

import FadeUp from "@/components/ui/FadeUp";

export default function Footer() {
  return (
    <footer className="bg-[#07101f] text-white">
      <div className="container-custom py-20">
        <FadeUp>
          <div className="grid gap-12 lg:grid-cols-4">
            <div>
              <h3 className="text-3xl font-bold">
                Azure Haven
              </h3>

              <p className="mt-2 uppercase tracking-[4px] text-[#D4AF37] text-sm">
                Resort & Spa
              </p>

              <p className="mt-6 leading-7 text-gray-400">
                Experience timeless luxury, exceptional hospitality,
                and unforgettable escapes crafted for modern travelers.
              </p>
            </div>

            <div>
              <h4 className="mb-5 text-xl font-semibold">
                Quick Links
              </h4>

              <div className="space-y-3 text-gray-400">
                <p>About</p>
                <p>Rooms</p>
                <p>Gallery</p>
                <p>Contact</p>
              </div>
            </div>

            <div>
              <h4 className="mb-5 text-xl font-semibold">
                Contact
              </h4>

              <div className="space-y-3 text-gray-400">
                <p>+91 98765 43210</p>
                <p>reservations@azurehaven.com</p>
                <p>Luxury Resort Destination</p>
              </div>
            </div>

            <div>
              <h4 className="mb-5 text-xl font-semibold">
                Experience
              </h4>

              <div className="space-y-3 text-gray-400">
                <p>Spa & Wellness</p>
                <p>Infinity Pool</p>
                <p>Fine Dining</p>
                <p>Luxury Suites</p>
              </div>
            </div>
          </div>
        </FadeUp>

        <div className="mt-16 border-t border-white/10 pt-8 text-center">
          <p className="text-gray-500">
            © 2026 Azure Haven Resort & Spa. All Rights Reserved.
          </p>

          <p className="mt-3 text-sm text-gray-500">
            Crafted with ❤️ by DnyanuX — Premium Website Solutions
          </p>
        </div>
      </div>
    </footer>
  );
}