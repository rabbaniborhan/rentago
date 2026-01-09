"use client";

import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { Car, Quote, Star } from "lucide-react";
import Image from "next/image";
import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const TESTIMONIALS = [
  {
    name: "Harry Broke",
    role: "Customer",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop",
    text: "maintaining oral health through practices such as the regular check-a ups, cleanings, and treatments for teeth and an gums.",
    rating: 5,
  },
  {
    name: "Jessica Brown",
    role: "Customer",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop",
    text: "maintaining oral health through practices such as the regular check-a ups, cleanings, and treatments for teeth and an gums.",
    rating: 5,
  },
  {
    name: "Adam Smith",
    role: "Customer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&auto=format&fit=crop",
    text: "maintaining oral health through practices such as the regular check-a ups, cleanings, and treatments for teeth and an gums.",
    rating: 5,
  },
  {
    name: "Adam Milne",
    role: "Customer",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop",
    text: "maintaining oral health through practices such as the regular check-a ups, cleanings, and treatments for teeth and an gums.",
    rating: 5,
  },
  {
    name: "Michael Lee",
    role: "Customer",
    image:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=200&h=200&auto=format&fit=crop",
    text: "excellent service quality and smooth booking process. highly recommended for daily and long trips.",
    rating: 5,
  },
  {
    name: "Sophia Turner",
    role: "Customer",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=200&h=200&auto=format&fit=crop",
    text: "professional drivers, clean cars and transparent pricing. booking experience was super easy.",
    rating: 5,
  },
  {
    name: "Daniel Carter",
    role: "Customer",
    image:
      "https://images.unsplash.com/photo-1544725176-7c40e5a2c9f9?q=80&w=200&h=200&auto=format&fit=crop",
    text: "great customer support and reliable vehicles. will definitely rent again.",
    rating: 5,
  },
];

export default function TestimonialSlider() {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  return (
    <section className="py-20 bg-slate-900 overflow-hidden">
      <div className="max-w-350 mx-auto px-6">
        <Carousel
          plugins={[plugin.current]}
          className="w-full"
          opts={{ align: "start", loop: true }}
        >
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 5 }}
                >
                  <Car className="w-5 h-5 text-cyan-500" />
                </motion.div>
                <span className="text-cyan-500 font-bold text-xs tracking-widest uppercase">
                  Our Testimonial
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white uppercase leading-tight">
                What Peoples Say <br /> About Gorent
              </h2>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 relative h-12 w-28">
              <motion.div
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <CarouselPrevious className="static translate-y-0 h-12 w-12 bg-cyan-500 hover:bg-cyan-600 text-slate-900 border-none rounded-full shadow-lg shadow-cyan-500/30" />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <CarouselNext className="static translate-y-0 h-12 w-12 bg-transparent hover:bg-slate-800 text-white border-2 border-slate-700 rounded-full hover:border-cyan-500 transition-all" />
              </motion.div>
            </div>
          </motion.div>

          <CarouselContent className="-ml-4">
            {TESTIMONIALS.map((item, index) => (
              <CarouselItem
                key={index}
                className="pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-[22%]"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{
                    y: -10,
                    scale: 1.05,
                    boxShadow: "0 25px 50px rgba(6, 182, 212, 0.2)",
                  }}
                  className="h-full"
                >
                  <Card className="border border-slate-700 bg-slate-800 shadow-sm rounded-4xl relative overflow-hidden h-full group cursor-pointer">
                    {/* Animated Background Gradient */}
                    <motion.div
                      className="absolute inset-0 bg-linear-to-br from-cyan-900/10 via-transparent to-purple-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      initial={false}
                    />

                    {/* Glow Border Effect */}
                    <motion.div
                      className="absolute -inset-0.5 bg-linear-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-4xl opacity-0 group-hover:opacity-30 blur transition duration-500"
                      initial={false}
                    />

                    <CardContent className="p-8 relative z-10">
                      {/* Quote Icon with Animation */}
                      <motion.div
                        className="absolute top-0 right-0 bg-cyan-500 p-3 rounded-bl-3xl"
                        whileHover={{
                          rotate: 180,
                          scale: 1.2,
                          backgroundColor: "#0e7490",
                        }}
                        transition={{ duration: 0.4 }}
                      >
                        <Quote className="w-6 h-6 text-slate-900 fill-slate-900" />
                      </motion.div>

                      <div className="flex items-center gap-4 mb-6">
                        {/* Profile Image with Animation */}
                        <motion.div
                          className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-cyan-500/50"
                          whileHover={{
                            scale: 1.1,
                            borderColor: "#06b6d4",
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                          <motion.div
                            className="absolute inset-0 bg-linear-to-tr from-cyan-500/20 to-transparent opacity-0 group-hover:opacity-100"
                            transition={{ duration: 0.3 }}
                          />
                        </motion.div>

                        <div>
                          <motion.h4
                            className="font-bold text-white text-lg"
                            whileHover={{ color: "#06b6d4" }}
                            transition={{ duration: 0.2 }}
                          >
                            {item.name}
                          </motion.h4>
                          <p className="text-slate-400 text-sm">{item.role}</p>
                        </div>
                      </div>

                      {/* Testimonial Text with Animation */}
                      <motion.p
                        className="text-slate-400 text-sm leading-relaxed mb-6 italic"
                        whileHover={{ color: "#cbd5e1" }}
                        transition={{ duration: 0.2 }}
                      >
                        &quot;{item.text}&quot;
                      </motion.p>

                      {/* Stars with Sequential Animation */}
                      <div className="flex gap-1">
                        {[...Array(item.rating)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                              duration: 0.3,
                              delay: i * 0.1,
                              type: "spring",
                              stiffness: 200,
                            }}
                            whileHover={{
                              scale: 1.3,
                              rotate: 360,
                              transition: { duration: 0.3 },
                            }}
                          >
                            <Star className="w-4 h-4 fill-cyan-500 text-cyan-500" />
                          </motion.div>
                        ))}
                      </div>

                      {/* Floating Elements Animation */}
                      <motion.div
                        className="absolute -bottom-4 -right-4 w-8 h-8 bg-cyan-500/20 rounded-full"
                        animate={{
                          y: [0, -10, 0],
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: index * 0.3,
                        }}
                      />
                      <motion.div
                        className="absolute -top-4 -left-4 w-6 h-6 bg-purple-500/20 rounded-full"
                        animate={{
                          y: [0, 10, 0],
                          scale: [1, 1.3, 1],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          delay: index * 0.2,
                        }}
                      />

                      {/* Hover Effect Lines */}
                      <motion.div
                        className="absolute bottom-0 left-0 w-full h-1 bg-linear-to-r from-cyan-500 via-blue-500 to-purple-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"
                        initial={false}
                      />
                    </CardContent>
                  </Card>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Animated Background Elements */}
        <motion.div
          className="absolute top-1/4 left-10 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-10 w-32 h-32 bg-purple-500/10 rounded-full blur-xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>
    </section>
  );
}
