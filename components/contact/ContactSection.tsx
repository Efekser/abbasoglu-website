"use client";

import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useState, FormEvent } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Loader2,
  CheckCircle2,
  XCircle,
} from "lucide-react";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactSection() {
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Honeypot kontrolü: bu alan doluysa muhtemelen bir bot
    if (formData.get("botcheck")) {
      return;
    }

    setStatus("loading");

    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "");

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const subject = formData.get("subject") as string;
    const message = formData.get("message") as string;

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (result.success) {
        // Web3Forms başarılıysa, Supabase'e de yedek olarak kaydet
        const supabase = createClient();
        await supabase.from("contact_messages").insert({
          name,
          email,
          phone,
          subject,
          message,
        });

        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Sol: İletişim Bilgileri + Harita */}
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gold">
            Bize Ulaşın
          </p>
          <h2 className="mb-6 text-3xl font-bold text-navy sm:text-4xl">
            İletişime Geçin
          </h2>
          <p className="mb-8 text-base leading-relaxed text-gray-600">
            Sorularınız veya proje talepleriniz için bizimle iletişime
            geçebilir, aşağıdaki formu doldurarak talebinizi iletebilirsiniz.
          </p>

          <ul className="mb-8 space-y-4">
            <li className="flex items-start gap-3">
              <MapPin size={22} className="mt-0.5 shrink-0 text-gold" />
              <span className="text-gray-700">
                Adres bilgisi buraya gelecek
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={22} className="shrink-0 text-gold" />
              <span className="text-gray-700">+90 (5xx) xxx xx xx</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={22} className="shrink-0 text-gold" />
              <span className="text-gray-700">info@abbasoglu.com</span>
            </li>
          </ul>

          {/* Harita (placeholder konum - gerçek adres gelince güncellenecek) */}
          <div className="h-64 w-full overflow-hidden rounded-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3009.5!2d29.0!3d41.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDAwJzAwLjAiTiAyOcKwMDAnMDAuMCJF!5e0!3m2!1str!2str!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Sağ: Form */}
        <div>
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-lg bg-offwhite p-8"
          >
            {/* Honeypot: botlar için gizli alan, gerçek kullanıcılar görmez */}
            <input
              type="checkbox"
              name="botcheck"
              className="hidden"
              style={{ display: "none" }}
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-navy">
                  Ad Soyad
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-navy">
                  Telefon
                </label>
                <input
                  type="tel"
                  name="phone"
                  className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-navy">
                E-posta
              </label>
              <input
                type="email"
                name="email"
                required
                className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-navy">
                Konu
              </label>
              <input
                type="text"
                name="subject"
                className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-navy">
                Mesajınız
              </label>
              <textarea
                name="message"
                required
                rows={5}
                className="w-full resize-none rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="kvkk"
                name="kvkk"
                required
                className="mt-1 h-4 w-4 shrink-0 rounded border-gray-300 text-gold focus:ring-gold"
              />
              <label
                htmlFor="kvkk"
                className="text-xs leading-relaxed text-gray-600"
              >
                <Link
                  href="/kvkk-aydinlatma-metni"
                  target="_blank"
                  className="text-gold underline hover:text-gold/80"
                >
                  KVKK Aydınlatma Metni
                </Link>
                &apos;ni okudum, kişisel verilerimin belirtilen amaçlarla
                işlenmesini kabul ediyorum.
              </label>
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-navy px-8 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "loading" ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Gönderiliyor...
                </>
              ) : (
                "Mesajı Gönder"
              )}
            </button>

            {status === "success" && (
              <div className="flex items-center gap-2 rounded-md bg-green-50 p-4 text-sm text-green-700">
                <CheckCircle2 size={18} />
                Mesajınız başarıyla gönderildi. En kısa sürede size dönüş
                yapacağız.
              </div>
            )}

            {status === "error" && (
              <div className="flex items-center gap-2 rounded-md bg-red-50 p-4 text-sm text-red-700">
                <XCircle size={18} />
                Bir hata oluştu, lütfen tekrar deneyin veya bizi doğrudan
                arayın.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}