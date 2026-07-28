"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { Award, Building2, Users, CheckCircle2 } from "lucide-react";

const stats = [
  { icon: Award, value: 15, suffix: "+", label: "Yıllık Deneyim" },
  { icon: Building2, value: 200, suffix: "+", label: "Tamamlanan Proje" },
  { icon: Users, value: 50, suffix: "+", label: "Uzman Ekip Üyesi" },
  { icon: CheckCircle2, value: 98, suffix: "%", label: "Müşteri Memnuniyeti" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(motionValue, value, { duration: 1.5 });
      return controls.stop;
    }
  }, [isInView, value, motionValue]);

  return (
    <span ref={ref} className="text-4xl font-bold text-gold sm:text-5xl">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export default function WhyUsSection() {
  return (
    <section className="bg-navy px-6 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Başlık */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gold">
            Neden Biz
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Güven ve Deneyimle İnşa Ediyoruz
          </h2>
          <p className="mt-4 text-base text-white/70">
            Yılların verdiği tecrübe ve uzman kadromuzla, her projede en
            yüksek kalite standardını hedefliyoruz.
          </p>
        </div>

        {/* İstatistik Kartları */}
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon
                size={32}
                className="mx-auto mb-4 text-gold"
                strokeWidth={1.5}
              />
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="mt-2 text-sm text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}