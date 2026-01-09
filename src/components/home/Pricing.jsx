"use client";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { motion } from "framer-motion";
import { Car, CarTaxiFront, MoveRight } from "lucide-react";

const PRICING_PLANS = [
  {
    title: "Skyline Taxi",
    description:
      "Car service is essential for maintaining performance and longevity of vehicle. From oil changes",
    price: "10",
    icon: <CarTaxiFront className="w-8 h-8 text-slate-900" />,
    features: [
      { label: "Initial charge", value: "$06" },
      { label: "Additional Kilometre", value: "$06" },
      { label: "Per minutes stopped traffic", value: "$06" },
      { label: "Waiting Charge", value: "$06" },
    ],
  },
  {
    title: "Urban Cabs",
    description:
      "Car service is essential for maintaining performance and longevity of vehicle. From oil changes",
    price: "30",
    icon: <Car className="w-8 h-8 text-slate-900" />,
    features: [
      { label: "Initial charge", value: "$06" },
      { label: "Additional Kilometre", value: "$06" },
      { label: "Per minutes stopped traffic", value: "$06" },
      { label: "Waiting Charge", value: "$06" },
    ],
  },
  {
    title: "TurboTaxi",
    description:
      "Car service is essential for maintaining performance and longevity of vehicle. From oil changes",
    price: "50",
    icon: <CarTaxiFront className="w-8 h-8 text-slate-900" />,
    features: [
      { label: "Initial charge", value: "$06" },
      { label: "Additional Kilometre", value: "$06" },
      { label: "Per minutes stopped traffic", value: "$06" },
      { label: "Waiting Charge", value: "$06" },
    ],
  },
];

export default function PricingSection() {
  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Car className="text-cyan-500 w-6 h-6" />
            <span className="text-cyan-500 font-bold text-xs tracking-widest uppercase">
              Pricing & Plan
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight max-w-2xl mx-auto uppercase">
            Time Quick and Easy To Transportation
          </h2>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRICING_PLANS.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="h-full"
            >
              <motion.div
                className="h-full border border-slate-700 bg-slate-800 shadow-lg rounded-2xl p-4 
                transition-all duration-300 ease-out cursor-pointer relative overflow-hidden"
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  boxShadow: "0 25px 50px rgba(6, 182, 212, 0.25)",
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                }}
              >
                {/* Gradient Border Effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 opacity-0 group-hover:opacity-20"
                  initial={false}
                  transition={{ duration: 0.3 }}
                />

                {/* Glow Effect */}
                <motion.div
                  className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-2xl opacity-0 group-hover:opacity-100 blur transition duration-500"
                  initial={false}
                  transition={{ duration: 0.3 }}
                />

                <Card className="relative bg-slate-800 border-0">
                  <CardHeader className="space-y-4 relative z-10">
                    <motion.h3
                      className="text-3xl font-bold text-white"
                      whileHover={{ color: "#06b6d4" }}
                      transition={{ duration: 0.3 }}
                    >
                      {plan.title}
                    </motion.h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {plan.description}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-b pb-6 border-slate-700">
                      <div className="flex items-baseline">
                        <motion.span
                          className="text-4xl font-bold text-white"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.2 }}
                        >
                          ${plan.price}
                        </motion.span>
                        <span className="text-slate-400 text-sm ml-1">
                          /month
                        </span>
                      </div>
                      <motion.div
                        className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center 
                          shadow-lg shadow-cyan-400/30"
                        whileHover={{
                          rotate: 360,
                          scale: 1.1,
                          background:
                            "linear-gradient(135deg, #8b5cf6, #06b6d4)",
                        }}
                        transition={{ duration: 0.5, type: "spring" }}
                      >
                        {plan.icon}
                      </motion.div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4 py-6 relative z-10">
                    {plan.features.map((feature, fIndex) => (
                      <motion.div
                        key={fIndex}
                        className="flex justify-between items-center text-sm border-b border-slate-700/50 pb-2 last:border-0"
                        whileHover={{
                          x: 5,
                          borderColor: "#06b6d4",
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        <span className="text-slate-400">{feature.label}:</span>
                        <motion.span
                          className="font-bold text-white"
                          whileHover={{ color: "#06b6d4", scale: 1.05 }}
                          transition={{ duration: 0.2 }}
                        >
                          {feature.value}
                        </motion.span>
                      </motion.div>
                    ))}
                  </CardContent>

                  <CardFooter className="pt-2 relative z-10">
                    <motion.div
                      className="w-full relative overflow-hidden rounded-xl"
                      whileHover={{
                        scale: 1.05,
                        boxShadow: "0 15px 30px rgba(6, 182, 212, 0.4)",
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.button
                        className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 text-slate-900 font-bold px-8 py-6 
                               rounded-xl flex gap-2 items-center justify-center relative overflow-hidden group/btn"
                        whileHover={{
                          background:
                            "linear-gradient(45deg, #ec4899, #8b5cf6, #06b6d4)",
                        }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.4 }}
                      >
                        {/* Shine Effect */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover/btn:translate-x-full"
                          initial={false}
                          transition={{ duration: 0.7, ease: "easeInOut" }}
                        />

                        <span className="relative z-10">Rent Now</span>
                        <motion.span
                          className="relative z-10"
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <MoveRight className="w-4 h-4" />
                        </motion.span>

                        {/* Middle Round Effect */}
                        <motion.div
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 rounded-full bg-gradient-to-r from-pink-500 to-purple-600"
                          whileHover={{
                            width: "250px",
                            height: "250px",
                            opacity: 0.2,
                          }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                        />
                      </motion.button>
                    </motion.div>
                  </CardFooter>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
