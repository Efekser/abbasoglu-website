"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Panorama Rezidans",
    category: "Konut Projesi",
    image: "/images/projects/proje-1.jpg",
    size: "large",
  },
  {
    title: "Merkez İş Kulesi",
    category: "Ticari Yapı",
    image: "/images/projects/proje-2.jpg",
    size: "small",
  },
  {
    title: "Vadi Karma Yaşam Alanı",
    category: "Karma Kullanım",
    image: "/images/projects/proje-3.jpg",
    size: "small",
  },
];

export default function FeaturedProjectsSection() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Başlık */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gold">
            Portföyümüz
          </p>
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">
            Öne Çıkan Projeler
          </h2>
          <p className="mt-4 text-base text-gray-600">
            İmza attığımız projelerden bir seçki; kalite ve özenle
            tamamladığımız çalışmalarımızı keşfedin.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:grid-rows-2 lg:h-[600px]">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={
                project.size === "large"
                  ? "lg:row-span-2"
                  : ""
              }
            >
              <Link
                href="/projeler"
                className="group relative block h-80 w-full overflow-hidden rounded-lg lg:h-full"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />

                {/* İçerik */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="mb-2 inline-block rounded-full bg-gold px-3 py-1 text-xs font-semibold text-navy">
                    {project.category}
                  </span>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      size={22}
                      className="text-gold transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Tüm Projeler Butonu */}
        <div className="mt-12 text-center">
          <Link
            href="/projeler"
            className="inline-block rounded-md border border-navy px-8 py-3 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
          >
            Tüm Projeleri Görüntüle
          </Link>
        </div>
      </div>
    </section>
  );
}