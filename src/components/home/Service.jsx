"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Car,
  PlaneTakeoff,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

const services = [
  {
    id: "01",
    title: "Corporate car rental",
    description:
      "Tailored transport solutions for businesses, ensuring your team travels in comfort and style.",
    icon: Building2,
    active: true,
  },
  {
    id: "02",
    title: "Car rental with driver",
    description:
      "Professional chauffeur services for a stress-free journey, whether for business or leisure.",
    icon: UserCheck,
    active: false,
  },
  {
    id: "03",
    title: "Airport transfer",
    description:
      "Reliable and punctual airport pickups and drop-offs to keep your travel schedule on track.",
    icon: PlaneTakeoff,
    active: false,
  },
  {
    id: "04",
    title: "Fleet leasing",
    description:
      "Flexible long-term leasing options for businesses looking to manage their fleet efficiently.",
    icon: ShieldCheck,
    active: false,
  },
];

const ServiceSection = () => {
  return (
    <section className="py-20 px-4 bg-slate-950">
      <div className="max-w-7xl mx-auto text-center">
        {/* Header */}
        <div className="flex flex-col items-center mb-14">
          <span className="text-cyan-500 flex gap-2 items-center text-xs font-semibold tracking-widest uppercase mb-3">
            <Car />
            What we’re offering
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Services we provide <br /> for our customers
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              whileHover={{ y: -10 }}
              className="relative p-8 group rounded-2xl overflow-hidden text-left flex flex-col justify-between h-full transition-all duration-500 hover:bg-cyan-500 bg-slate-900 text-white"
            >
              {/* Content */}
              <div>
                <service.icon className="w-12 h-12 transition-all duration-500 mb-6 group-hover:text-slate-800 text-cyan-500" />

                <h3 className="text-xl font-bold mb-4 leading-snug">
                  {service.title}
                </h3>

                <p className="text-sm leading-relaxed transition-all duration-500 group-hover:text-white  text-slate-400">
                  {service.description}
                </p>
              </div>

              {/* Number Badge */}
              <div
                className="absolute top-1/2 -translate-y-1/2 right-0 px-4 py-2 rounded-l-xl font-bold text-xl group-hover:bg-slate-950 transition-all duration-500 group-hover:text-white
                    bg-cyan-500 text-slate-950"
              >
                {service.id}
              </div>

              <div className="absolute bottom-0 left-0 w-full h-1 transition-all duration-500 bg-cyan-500 group-hover:bg-slate-900" />

              {/* Subtle Geometry */}
              <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-white rotate-45 translate-x-16 translate-y-16" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
