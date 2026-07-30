"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

interface ServiceDetailCardProps {
  title: string;
  description: string | null;
  imageUrl: string | null;
  features: string[] | null;
  index: number;
}

export default function ServiceDetailCard({
  title,
  description,
  imageUrl,
  features,
  index,
}: ServiceDetailCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className={`flex flex-col items-center gap-10 py-14 lg:gap-16 ${
        index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
      }`}
    >
      <div className="relative h-64 w-full flex-shrink-0 overflow-hidden rounded-lg bg-gray-100 lg:h-80 lg:w-1/2">
        {imageUrl && (
          <Image src={imageUrl} alt={title} fill className="object-cover" />
        )}
      </div>

      <div className="w-full lg:w-1/2">
        <h3 className="mb-4 text-2xl font-bold text-navy">{title}</h3>
        <p className="mb-6 text-base leading-relaxed text-gray-600">
          {description}
        </p>
        {features && features.length > 0 && (
          <ul className="space-y-3">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <CheckCircle2
                  size={20}
                  className="mt-0.5 shrink-0 text-gold"
                />
                <span className="text-sm text-gray-700">{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}