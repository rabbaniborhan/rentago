"use client";

import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    titleTop: "YOUR BEST",
    titleMain: "CAR BOOKING",
    titleBottom: "EXPERIENCE",
    image:
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1920&q=80",
  },
  {
    titleTop: "PREMIUM",
    titleMain: "LUXURY CAR",
    titleBottom: "RENTALS",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=80",
  },
];

const textVariant = {
  hidden: { opacity: 0, y: 30 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6 },
  }),
};

export default function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((p) => (p + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slides[index].image})` }}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
        >
          <div className="absolute inset-0 bg-black/75" />
        </motion.div>
      </AnimatePresence>

      {/* CONTENT */}
      <div className="relative z-10 container mx-auto px-6 flex items-center min-h-screen">
        <div className="max-w-3xl text-white">
          <motion.p
            variants={textVariant}
            initial="hidden"
            animate="show"
            custom={0}
            className="tracking-[0.3em] text-sm text-gray-300 mb-4"
          >
            {slides[index].titleTop}
          </motion.p>

          <motion.h1
            variants={textVariant}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-bold leading-[1.05] text-[48px] sm:text-[64px] md:text-[64px]"
          >
            <span className=" text-white pr-4">
              {slides[index].titleMain.split(" ")[0]}
            </span>
            <span className=" text-primary">
              {slides[index].titleMain.split(" ")[1]}
            </span>
            <span className="block text-white">
              {slides[index].titleBottom}
            </span>
          </motion.h1>

          <motion.div
            variants={textVariant}
            initial="hidden"
            animate="show"
            custom={2}
            className="flex items-center gap-6 mt-10"
          >
            <Button className="bg-primary text-black rounded-full px-8 py-6 text-base font-semibold hover:opacity-90">
              Read More →
            </Button>

            <button className="flex items-center gap-3 text-white hover:text-primary transition">
              <span className="w-12 h-12 rounded-full border border-white/40 flex items-center justify-center">
                <Play className="w-4 h-4 fill-white" />
              </span>
              Watch Video
            </button>
          </motion.div>
        </div>
      </div>

      {/* ARROWS */}
      <button
        onClick={() => setIndex((index - 1 + slides.length) % slides.length)}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/50 hover:bg-primary transition flex items-center justify-center"
      >
        <ChevronLeft />
      </button>

      <button
        onClick={() => setIndex((index + 1) % slides.length)}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/50 hover:bg-primary transition flex items-center justify-center"
      >
        <ChevronRight />
      </button>

      {/* DOTS */}
      <div className="absolute bottom-10 w-full flex justify-center gap-3 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full ${
              i === index ? "bg-primary" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
