import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { FaInstagram, FaLinkedin } from "react-icons/fa";

const quickLinks = [
  { href: "/", label: "Anasayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/hizmetlerimiz", label: "Hizmetlerimiz" },
  { href: "/projeler", label: "Projeler" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-navy text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Logo ve Açıklama */}
        <div>
          <div className="mb-4 flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Abbasoğlu Mühendislik & Mimarlık"
              width={40}
              height={40}
            />
            <span className="text-lg font-semibold">Abbasoğlu</span>
          </div>
          <p className="text-sm text-white/70">
            Mühendislik ve mimarlık alanında güvenilir, kaliteli ve yenilikçi
            çözümler sunuyoruz.
          </p>
        </div>

        {/* Hızlı Linkler */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gold">
            Hızlı Linkler
          </h3>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/70 transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* İletişim Bilgileri */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gold">
            İletişim
          </h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
              <span>Adres bilgisi buraya gelecek</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={18} className="shrink-0 text-gold" />
              <span>+90 (5xx) xxx xx xx</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={18} className="shrink-0 text-gold" />
              <span>info@abbasoglu.com</span>
            </li>
          </ul>
        </div>

        {/* Sosyal Medya */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gold">
            Bizi Takip Edin
          </h3>
          <div className="flex gap-4">
            <Link
              href="#"
              aria-label="Instagram"
              className="text-2xl text-white/70 transition-colors hover:text-gold"
            >
              <FaInstagram />
            </Link>
            <Link
              href="#"
              aria-label="LinkedIn"
              className="text-2xl text-white/70 transition-colors hover:text-gold"
            >
              <FaLinkedin />
            </Link>
          </div>
        </div>
      </div>

      {/* Alt Bar - Telif Hakkı */}
      <div className="border-t border-white/10 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-6 sm:flex-row sm:justify-between">
          <p className="text-center text-xs text-white/50">
            © {currentYear} Abbasoğlu Mühendislik ve Mimarlık. Tüm hakları
            saklıdır.
          </p>
          <div className="flex gap-4 text-xs text-white/50">
            <Link href="/gizlilik-politikasi" className="hover:text-gold">
              Gizlilik Politikası
            </Link>
            <Link href="/kvkk-aydinlatma-metni" className="hover:text-gold">
              KVKK Aydınlatma Metni
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
