import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
  breadcrumb: string;
}

export default function PageHeader({ title, breadcrumb }: PageHeaderProps) {
  return (
    <section className="bg-navy px-6 py-16">
      <div className="mx-auto max-w-7xl text-center">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">{title}</h1>
        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-white/60">
          <Link href="/" className="transition-colors hover:text-gold">
            Anasayfa
          </Link>
          <ChevronRight size={14} />
          <span className="text-gold">{breadcrumb}</span>
        </div>
      </div>
    </section>
  );
}