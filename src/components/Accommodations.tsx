"use client";

import Image from "next/image";
import FadeUp from "@/components/ui/FadeUp";

const rooms = [
  {
    title: "Deluxe Garden Room",
    image: "/images/rooms/room-1.jpg",
    guests: "2 Guests",
    size: "45 m²",
  },
  {
    title: "Ocean View Suite",
    image: "/images/rooms/room-2.jpg",
    guests: "3 Guests",
    size: "65 m²",
  },
  {
    title: "Family Residence",
    image: "/images/rooms/room-3.jpg",
    guests: "5 Guests",
    size: "90 m²",
  },
  {
    title: "Presidential Villa",
    image: "/images/rooms/room-4.jpg",
    guests: "8 Guests",
    size: "180 m²",
  },
];

export default function Accommodations() {
  return (
    <section
      id="rooms"
      className="section-padding bg-[#FAF9F6]"
    >
      <div className="container-custom">
        <FadeUp>
          <div className="mb-16 text-center">
            <p className="mb-4 uppercase tracking-[4px] text-[#D4AF37]">
              Luxury Accommodations
            </p>

            <h2 className="text-4xl font-bold md:text-6xl">
              Signature Suites & Villas
            </h2>
          </div>
        </FadeUp>

        <div className="grid gap-8 md:grid-cols-2">
          {rooms.map((room, index) => (
            <FadeUp key={room.title} delay={index * 0.15}>
              <div className="group overflow-hidden rounded-[32px] bg-white shadow-xl">
                <div className="relative h-[340px] overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-3xl font-bold">
                      {room.title}
                    </h3>
                  </div>
                </div>

                <div className="p-8">
                  <div className="mb-6 flex items-center gap-6 text-gray-600">
                    <span>{room.guests}</span>
                    <span>•</span>
                    <span>{room.size}</span>
                  </div>

                  <p className="leading-7 text-gray-600">
                    Experience refined comfort, elegant interiors,
                    and breathtaking surroundings crafted for an
                    unforgettable luxury stay.
                  </p>

                  <button className="mt-8 rounded-full bg-[#D4AF37] px-6 py-3 font-semibold text-black transition-all duration-300 hover:scale-105">
                    View Details
                  </button>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}