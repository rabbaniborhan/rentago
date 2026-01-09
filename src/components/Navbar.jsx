"use client";

import { Button } from "@/components/ui/button";
import { CalendarCheck, Menu, User, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Cars", href: "/cars" },
  { name: "About", href: "/about" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-slate-800/90 backdrop-blur-sm border-b border-slate-700">
      <div className="container mx-auto px-4">
        {/* ================= Main Bar ================= */}
        <div className="flex h-16 items-center justify-between">
          {/* Left: Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/rentago_logo-01-removebg-preview.png"
              alt="Rentago Logo"
              width={250} // width in pixels
              height={100} // height in pixels
              className="mb-4"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-slate-300 hover:text-cyan-500 hover:bg-slate-700/50 rounded-lg px-4 py-2 transition"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/cars">
              <Button className="bg-cyan-500 hover:bg-cyan-600 shadow-lg shadow-cyan-500/20 gap-2">
                <CalendarCheck className="h-4 w-4" />
                Book Now
              </Button>
            </Link>

            <Link href="/login">
              <Button
                variant="outline"
                className="border-slate-600 text-slate-300 hover:bg-slate-700 gap-2"
              >
                <User className="h-4 w-4" />
                Login
              </Button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-slate-200"
            aria-label="Toggle Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* ================= Mobile Menu ================= */}
        {open && (
          <div className="lg:hidden pb-4">
            <div className="mt-3 space-y-1 rounded-xl border border-slate-700 bg-slate-800 p-3 shadow-lg">
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-2 text-slate-300 hover:bg-slate-700 hover:text-cyan-500 transition"
                >
                  {item.name}
                </Link>
              ))}

              <Link
                href="/cars"
                onClick={() => setOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-white shadow-lg shadow-cyan-500/20 hover:bg-cyan-600"
              >
                <CalendarCheck className="h-4 w-4" />
                Book Now
              </Link>

              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-slate-600 px-4 py-2 text-slate-300 hover:bg-slate-700"
              >
                <User className="h-4 w-4" />
                Login
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
