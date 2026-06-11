"use client";

import Image from "next/image";
import FadeUp from "@/components/ui/FadeUp";

const galleryImages = [
  "/images/gallery/gallery-1.jpg",
  "/images/gallery/gallery-2.jpg",
  "/images/gallery/gallery-3.jpg",
  "/images/gallery/gallery-4.jpg",
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="section-padding bg-[#FAF9F6]"
    >
      <div className="container-custom">
        <FadeUp>
          <div className="mb-16 text-center">
            <p className="mb-4 uppercase tracking-[4px] text-[#D4AF37]">
              Resort Gallery
            </p>

            <h2 className="text-4xl font-bold md:text-6xl">
              Discover The Beauty Of Azure Haven
            </h2>
          </div>
        </FadeUp>

        <div className="grid gap-6 md:grid-cols-2">
          {galleryImages.map((image, index) => (
            <FadeUp key={image} delay={index * 0.1}>
              <div className="group relative h-[320px] overflow-hidden rounded-[32px]">
                <Image
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/20 opacity-0 transition duration-500 group-hover:opacity-100" />

                <div className="absolute bottom-6 left-6 translate-y-10 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-lg font-semibold text-white">
                    Luxury Experience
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