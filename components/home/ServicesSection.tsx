import { createClient } from "@/lib/supabase/server";
import ServiceCard from "./ServiceCard";

export default async function ServicesSection() {
  const supabase = await createClient();
  const { data: services } = await supabase
    .from("services")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(6);

  return (
    <section className="bg-offwhite px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gold">
            Neler Yapıyoruz
          </p>
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">
            Hizmetlerimiz
          </h2>
          <p className="mt-4 text-base text-gray-600">
            Mühendislik ve mimarlık alanında sunduğumuz kapsamlı çözümlerle
            projelerinizin her aşamasında yanınızdayız.
          </p>
        </div>

        {!services || services.length === 0 ? (
          <p className="text-center text-gray-500">
            Hizmetler yakında burada listelenecek.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                imageUrl={service.image_url}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}