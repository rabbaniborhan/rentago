"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, PhoneCall } from "lucide-react";
import Image from "next/image";

const imageVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.2, duration: 0.8, ease: "easeOut" },
  }),
};

const AboutSection = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* LEFT */}
        <div className="relative h-[500px] md:h-[600px]">
          <div className="absolute top-10 left-0 w-24 h-24 grid grid-cols-4 gap-2 opacity-15">
            {[...Array(16)].map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 bg-foreground rounded-full" />
            ))}
          </div>

          {/* Main Image */}
          <motion.div
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={imageVariants}
            className="absolute top-0 right-0 w-4/5 z-20"
          >
            <div className="relative h-64 md:h-80 w-full rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2070"
                alt="Luxury Interior"
                fill
                priority
                className="object-cover"
              />
            </div>

            {/* Badge */}
            <div className="absolute -left-10 top-10 bg-primary text-primary-foreground p-6 rounded-2xl rounded-tr-none shadow-xl text-center min-w-[120px]">
              <span className="block text-4xl font-black">50</span>
              <span className="text-xs font-bold uppercase leading-tight">
                Years of <br /> Experience
              </span>
            </div>
          </motion.div>

          {/* Bottom Image */}
          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={imageVariants}
            className="absolute bottom-0 left-0 w-3/5 z-10"
          >
            <div className="relative h-64 w-full rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974"
                alt="Professional Driver"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Accent */}
          <motion.div
            className="absolute bottom-10 right-10 w-2/5 rounded-3xl overflow-hidden shadow-lg"
            initial={{ x: 0 }}
            animate={{ x: [-20, 20, -20] }} // left → right → left
            transition={{
              duration: 6,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          >
            <div className="relative h-32 w-full">
              <Image
                src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070"
                alt="Car Front"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* RIGHT */}
        <div className="flex flex-col gap-6">
          <span className="text-primary text-xs font-bold tracking-widest uppercase">
            About RENTAGO
          </span>

          <h2 className="text-4xl md:text-5xl font-black uppercase leading-tight text-foreground">
            Welcome to RENTAGO <br /> Car Booking Company
          </h2>

          <p className="text-primary font-semibold">
            Committed to providing our customers with ultimate service.
          </p>

          <p className="text-muted-foreground text-sm leading-relaxed">
            Lorem ipsum is simply dummy text of free available in market the
            printing and typesetting industry has been the industry's standard.
          </p>

          <div className="space-y-6 my-4">
            <ProgressBar label="Time Awareness" percentage={90} />
            <ProgressBar label="Driver Experience" percentage={70} />
          </div>

          {/* CTA */}
          <div className="flex flex-wrap items-center gap-8 mt-4">
            <Button className="bg-primary text-primary-foreground h-14 px-10 rounded-md font-semibold">
              Read More
              <ArrowRight className="ml-2 transition group-hover:translate-x-1" />
            </Button>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                <PhoneCall size={20} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Call Anytime</p>
                <p className="text-lg font-bold text-foreground">
                  1 (550) 250 5260
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProgressBar = ({ label, percentage }) => (
  <div>
    <div className="flex justify-between mb-2">
      <span className="font-bold uppercase text-sm text-foreground">
        {label}
      </span>
      <span className="font-bold text-foreground">{percentage}%</span>
    </div>
    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        viewport={{ once: true }}
        className="h-full bg-primary"
      />
    </div>
  </div>
);

export default AboutSection;
