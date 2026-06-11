"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-black/40 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between py-5">
          <div>
            <h2 className="text-2xl font-bold text-white md:text-3xl">
              Azure Haven
            </h2>

            <p className="text-xs uppercase tracking-[4px] text-[#D4AF37]">
              Resort & Spa
            </p>
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-white">
            <a href="#about">About</a>
            <a href="#rooms">Rooms</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </nav>

          <button className="hidden md:block rounded-full bg-[#D4AF37] px-6 py-3 font-semibold text-black transition-all duration-300 hover:scale-105">
            Book Now
          </button>

          <button
            onClick={() => setOpen(!open)}
            className="text-white lg:hidden"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-black/95 backdrop-blur-xl lg:hidden">
          <div className="container-custom flex flex-col py-6">
            <a
              href="#about"
              onClick={closeMenu}
              className="py-4 text-white"
            >
              About
            </a>

            <a
              href="#rooms"
              onClick={closeMenu}
              className="py-4 text-white"
            >
              Rooms
            </a>

            <a
              href="#gallery"
              onClick={closeMenu}
              className="py-4 text-white"
            >
              Gallery
            </a>

            <a
              href="#contact"
              onClick={closeMenu}
              className="py-4 text-white"
            >
              Contact
            </a>

            <button className="mt-4 rounded-full bg-[#D4AF37] px-6 py-3 font-semibold text-black">
              Book Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}