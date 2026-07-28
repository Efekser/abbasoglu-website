"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function CompanyStory() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
        {/* Görsel */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative h-80 w-full overflow-hidden rounded-lg sm:h-96 lg:h-[480px]"
        >
          <Image
            src="/images/about/sirket-hikayesi.jpg"
            alt="Abbasoğlu Mühendislik & Mimarlık Ofisi"
            fill
            className="object-cover"
          />
        </motion.div>

        {/* Metin */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gold">
            Hikayemiz
          </p>
          <h2 className="mb-6 text-3xl font-bold text-navy sm:text-4xl">
            Yılların Deneyimi, Geleceğin Vizyonu
          </h2>
          <p className="mb-4 text-base leading-relaxed text-gray-600">
            Abbasoğlu Mühendislik & Mimarlık olarak, kurulduğumuz günden bu
            yana mühendislik ve mimarlık alanında kaliteden ödün vermeden
            hizmet veriyoruz. Her projede müşterilerimizin ihtiyaçlarını en
            iyi şekilde anlayarak, işlevsel ve estetik açıdan mükemmel
            çözümler üretiyoruz.
          </p>
          <p className="text-base leading-relaxed text-gray-600">
            Uzman kadromuz ve titiz çalışma prensibimizle, küçük ölçekli
            projelerden büyük yapı projelerine kadar geniş bir yelpazede
            güvenilir bir çözüm ortağı olmaya devam ediyoruz.
          </p>
        </motion.div>
      </div>
    </section>
  );
}