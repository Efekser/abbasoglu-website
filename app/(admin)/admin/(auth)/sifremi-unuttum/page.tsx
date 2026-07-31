"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { Loader2, ArrowLeft, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/admin/reset-password`,
    });

    if (error) {
      setError("Bir hata oluştu. Lütfen tekrar deneyin.");
      setLoading(false);
      return;
    }

    setSent(true);
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
        <div className="mb-8 flex flex-col items-center">
          <Image
            src="/images/logo.png"
            alt="Abbasoğlu Mühendislik & Mimarlık"
            width={56}
            height={56}
          />
          <h1 className="mt-4 text-xl font-semibold text-navy">
            Şifremi Unuttum
          </h1>
          <p className="mt-1 text-center text-sm text-gray-500">
            E-posta adresinizi girin, size bir sıfırlama linki gönderelim
          </p>
        </div>

        {sent ? (
          <div className="flex flex-col items-center gap-3 rounded-md bg-green-50 p-6 text-center">
            <CheckCircle2 size={32} className="text-green-600" />
            <p className="text-sm text-green-700">
              Sıfırlama linki e-posta adresinize gönderildi. Lütfen gelen
              kutunuzu (ve spam klasörünü) kontrol edin.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-navy">
                E-posta
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>

            {error && (
              <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-navy px-8 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Gönderiliyor...
                </>
              ) : (
                "Sıfırlama Linki Gönder"
              )}
            </button>
          </form>
        )}

        <Link
          href="/admin/login"
          className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-navy"
        >
          <ArrowLeft size={16} />
          Girişe Geri Dön
        </Link>
      </div>
    </div>
  );
}