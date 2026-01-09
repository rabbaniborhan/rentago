import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-slate-900 pt-20 pb-10 overflow-hidden text-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <Image
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7"
          alt="Car background"
          fill
          className="object-cover"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <Image
              src="/rentago_logo-removebg-preview.png"
              alt="Rentago Logo"
              width={300} // width in pixels
              height={100} // height in pixels
              priority
            />

            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Car Is Where Early Adopters And Innovation Seekers Find Lively
              Imaginative Tech.
            </p>

            {/* Newsletter */}
            <div className="relative flex items-center max-w-sm">
              <Input
                type="email"
                placeholder="Your Email"
                className="bg-slate-800/50 border-slate-700 rounded-full py-6 pl-6 pr-14 focus:ring-cyan-500 focus:border-cyan-500 text-white"
              />
              <Button
                size="icon"
                className="absolute right-1.5 bg-cyan-500 hover:bg-cyan-400 rounded-full w-10 h-10 transition-transform active:scale-90"
              >
                <ArrowRight className="w-5 h-5 text-slate-900" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-black uppercase italic mb-8 tracking-tighter">
              Quick Links
            </h3>
            <ul className="space-y-4 text-slate-400 text-sm font-medium">
              {[
                "About Us",
                "Our Services",
                "Our Drivers",
                "Our Blog",
                "Contact Us",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="hover:text-cyan-500 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-black uppercase italic mb-8 tracking-tighter">
              Services
            </h3>
            <ul className="space-y-4 text-slate-400 text-sm font-medium">
              {[
                "Your Reliable Ride",
                "Express Shuttle",
                "Travel In Style",
                "Rental List",
                "Dash Transport",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="hover:text-cyan-500 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-black uppercase italic mb-8 tracking-tighter">
              Contact Us
            </h3>
            <ul className="space-y-6">
              {[
                {
                  icon: MapPin,
                  text: "4140 Parker Rd. Allentown, New Mexico 31134",
                },
                { icon: Phone, text: "(219) 555-0114" },
                { icon: Mail, text: "gorent@gmail.com" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-4 group">
                  <div className="mt-1 bg-slate-800 p-2 rounded-full text-cyan-500 group-hover:bg-cyan-500 group-hover:text-slate-900 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-slate-400 text-sm">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-500 text-xs font-medium">
            © 2026 Gorent By <span className="text-cyan-500">Webstall</span>.
            All Rights Reserved.
          </p>

          <div className="flex items-center gap-8 text-xs font-medium text-slate-500">
            <Link href="#" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Chat */}
      <div className="fixed bottom-16 left-10 z-50">
        <Button
          size="icon"
          className="w-12 h-12 bg-cyan-500 hover:bg-cyan-400 rounded-lg shadow-2xl"
        >
          <MessageCircle className="w-6 h-6 text-slate-900" />
        </Button>
      </div>

      {/* Back to Top Label */}
    </footer>
  );
}
