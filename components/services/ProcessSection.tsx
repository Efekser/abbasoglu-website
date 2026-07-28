"use client";

import { motion } from "framer-motion";
import { PhoneCall, PenTool, HardHat, PackageCheck } from "lucide-react";

const steps = [
  {
    icon: PhoneCall,
    step: "01",
    title: "Görüşme",
    description: "İhtiyaçlarınızı dinliyor, projenizin kapsamını birlikte netleştiriyoruz.",
  },
  {
    icon: PenTool,
    step: "02",
    title: "Tasarım",
    description: "Konsept ve teknik projelerinizi uzman ekibimizle hazırlıyoruz.",
  },
  {
    icon: HardHat,
    step: "03",
    title: "Uygulama",
    description: "Sahada titiz bir denetimle projeyi hayata geçiriyoruz.",
  },
  {
    icon: PackageCheck,
    step: "04",
    title: "Teslim",
    description: "Kalite kontrolünden geçen projenizi zamanında teslim ediyoruz.",
  },
];

export default function ProcessSection() {
  return (
    <section className="bg-navy px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gold">
            Nasıl Çalışıyoruz
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Çalışma Sürecimiz
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative text-center"
            >
              {/* Bağlantı çizgisi (sadece masaüstünde, son elemanda yok) */}
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-8 hidden h-px w-full bg-white/20 lg:block" />
              )}

              <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
                <step.icon size={28} className="text-gold" strokeWidth={1.5} />
              </div>
              <span className="mb-2 block text-xs font-semibold tracking-widest text-gold">
                ADIM {step.step}
              </span>
              <h3 className="mb-2 text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="text-sm text-white/70">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}