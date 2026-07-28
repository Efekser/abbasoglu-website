"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const services = [
  {
    title: "Mimari Proje Tasarımı",
    description:
      "Fonksiyonel ve estetik ihtiyaçlarınıza uygun, özgün mimari çözümler tasarlıyoruz.",
    image: "/images/services/mimari-proje.jpg",
  },
  {
    title: "Statik / Yapısal Mühendislik",
    description:
      "Yapılarınızın güvenliğini ve dayanıklılığını en yüksek mühendislik standartlarıyla sağlıyoruz.",
    image: "/images/services/statik-muhendislik.jpg",
  },
  {
    title: "Elektrik & Mekanik Tesisat",
    description:
      "Bina içi elektrik ve mekanik sistemlerini verimlilik odaklı olarak projelendiriyoruz.",
    image: "/images/services/elektrik-mekanik.jpg",
  },
  {
    title: "Yapı Denetimi ve Uygulama",
    description:
      "Proje sürecinin her aşamasında titiz denetim ve saha uygulama desteği sunuyoruz.",
    image: "/images/services/yapi-denetimi.jpg",
  },
  {
    title: "İç Mimari ve Dekorasyon",
    description:
      "Yaşam ve çalışma alanlarınızı işlevsellik ve estetiği bir araya getirerek tasarlıyoruz.",
    image: "/images/services/ic-mimari.jpg",
  },
  {
    title: "3D Görselleştirme ve Render",
    description:
      "Projelerinizi hayata geçirmeden önce gerçekçi 3D görsellerle deneyimlemenizi sağlıyoruz.",
    image: "/images/services/3d-render.jpg",
  },
];

export default function ServicesSection() {
  return (
    <section className="bg-offwhite px-6 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Başlık */}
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

        {/* Kartlar */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="group overflow-hidden rounded-lg bg-white shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-lg font-semibold text-navy">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-600">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}