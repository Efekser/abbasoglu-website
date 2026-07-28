"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CtaSection() {
  return (
    <section className="bg-gold px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="text-3xl font-bold text-navy sm:text-4xl">
          Projenizi Hayata Geçirmeye Hazır mısınız?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-navy/80">
          İhtiyaçlarınızı dinlemek ve size en uygun mühendislik &amp; mimarlık
          çözümünü sunmak için buradayız.
        </p>
        <Link
          href="/iletisim"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-navy px-8 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
        >
          Bize Ulaşın
          <ArrowRight size={18} />
        </Link>
      </motion.div>
    </section>
  );
}