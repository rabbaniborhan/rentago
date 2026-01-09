"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { Car, Sparkles } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const FAQS = [
  {
    id: "item-1",
    q: "How old do I need to be to rent a car?",
    a: "You must be at least 21 years old to rent a car with us. Drivers aged 21-24 may be subject to a young driver surcharge.",
  },
  {
    id: "item-2",
    q: "What documents do I need to rent a car?",
    a: "You need a valid driver's license, a credit card in your name, and a form of ID (passport or national ID). International drivers must present an International Driving Permit along with their local license.",
  },
  {
    id: "item-3",
    q: "What types of vehicles are available for rent?",
    a: "We offer a wide range including sedans, SUVs, luxury cars, sports cars, family vans, and electric vehicles. All our cars are 2020 models or newer with full maintenance.",
  },
  {
    id: "item-4",
    q: "Can I rent a car with a debit card?",
    a: "Yes, we accept major debit cards. However, a security deposit hold will be placed on your account which will be released after the vehicle is returned in good condition.",
  },
  {
    id: "item-5",
    q: "What is your fuel policy?",
    a: "We operate on a 'full-to-full' policy. The car is provided with a full tank and should be returned full. There are fuel stations conveniently located near our rental locations.",
  },
];

export function FAQSection() {
  const [hoveredAccordion, setHoveredAccordion] = useState(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        className="absolute -left-20 top-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <motion.div
        className="absolute -right-20 bottom-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
          delay: 5,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Image Section with Enhanced Animation */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{
            duration: 0.8,
            type: "spring",
            stiffness: 100,
            damping: 20,
          }}
          className="relative"
        >
          {/* Floating Car Image Container */}
          <motion.div
            className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-slate-800 aspect-[4/5] md:aspect-square lg:aspect-[4/5]"
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{
              scale: 1.02,
              borderColor: "#06b6d4",
              transition: { duration: 0.3 },
            }}
          >
            {/* Updated Image URL */}
            <Image
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
              alt="Luxury car rental service"
              fill
              className={`object-cover transition-all duration-700 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
              onLoad={() => setImageLoaded(true)}
            />

            {/* Loading Placeholder */}
            {!imageLoaded && (
              <div className="absolute inset-0 bg-slate-800 animate-pulse" />
            )}

            {/* Image Overlay Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-cyan-900/30 via-transparent to-transparent"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 0.5 }}
              transition={{ duration: 0.3 }}
            />

            {/* Floating Particles */}
            <motion.div
              className="absolute top-4 left-4 w-4 h-4 bg-cyan-500 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 0.5,
              }}
            />
            <motion.div
              className="absolute bottom-4 right-4 w-3 h-3 bg-purple-500 rounded-full"
              animate={{
                scale: [1, 2, 1],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: 1,
              }}
            />
          </motion.div>

          {/* Experience Badge with Enhanced Animation */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.6,
              type: "spring",
              stiffness: 200,
              damping: 15,
            }}
            whileHover={{
              scale: 1.1,
              rotate: [0, 5, -5, 0],
              transition: { duration: 0.5 },
            }}
            className="absolute bottom-10 -right-4 md:-right-8 bg-gradient-to-br from-cyan-500 to-blue-500 p-8 rounded-2xl shadow-2xl text-center min-w-[180px] z-10 cursor-pointer"
          >
            {/* Sparkles Animation */}
            <motion.div
              className="absolute -top-2 -right-2"
              animate={{
                rotate: 360,
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <Sparkles className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            </motion.div>

            <motion.h3
              className="text-6xl font-black text-slate-900 leading-none"
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            >
              55
            </motion.h3>
            <p className="text-xs font-bold uppercase text-slate-900 mt-2 tracking-widest leading-tight">
              Year of <br /> experience
            </p>

            {/* Animated Border */}
            <motion.div
              className="absolute -inset-1 border-2 border-cyan-500 rounded-2xl opacity-0 hover:opacity-100"
              animate={{
                borderColor: ["#06b6d4", "#8b5cf6", "#06b6d4"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            />
          </motion.div>
        </motion.div>

        {/* Right FAQ Section with Enhanced Animations */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{
            duration: 0.8,
            delay: 0.3,
            type: "spring",
            stiffness: 100,
            damping: 20,
          }}
        >
          {/* Header with Animation */}
          <motion.div
            className="flex items-center gap-3 mb-4"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3,
              }}
            >
              <Car className="text-cyan-500 w-5 h-5" />
            </motion.div>
            <span className="text-cyan-500 font-bold text-xs uppercase tracking-widest">
              Our FAQs
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-5xl font-black text-white uppercase italic tracking-tighter mb-10 leading-[1.1]"
          >
            Frequently Asking Any <br /> Question
          </motion.h2>

          <Accordion type="single" collapsible className="space-y-4">
            {FAQS.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 200,
                }}
                onMouseEnter={() => setHoveredAccordion(faq.id)}
                onMouseLeave={() => setHoveredAccordion(null)}
              >
                <AccordionItem
                  value={faq.id}
                  className="border border-slate-700 rounded-xl px-6 bg-slate-800/50 backdrop-blur-sm data-[state=open]:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all overflow-hidden group"
                >
                  {/* Background Glow Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100"
                    initial={false}
                    transition={{ duration: 0.3 }}
                  />

                  <AccordionTrigger className="hover:no-underline py-6 group/trigger relative z-10">
                    <motion.span
                      className="text-lg font-bold text-slate-200 text-left group-data-[state=open]:text-cyan-400 transition-colors flex items-center gap-3"
                      whileHover={{ color: "#06b6d4" }}
                      transition={{ duration: 0.2 }}
                    >
                      {/* Animated Dot */}
                      <motion.span
                        className="w-2 h-2 bg-cyan-500 rounded-full"
                        animate={{
                          scale: hoveredAccordion === faq.id ? [1, 1.5, 1] : 1,
                        }}
                        transition={{ duration: 0.3 }}
                      />
                      {faq.q}
                    </motion.span>
                  </AccordionTrigger>

                  <AccordionContent className="text-slate-300 leading-relaxed pb-6 relative z-10">
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.3 }}
                    >
                      {faq.a}
                    </motion.div>
                  </AccordionContent>

                  {/* Bottom Line Animation */}
                  <motion.div
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                  />
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
