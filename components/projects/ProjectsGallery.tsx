"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface Project {
  id: string;
  title: string;
  category: string;
  image_url: string | null;
}

export default function ProjectsGallery({ projects }: { projects: Project[] }) {
  const categories = ["Tümü", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [activeCategory, setActiveCategory] = useState("Tümü");

  const filteredProjects =
    activeCategory === "Tümü"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  if (projects.length === 0) {
    return (
      <section className="bg-offwhite px-6 py-20">
        <div className="mx-auto max-w-7xl text-center text-gray-500">
          Projeler yakında burada listelenecek.
        </div>
      </section>
    );
  }

  return (
    <section className="bg-offwhite px-6 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Filtre Butonları */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-6 py-2 text-sm font-semibold transition-colors ${
                activeCategory === category
                  ? "bg-navy text-white"
                  : "bg-white text-navy hover:bg-navy/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Proje Kartları */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group overflow-hidden rounded-lg bg-white shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                  {project.image_url && (
                    <Image
                      src={project.image_url}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="p-6">
                  <span className="mb-2 inline-block rounded-full bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
                    {project.category}
                  </span>
                  <h3 className="text-lg font-semibold text-navy">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}