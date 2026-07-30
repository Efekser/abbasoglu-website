import Link from "next/link";
import { Home } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold">
          404
        </p>
        <h1 className="mt-4 text-3xl font-bold text-navy sm:text-4xl">
          Sayfa Bulunamadı
        </h1>
        <p className="mt-4 max-w-md text-base text-gray-600">
          Aradığınız sayfa taşınmış, kaldırılmış veya hiç var olmamış
          olabilir. Anasayfaya dönerek aradığınızı bulmayı deneyebilirsiniz.
        </p>
        <Link
          href="/"
          className="mt-8 flex items-center gap-2 rounded-md bg-navy px-8 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
        >
          <Home size={18} />
          Anasayfaya Dön
        </Link>
      </main>
      <Footer />
    </>
  );
}