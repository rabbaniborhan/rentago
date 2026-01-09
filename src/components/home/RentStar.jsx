"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, BadgeDollarSign, Car, Gauge, MapPin } from "lucide-react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const stats = [
  {
    id: 1,
    value: 1000,
    suffix: "",
    label: "Vehicle fleet",
    icon: Car,
  },
  {
    id: 2,
    value: 10,
    suffix: "M",
    label: "Miles of drive",
    icon: Gauge,
  },
  {
    id: 3,
    value: 15,
    suffix: "K",
    label: "Booking reserved",
    icon: BadgeDollarSign,
  },
  {
    id: 4,
    value: 50,
    suffix: "K",
    label: "Pickup & drop",
    icon: MapPin,
  },
];

export default function RentStatsSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section className="w-full py-20 px-4 bg-slate-900">
      {/* CTA BANNER */}
      <div className="max-w-7xl mx-auto mb-20 bg-slate-800 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden border border-slate-700">
        {/* Decorative Icon */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Car
            size={320}
            className="absolute -right-16 -bottom-16 text-cyan-500 rotate-12"
          />
        </div>

        <div className="relative z-10">
          <p className="text-cyan-400 font-medium mb-1">Rent Your Car</p>
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
            Interested in Renting?
          </h2>
        </div>

        <div className="flex items-center gap-4 relative z-10">
          <Button
            variant="outline"
            className="border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-slate-900 rounded-lg px-6 py-6 font-bold transition"
          >
            Contact Us <ArrowRight className="ml-2 h-4 w-4" />
          </Button>

          <Button className="bg-cyan-500 hover:bg-cyan-600 text-slate-900 rounded-lg px-6 py-6 font-bold shadow-lg">
            Rent Now <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* STATS GRID */}
      <div
        ref={ref}
        className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-slate-800 rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-xl h-60 border border-slate-700 hover:border-cyan-500 transition-all"
          >
            <stat.icon
              className="mb-4 text-cyan-500"
              size={42}
              strokeWidth={1.5}
            />

            <div className="text-5xl font-black mb-2 text-white">
              {inView && (
                <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} />
              )}
            </div>

            <p className="font-semibold uppercase text-xs tracking-wider text-slate-400">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
