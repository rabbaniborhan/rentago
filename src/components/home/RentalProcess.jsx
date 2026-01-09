"use client";

import { motion } from "framer-motion";
import { ArrowRight, Car, CarFront, MapPin, UserCheck } from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Choose A Car",
    description:
      "Browse our extensive fleet and select the perfect vehicle for your journey.",
    icon: Car,
    bgImage:
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=2070",
  },
  {
    id: "02",
    title: "Come In Contact",
    description:
      "Quickly verify your details and get instant confirmation for your booking.",
    icon: UserCheck,
    bgImage:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070",
  },
  {
    id: "03",
    title: "Pick-Up Locations",
    description:
      "Find the nearest pickup point from our multiple city-wide locations.",
    icon: MapPin,
    bgImage:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070",
  },
  {
    id: "04",
    title: "Enjoy Driving",
    description:
      "Hit the road with confidence and enjoy a premium driving experience.",
    icon: CarFront,
    bgImage:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1966",
  },
];

export default function RentalProcess() {
  return (
    <section className="relative py-28 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* ===== Header ===== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <Car />
            <span className="text-cyan-500 text-xs font-bold tracking-widest uppercase">
              How it works
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            Our Rental <span className="text-cyan-500">Process</span>
          </h2>
        </motion.div>

        {/* ===== Cards Grid ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
                duration: 0.6,
                ease: "easeOut",
              }}
              className="group relative h-[420px] rounded-[2rem] overflow-hidden bg-slate-950 p-8 flex flex-col justify-end shadow-xl shadow-cyan-900/10"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center opacity-25 group-hover:scale-110 transition-transform duration-[1600ms] ease-out"
                style={{ backgroundImage: `url(${step.bgImage})` }}
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/85 to-cyan-900/10" />

              {/* Content */}
              <div className="relative z-10">
                {/* Icon Row */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-cyan-500 flex items-center justify-center text-slate-950 shadow-[0_0_30px_rgba(6,182,212,0.45)] group-hover:-translate-y-1 transition-all">
                    <step.icon size={30} strokeWidth={2.5} />
                  </div>

                  <div className="flex-1">
                    <div className="h-[2px] w-full bg-cyan-500/20 relative">
                      <ArrowRight
                        className="absolute -right-1 -top-[7px] text-cyan-500/50"
                        size={16}
                      />
                    </div>
                  </div>

                  <span
                    className="text-5xl font-black text-transparent opacity-20 select-none"
                    style={{ WebkitTextStroke: "1px #06b6d4" }}
                  >
                    {step.id}
                  </span>
                </div>

                <h3 className="text-white text-xl font-bold mb-3 uppercase tracking-wide group-hover:text-cyan-400 transition-colors">
                  {step.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed font-medium">
                  {step.description}
                </p>
              </div>

              {/* Hover Bar */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-cyan-500 group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
