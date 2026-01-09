"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function RegisterSection() {
  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-950 px-4 sm:px-6 py-20">
      {/* Title */}
      <h1 className="text-4xl text-center font-black text-white uppercase italic tracking-tighter mb-12">
        Create Account
      </h1>

      {/* Card — SAME WIDTH AS LOGIN */}
      <div
        className="
          w-full
          max-w-sm sm:max-w-md lg:max-w-xl
          bg-slate-900
          rounded-3xl
          p-6 sm:p-8 md:p-10
          shadow-2xl
          border border-slate-800
        "
      >
        <form>
          {/* Full Name */}
          <Input
            type="text"
            placeholder="Full Name..."
            className="mb-3 bg-slate-800 border-slate-700 h-14 px-6 rounded-xl
            text-white placeholder:text-slate-500
            focus-visible:ring-cyan-500 focus-visible:border-cyan-500"
          />

          {/* Email */}
          <Input
            type="email"
            placeholder="Email..."
            className="mb-3 bg-slate-800 border-slate-700 h-14 px-6 rounded-xl
            text-white placeholder:text-slate-500
            focus-visible:ring-cyan-500 focus-visible:border-cyan-500"
          />

          {/* Password */}
          <Input
            type="password"
            placeholder="Password..."
            className="mb-3 bg-slate-800 border-slate-700 h-14 px-6 rounded-xl
            text-white placeholder:text-slate-500
            focus-visible:ring-cyan-500 focus-visible:border-cyan-500"
          />

          {/* Confirm Password */}
          <Input
            type="password"
            placeholder="Confirm Password..."
            className="mb-4 bg-slate-800 border-slate-700 h-14 px-6 rounded-xl
            text-white placeholder:text-slate-500
            focus-visible:ring-cyan-500 focus-visible:border-cyan-500"
          />

          {/* Terms */}
          <div className="flex items-center gap-2 mb-6">
            <Checkbox
              id="terms"
              className="border-cyan-500 data-[state=checked]:bg-cyan-500"
            />
            <label
              htmlFor="terms"
              className="text-sm text-slate-400 cursor-pointer"
            >
              I agree to the Terms & Conditions
            </label>
          </div>

          {/* Button */}
          <Button
            className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-900
            h-14 rounded-xl font-bold flex items-center justify-center gap-2
            transition-all duration-300 shadow-lg shadow-cyan-500/20"
          >
            Create Account <ArrowRight className="w-5 h-5" />
          </Button>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-slate-400">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-cyan-500 hover:text-white font-bold transition"
            >
              Login Here
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
