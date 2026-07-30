import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import ProjectCard from "./ProjectCard";

export default async function FeaturedProjectsSection() {
  const supabase = await createClient();
  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(3);

  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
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

        {!projects || projects.length === 0 ? (
          <p className="text-center text-gray-500">
            Projeler yakında burada listelenecek.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:h-[600px] lg:grid-cols-2 lg:grid-rows-2">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                category={project.category}
                imageUrl={project.image_url}
                isLarge={index === 0}
                index={index}
              />
            ))}
          </div>
        )}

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