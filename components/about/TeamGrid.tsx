"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface TeamMember {
  id: string;
  name: string;
  title: string;
  image_url: string | null;
}

export default function TeamGrid({ members }: { members: TeamMember[] }) {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {members.map((member, index) => (
        <motion.div
          key={member.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
          className="rounded-lg bg-white p-6 text-center shadow-sm transition-transform hover:-translate-y-1"
        >
          <div className="relative mx-auto mb-4 h-32 w-32 overflow-hidden rounded-full bg-gray-100">
            {member.image_url && (
              <Image
                src={member.image_url}
                alt={member.name}
                fill
                className="object-cover"
              />
            )}
          </div>
          <h3 className="text-lg font-semibold text-navy">{member.name}</h3>
          <p className="text-sm text-gold">{member.title}</p>
        </motion.div>
      ))}
    </div>
  );
}