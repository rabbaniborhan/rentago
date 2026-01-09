"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar as CalendarIcon,
  Car,
  MapPin,
} from "lucide-react";
import Image from "next/image";

export default function BookingSection() {
  return (
    <section className="relative w-full max-w-6xl mx-auto py-20 px-4 flex flex-col md:flex-row items-center justify-center gap-0">
      {/* 1️⃣ BOOKING CARD */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-20 w-full md:w-137.5 bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-700"
      >
        {/* Header */}
        <div className="bg-slate-900 py-6 px-8 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1h18v18H1V1z' fill='none' stroke='cyan' stroke-width='1'/%3E%3C/svg%3E")`,
            }}
          />
          <h2 className="text-3xl font-black text-center tracking-tight text-white relative z-10">
            BOOK A CAR
          </h2>
        </div>

        {/* Form */}
        <div className="p-8 space-y-6 border-b-4 border-cyan-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pickup */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-slate-700 font-semibold">
                <MapPin size={16} className="text-cyan-500" /> Pickup
              </Label>
              <Input
                placeholder="Enter a location"
                className="rounded-full bg-slate-900 border-slate-700 focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            {/* Drop off */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-slate-700 font-semibold">
                <MapPin size={16} className="text-cyan-500" /> Drop off
              </Label>
              <Input
                placeholder="Enter a location"
                className="rounded-full bg-slate-900 border-slate-700 focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            {/* Car Type */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-slate-700 font-semibold">
                <Car size={16} className="text-cyan-500" /> Car type
              </Label>
              <Select>
                <SelectTrigger className="rounded-full bg-slate-900 border-slate-700 text-slate-600 focus:ring-2 focus:ring-cyan-500">
                  <SelectValue placeholder="Select car type" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border border-gray-700">
                  <SelectItem value="sedan">Sedan</SelectItem>
                  <SelectItem value="suv">SUV</SelectItem>
                  <SelectItem value="luxury">Luxury</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-slate-700 font-semibold">
                <CalendarIcon size={16} className="text-cyan-500" /> Date
              </Label>
              <Input
                type="date"
                className="rounded-full bg-slate-900 border-slate-700 text-slate-600 focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          </div>

          {/* CTA */}
          <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold py-6 rounded-xl flex items-center justify-center gap-2 transition-transform duration-300 hover:scale-105 shadow-lg">
            Book Now <ArrowRight size={20} />
          </Button>
        </div>
      </motion.div>

      {/* 2️⃣ IMAGE SECTION */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 w-full md:w-[600px] h-[450px] -mt-12 md:mt-0 md:-ml-20"
      >
        <div className="relative w-full h-full rounded-[40px] overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-slate-900/40 z-10" />
          <Image
            src="/booking-two-img-1.jpg"
            alt="Car showroom"
            fill
            className="object-cover"
            priority
          />
        </div>
      </motion.div>
    </section>
  );
}
