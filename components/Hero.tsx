"use client";

import { motion } from "framer-motion";

interface HeroProps {
  onGetHelp: () => void;
}

export default function Hero({ onGetHelp }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-radial-fade px-4 pb-8 pt-10 sm:px-6 sm:pt-16">
      <div className="mx-auto max-w-3xl text-center">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl"
        >
          Stranded with your bike?
          <br />
          <span className="text-primary">We&apos;ll get you help.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
        >
          Emergency roadside assistance for bikes and scooters across
          Chennai. No app. No registration. Just help.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          onClick={onGetHelp}
          className="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-primary px-8 py-4 text-lg font-bold text-white shadow-glow transition-colors hover:bg-primary-hover active:scale-[0.98] sm:w-auto sm:text-xl"
        >
          GET HELP NOW
        </motion.button>
      </div>
    </section>
  );
}
