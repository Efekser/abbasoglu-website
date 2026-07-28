"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const services = [
  {
    title: "Mimari Proje Tasarımı",
    description:
      "Yaşam alanlarınızı ve iş yerlerinizi işlevsellik ile estetiği bir araya getirerek tasarlıyoruz. Konseptten uygulama projesine kadar tüm mimari süreçte yanınızdayız.",
    image: "/images/services/mimari-proje.jpg",
    features: [
      "Konsept ve avan proje tasarımı",
      "Uygulama ve detay projeleri",
      "İmar durumu ve ruhsat süreçleri",
    ],
  },
  {
    title: "Statik / Yapısal Mühendislik",
    description:
      "Yapılarınızın deprem ve doğal afetlere karşı güvenliğini sağlayan, en güncel mühendislik standartlarına uygun statik projeler hazırlıyoruz.",
    image: "/images/services/statik-muhendislik.jpg",
    features: [
      "Betonarme ve çelik taşıyıcı sistem tasarımı",
      "Deprem analizi ve güçlendirme projeleri",
      "Zemin etüdüne uygun temel tasarımı",
    ],
  },
  {
    title: "Elektrik & Mekanik Tesisat",
    description:
      "Binalarınızın elektrik, ısıtma, soğutma ve tesisat sistemlerini enerji verimliliği gözeterek uçtan uca projelendiriyoruz.",
    image: "/images/services/elektrik-mekanik.jpg",
    features: [
      "Elektrik tesisat ve aydınlatma projeleri",
      "HVAC (ısıtma-soğutma-havalandırma) sistemleri",
      "Enerji verimliliği danışmanlığı",
    ],
  },
  {
    title: "Yapı Denetimi ve Uygulama",
    description:
      "Proje sürecinin her aşamasında sahada yer alarak, işçilik ve malzeme kalitesinin projeye tam uygunluğunu titizlikle denetliyoruz.",
    image: "/images/services/yapi-denetimi.jpg",
    features: [
      "Saha denetimi ve raporlama",
      "Kalite kontrol süreçleri",
      "İş programı ve zaman yönetimi",
    ],
  },
  {
    title: "İç Mimari ve Dekorasyon",
    description:
      "Mekanlarınızı, yaşam tarzınıza ve markanıza uygun şekilde işlevsel ve estetik bir bütünlükle yeniden tasarlıyoruz.",
    image: "/images/services/ic-mimari.jpg",
    features: [
      "Mekan planlama ve konsept tasarım",
      "Malzeme ve mobilya seçimi danışmanlığı",
      "Uygulama takibi",
    ],
  },
  {
    title: "3D Görselleştirme ve Render",
    description:
      "Projenizi inşa etmeden önce gerçekçi 3D görsellerle deneyimlemenizi sağlıyoruz — karar süreçlerinizi kolaylaştırıyoruz.",
    image: "/images/services/3d-render.jpg",
    features: [
      "Fotogerçekçi dış ve iç mekan render",
      "3D animasyon ve sanal tur",
      "Revizyon ve alternatif tasarım seçenekleri",
    ],
  },
];

export default function DetailedServicesList() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl divide-y divide-gray-100">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className={`flex flex-col items-center gap-10 py-14 lg:gap-16 ${
              index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
            }`}
          >
            {/* Görsel */}
            <div className="relative h-64 w-full flex-shrink-0 overflow-hidden rounded-lg lg:h-80 lg:w-1/2">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Metin */}
            <div className="w-full lg:w-1/2">
              <h3 className="mb-4 text-2xl font-bold text-navy">
                {service.title}
              </h3>
              <p className="mb-6 text-base leading-relaxed text-gray-600">
                {service.description}
              </p>
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-gold"
                    />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}