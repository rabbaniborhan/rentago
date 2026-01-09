"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

const CONTACT_INFO = [
  {
    icon: <Phone className="w-6 h-6" />,
    title: "Contact Us",
    detail: "55 827 057 5405",
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: "Mail Us",
    detail: "example@gmail.com",
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: "Our Office Location",
    detail: "12 Green Road 05 New York",
  },
];

export default function ContactSection() {
  return (
    <section className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4">
        {/* --- Top: Contact Info Cards --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {CONTACT_INFO.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-900 p-10 rounded-[32px] flex flex-col items-center text-center group hover:bg-slate-800 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500 border border-slate-800"
            >
              <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center text-slate-900 mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-cyan-500/30">
                {item.icon}
              </div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] mb-2">
                {item.title}
              </p>
              <h3 className="text-lg font-bold text-white tracking-tight">
                {item.detail}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* --- Bottom: Get A Free Quote (Map & Form) --- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-slate-900 rounded-[48px] overflow-hidden p-6 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center border border-slate-800"
        >
          {/* Left: Map */}
          <div className="relative h-[450px] w-full rounded-[32px] overflow-hidden border-8 border-slate-800/40">
            {" "}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.123!2d-118.8!3d34.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDA2JzAwLjAiTiAxMTjCsDQ4JzAwLjAiVw!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale contrast-125 brightness-75 transition-all duration-700 hover:grayscale-0"
            />{" "}
          </div>

          {/* Right: Form */}
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white uppercase">
              Get A Free Quote
            </h2>

            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  placeholder="Your name"
                  className="bg-slate-800 border-slate-700 text-white py-4 px-6 focus:border-cyan-500 focus:ring-cyan-500 rounded-2xl placeholder:text-slate-500"
                />
                <Input
                  placeholder="Your Email"
                  className="bg-slate-800 border-slate-700 text-white py-4 px-6 focus:border-cyan-500 focus:ring-cyan-500 rounded-2xl placeholder:text-slate-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  placeholder="Mobile"
                  className="bg-slate-800 border-slate-700 text-white py-4 px-6 focus:border-cyan-500 focus:ring-cyan-500 rounded-2xl placeholder:text-slate-500"
                />
                <Input
                  placeholder="Company"
                  className="bg-slate-800 border-slate-700 text-white py-4 px-6 focus:border-cyan-500 focus:ring-cyan-500 rounded-2xl placeholder:text-slate-500"
                />
              </div>

              <Textarea
                placeholder="Message"
                className="bg-slate-800 border-slate-700 text-white p-6 min-h-[140px] focus:border-cyan-500 focus:ring-cyan-500 rounded-2xl placeholder:text-slate-500"
              />

              <Button className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold px-8 py-4 rounded-2xl uppercase text-base flex gap-3 transition-all duration-300 shadow-xl shadow-cyan-500/20">
                Send A Message <ArrowRight className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
