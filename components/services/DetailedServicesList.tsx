import { createClient } from "@/lib/supabase/server";
import ServiceDetailCard from "./ServiceDetailCard";

export default async function DetailedServicesList() {
  const supabase = await createClient();
  const { data: services } = await supabase
    .from("services")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl divide-y divide-gray-100">
        {!services || services.length === 0 ? (
          <p className="py-10 text-center text-gray-500">
            Hizmetler yakında burada listelenecek.
          </p>
        ) : (
          services.map((service, index) => (
            <ServiceDetailCard
              key={service.id}
              title={service.title}
              description={service.description}
              imageUrl={service.image_url}
              features={service.features}
              index={index}
            />
          ))
        )}
      </div>
    </section>
  );
}