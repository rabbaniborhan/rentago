"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Car, Sparkles } from "lucide-react";

export default function InterestedRentingSection() {
  return (
    <section className="relative w-full py-16 md:py-20 bg-slate-900 overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        className="absolute -top-24 -left-24 w-96 h-96 bg-cyan-500/10 blur-3xl rounded-full"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500/10 blur-3xl rounded-full"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      {/* Floating Car Icons */}
      <motion.div
        className="absolute top-10 left-10 md:top-20 md:left-20"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Car className="w-8 h-8 text-cyan-500/30" />
      </motion.div>

      <motion.div
        className="absolute bottom-10 right-10 md:bottom-20 md:right-20"
        animate={{
          y: [0, 20, 0],
          rotate: [0, -5, 5, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        <Car className="w-10 h-10 text-purple-500/30" />
      </motion.div>

      {/* Background Image Overlay with Animation */}
      <motion.div
        className="absolute inset-0 z-0 opacity-10 grayscale pointer-events-none"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Text Content with Enhanced Animation */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              type: "spring",
              stiffness: 100,
              damping: 15,
            }}
            className="text-center md:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center justify-center md:justify-start gap-2 mb-2"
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
                <Car className="w-4 h-4 text-cyan-400" />
              </motion.div>
              <p className="text-cyan-400 font-bold uppercase tracking-widest text-sm">
                Rent Your Car
              </p>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase italic tracking-tighter leading-none"
            >
              Interested in Renting?
            </motion.h2>

            {/* Animated Underline */}
            <motion.div
              className="h-1 w-24 md:w-32 bg-gradient-to-r from-cyan-500 to-purple-500 mt-4 mx-auto md:mx-0"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            />
          </motion.div>

          {/* Action Buttons with Enhanced Animation */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              type: "spring",
              stiffness: 100,
              damping: 15,
              delay: 0.2,
            }}
            className="flex flex-wrap justify-center gap-4"
          >
            {/* Contact Us Button */}
            <motion.div
              whileHover={{
                scale: 1.05,
                y: -5,
                transition: { type: "spring", stiffness: 400, damping: 10 },
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="outline"
                className="relative overflow-hidden bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-black px-8 py-7 rounded-lg uppercase italic flex items-center gap-2 shadow-lg group/contact transition-all"
              >
                {/* Shine Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/contact:translate-x-full"
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  initial={false}
                />

                {/* Border Glow Effect */}
                <motion.div
                  className="absolute -inset-0.5 border border-cyan-500 rounded-lg opacity-0 group-hover/contact:opacity-100 blur-sm"
                  transition={{ duration: 0.3 }}
                  initial={false}
                />

                <span className="relative z-10 flex items-center gap-2">
                  Contact Us
                  <motion.span
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.span>
                </span>
              </Button>
            </motion.div>

            {/* Rent Now Button */}
            <motion.div
              whileHover={{
                scale: 1.05,
                y: -5,
                transition: { type: "spring", stiffness: 400, damping: 10 },
              }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  "0 10px 25px rgba(6, 182, 212, 0.3)",
                  "0 15px 35px rgba(6, 182, 212, 0.4)",
                  "0 10px 25px rgba(6, 182, 212, 0.3)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Button className="relative overflow-hidden bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 hover:from-cyan-600 hover:via-blue-600 hover:to-purple-600 text-slate-900 font-black px-8 py-7 rounded-lg uppercase italic flex items-center gap-2 shadow-2xl group/rent">
                {/* Animated Gradient Background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                {/* Shine Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/rent:translate-x-full"
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  initial={false}
                />

                {/* Sparkles */}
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
                  <Sparkles className="w-4 h-4 text-yellow-300 fill-yellow-300/50" />
                </motion.div>

                <motion.span
                  className="relative z-10 flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  Rent Now
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.span>
                </motion.span>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements Animation */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-4 h-4 bg-cyan-500/50 rounded-full"
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-purple-500/50 rounded-full"
        animate={{
          y: [0, 30, 0],
          x: [0, -20, 0],
          scale: [1, 1.8, 1],
          opacity: [0.2, 0.6, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
    </section>
  );
}
