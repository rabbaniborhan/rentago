"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Car,
  Compass,
  PhoneCall,
  Truck,
  Users,
  Zap,
} from "lucide-react";
import { useRef } from "react";

const CAR_TYPES = [
  { name: "Family MPV", count: "6 Cars", icon: <Users className="w-8 h-8" /> },
  { name: "Pickup", count: "7 Cars", icon: <Truck className="w-8 h-8" /> },
  { name: "Sedan", count: "9 Cars", icon: <Car className="w-8 h-8" /> },
  { name: "Sports Coupe", count: "3 Cars", icon: <Zap className="w-8 h-8" /> },
  { name: "Crossover", count: "5 Cars", icon: <Compass className="w-8 h-8" /> },
  { name: "Luxury", count: "4 Cars", icon: <Car className="w-8 h-8" /> },
  { name: "SUV", count: "8 Cars", icon: <Truck className="w-8 h-8" /> },
  { name: "Electric", count: "5 Cars", icon: <Zap className="w-8 h-8" /> },
  { name: "Convertible", count: "2 Cars", icon: <Car className="w-8 h-8" /> },
  { name: "Van", count: "4 Cars", icon: <Users className="w-8 h-8" /> },
];

export default function CarTypeCarousel() {
  const plugin = useRef(Autoplay({ delay: 2000, stopOnInteraction: false }));

  return (
    <section className="bg-slate-900 py-20 relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Top Banner */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mb-24 bg-slate-800 rounded-xl overflow-hidden min-h-[120px] flex items-center shadow-2xl group"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 w-full md:w-[55%]"
            style={{ clipPath: "polygon(0 0, 100% 0, 85% 100%, 0% 100%)" }}
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          <div className="relative z-10 w-full flex flex-col md:flex-row items-center justify-between px-8 py-6 gap-6">
            <div className="text-slate-900">
              <p className="text-xs font-bold uppercase tracking-widest mb-1 opacity-80">
                Available 24/7
              </p>
              <motion.h3
                className="text-2xl md:text-3xl font-black uppercase italic leading-none"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                Call Any Time For Booking
              </motion.h3>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <motion.div
                className="flex items-center gap-3"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  className="bg-white p-3 rounded-full shadow-lg"
                  whileHover={{
                    rotate: 360,
                    scale: 1.1,
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <PhoneCall className="w-5 h-5 text-cyan-500 fill-cyan-500/20" />
                </motion.div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-cyan-400">
                    Call Emergency
                  </p>
                  <p className="text-xl font-black text-white italic">
                    92 ( 8800 ) - 6780
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-slate-900 font-black rounded-lg px-8 py-6 uppercase italic flex gap-2 transition-all relative overflow-hidden group/btn">
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"
                    initial={false}
                  />
                  <span className="relative flex items-center gap-2">
                    Rent Now{" "}
                    <motion.span
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.span>
                  </span>
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <motion.div
              className="h-[2px] w-8 bg-cyan-500"
              initial={{ width: 0 }}
              whileInView={{ width: 32 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            />
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="text-cyan-500 font-bold text-xs uppercase tracking-widest"
            >
              Popular Car
            </motion.span>
            <motion.div
              className="h-[2px] w-8 bg-cyan-500"
              initial={{ width: 0 }}
              whileInView={{ width: 32 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            />
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter"
          >
            Most Popular Cartypes
          </motion.h2>
        </motion.div>

        {/* Carousel */}
        <Carousel
          opts={{ align: "start", loop: true }}
          plugins={[plugin.current]}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {CAR_TYPES.map((car, index) => (
              <CarouselItem
                key={index}
                className="pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/5"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 50 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{
                    y: -15,
                    scale: 1.05,
                    transition: { type: "spring", stiffness: 300, damping: 20 },
                  }}
                  className="h-full"
                >
                  <Card className="bg-slate-800/60 border border-slate-700 group cursor-pointer overflow-hidden relative h-full">
                    {/* Gradient Glow Effect */}
                    <motion.div
                      className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-lg opacity-0 group-hover:opacity-100 blur transition duration-500"
                      initial={false}
                    />

                    {/* Inner Gradient Overlay */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-transparent to-purple-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      initial={false}
                    />

                    <CardContent className="p-8 flex flex-col items-center justify-center text-center relative z-10">
                      {/* Icon Container */}
                      <motion.div
                        className="text-cyan-500 mb-4 p-4 rounded-full bg-slate-900/50 group-hover:bg-cyan-500/10 transition-colors duration-300"
                        whileHover={{
                          rotate: 360,
                          scale: 1.2,
                          backgroundColor: "rgba(6, 182, 212, 0.2)",
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        <motion.div
                          whileHover={{
                            scale: 1.3,
                            rotate: [0, 10, -10, 0],
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          {car.icon}
                        </motion.div>
                      </motion.div>

                      {/* Name */}
                      <motion.h4
                        className="text-lg font-black text-white uppercase italic mb-1"
                        whileHover={{
                          color: "#06b6d4",
                          scale: 1.1,
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        {car.name}
                      </motion.h4>

                      {/* Count */}
                      <motion.p
                        className="text-sm text-slate-400 font-bold"
                        whileHover={{
                          color: "#f1f5f9",
                          scale: 1.05,
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        {car.count}
                      </motion.p>

                      {/* Floating Particles */}
                      <motion.div
                        className="absolute top-2 right-2 w-2 h-2 bg-cyan-500 rounded-full"
                        animate={{
                          y: [0, -10, 0],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.2,
                        }}
                      />
                      <motion.div
                        className="absolute bottom-2 left-2 w-3 h-3 bg-purple-500 rounded-full"
                        animate={{
                          y: [0, 10, 0],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: index * 0.3,
                        }}
                      />

                      {/* Bottom Line Effect */}
                      <motion.div
                        className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"
                        initial={false}
                      />
                    </CardContent>
                  </Card>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="hidden md:flex justify-center gap-4 mt-8">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <CarouselPrevious className="static translate-y-0 bg-cyan-500 hover:bg-cyan-600 text-slate-900 border-none rounded-full w-12 h-12" />
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <CarouselNext className="static translate-y-0 bg-transparent hover:bg-slate-800 text-white border-2 border-slate-700 hover:border-cyan-500 rounded-full w-12 h-12" />
            </motion.div>
          </div>
        </Carousel>

        {/* Side Text Decoration */}
        <motion.div
          className="absolute top-1/2 -left-4 transform -rotate-90 origin-left hidden lg:block"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <span className="text-cyan-500/20 font-black text-6xl uppercase italic tracking-widest">
            Car Types
          </span>
        </motion.div>
      </div>
    </section>
  );
}
