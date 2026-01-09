"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function SecondHero() {
  return (
    <section className="relative min-h-80 w-full bg-[#0b0d17] flex flex-col items-center justify-center overflow-hidden py-20">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 opacity-20">
        <Image
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=80"
          alt="Cars Hero Background"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-black text-white uppercase italic tracking-tighter"
        >
          Cars
        </motion.h1>

        <nav className="mt-4 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest">
          <Link
            href="/"
            className="text-white hover:text-cyan-500 transition-colors"
          >
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-cyan-500" />
          <span className="text-white">Cars</span>
        </nav>
      </div>
    </section>
  );
}
