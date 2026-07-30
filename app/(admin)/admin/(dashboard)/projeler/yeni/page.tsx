"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, ImagePlus } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function NewProjectPage() {
  const router = useRouter();
  const supabase = createClient();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Konut");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!imageFile) {
      setError("Lütfen bir proje fotoğrafı seçin.");
      return;
    }

    setLoading(true);

    // 1. Fotoğrafı Supabase Storage'a yükle
    const fileExt = imageFile.name.split(".").pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `projects/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("images")
      .upload(filePath, imageFile);

    if (uploadError) {
      setError("Fotoğraf yüklenirken bir hata oluştu.");
      setLoading(false);
      return;
    }

    // 2. Yüklenen fotoğrafın genel URL'ini al
    const {
      data: { publicUrl },
    } = supabase.storage.from("images").getPublicUrl(filePath);

    // 3. Proje bilgisini veritabanına ekle
    const { error: insertError } = await supabase.from("projects").insert({
      title,
      category,
      description,
      image_url: publicUrl,
    });

    if (insertError) {
      setError("Proje kaydedilirken bir hata oluştu.");
      setLoading(false);
      return;
    }

    router.push("/admin/projeler");
    router.refresh();
  };

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/admin/projeler"
        className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-navy"
      >
        <ArrowLeft size={16} />
        Projelere Geri Dön
      </Link>

      <h1 className="mb-8 text-2xl font-bold text-navy">Yeni Proje Ekle</h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-lg bg-white p-8 shadow-sm"
      >
        {/* Fotoğraf Yükleme */}
        <div>
          <label className="mb-2 block text-sm font-medium text-navy">
            Proje Fotoğrafı
          </label>
          <label className="flex h-48 w-full cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed border-gray-300 bg-offwhite transition-colors hover:border-gold">
            {imagePreview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imagePreview}
                alt="Önizleme"
                className="h-full w-full rounded-md object-cover"
              />
            ) : (
              <div className="flex flex-col items-center text-gray-400">
                <ImagePlus size={32} />
                <span className="mt-2 text-sm">
                  Fotoğraf seçmek için tıklayın
                </span>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
        </div>

        {/* Başlık */}
        <div>
          <label className="mb-2 block text-sm font-medium text-navy">
            Proje Başlığı
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>

        {/* Kategori */}
        <div>
          <label className="mb-2 block text-sm font-medium text-navy">
            Kategori
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          >
            <option value="Konut">Konut</option>
            <option value="Ticari">Ticari</option>
            <option value="Karma Kullanım">Karma Kullanım</option>
          </select>
        </div>

        {/* Açıklama */}
        <div>
          <label className="mb-2 block text-sm font-medium text-navy">
            Açıklama (opsiyonel)
          </label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full resize-none rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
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
              Kaydediliyor...
            </>
          ) : (
            "Projeyi Kaydet"
          )}
        </button>
      </form>
    </div>
  );
}