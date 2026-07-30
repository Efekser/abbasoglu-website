"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, ImagePlus, Plus, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function EditServicePage() {
  const router = useRouter();
  const params = useParams();
  const supabase = createClient();
  const serviceId = params.id as string;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [features, setFeatures] = useState<string[]>([""]);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchService() {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("id", serviceId)
        .single();

      if (error || !data) {
        setError("Hizmet bulunamadı.");
        setFetching(false);
        return;
      }

      setTitle(data.title);
      setDescription(data.description || "");
      setFeatures(
        data.features && data.features.length > 0 ? data.features : [""]
      );
      setImagePreview(data.image_url);
      setFetching(false);
    }

    fetchService();
  }, [serviceId, supabase]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleFeatureChange = (index: number, value: string) => {
    const updated = [...features];
    updated[index] = value;
    setFeatures(updated);
  };

  const addFeature = () => setFeatures([...features, ""]);

  const removeFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    let imageUrl = imagePreview;

    if (imageFile) {
      const fileExt = imageFile.name.split(".").pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `services/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("images")
        .upload(filePath, imageFile);

      if (uploadError) {
        setError("Fotoğraf yüklenirken bir hata oluştu.");
        setLoading(false);
        return;
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from("images").getPublicUrl(filePath);

      imageUrl = publicUrl;
    }

    const cleanFeatures = features.map((f) => f.trim()).filter(Boolean);

    const { error: updateError } = await supabase
      .from("services")
      .update({
        title,
        description,
        image_url: imageUrl,
        features: cleanFeatures,
      })
      .eq("id", serviceId);

    if (updateError) {
      setError("Hizmet güncellenirken bir hata oluştu.");
      setLoading(false);
      return;
    }

    router.push("/admin/hizmetler");
    router.refresh();
  };

  if (fetching) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 size={28} className="animate-spin text-navy" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/admin/hizmetler"
        className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-navy"
      >
        <ArrowLeft size={16} />
        Hizmetlere Geri Dön
      </Link>

      <h1 className="mb-8 text-2xl font-bold text-navy">Hizmeti Düzenle</h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-lg bg-white p-8 shadow-sm"
      >
        <div>
          <label className="mb-2 block text-sm font-medium text-navy">
            Hizmet Fotoğrafı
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
          <p className="mt-2 text-xs text-gray-400">
            Değiştirmek istemiyorsanız mevcut fotoğraf korunacaktır.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-navy">
            Hizmet Başlığı
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-navy">
            Açıklama
          </label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full resize-none rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-navy">
            Neler Sunuyoruz
          </label>
          <div className="space-y-3">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2">
                <input
                  type="text"
                  value={feature}
                  onChange={(e) => handleFeatureChange(index, e.target.value)}
                  placeholder="Örn: Konsept ve avan proje tasarımı"
                  className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                />
                {features.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeFeature(index)}
                    className="shrink-0 rounded-md p-2 text-red-500 hover:bg-red-50"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addFeature}
            className="mt-3 flex items-center gap-2 text-sm font-medium text-gold hover:text-gold/80"
          >
            <Plus size={16} />
            Madde Ekle
          </button>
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
              Güncelleniyor...
            </>
          ) : (
            "Değişiklikleri Kaydet"
          )}
        </button>
      </form>
    </div>
  );
}