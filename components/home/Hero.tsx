"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-gradient-to-br from-navy via-navy to-[#132a4a] px-6">
      {/* Dekoratif altın çizgi (arka planda ince bir doku hissi) */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute right-0 top-0 h-full w-1/2 border-l border-gold/30" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold sm:text-base"
        >
          Mühendislik ve Mimarlık
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
        >
          Geleceğin Yapılarını
          <br />
          <span className="text-gold">Bugünden İnşa Ediyoruz</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-6 max-w-2xl text-base text-white/70 sm:text-lg"
        >
          Abbasoğlu Mühendislik & Mimarlık olarak; güven, kalite ve
          yenilikçilik ilkeleriyle projelerinizi hayata geçiriyoruz.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/projeler"
            className="flex items-center gap-2 rounded-md bg-gold px-8 py-3 text-sm font-semibold text-navy transition-transform hover:scale-105"
          >
            Projelerimizi İnceleyin
            <ArrowRight size={18} />
          </Link>
          <Link
            href="/iletisim"
            className="rounded-md border border-white/30 px-8 py-3 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
          >
            Bize Ulaşın
          </Link>
        </motion.div>
      </div>
    </section>
  );
}