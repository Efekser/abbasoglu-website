"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, ImagePlus } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function EditTeamMemberPage() {
  const router = useRouter();
  const params = useParams();
  const supabase = createClient();
  const memberId = params.id as string;

  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMember() {
      const { data, error } = await supabase
        .from("team_members")
        .select("*")
        .eq("id", memberId)
        .single();

      if (error || !data) {
        setError("Ekip üyesi bulunamadı.");
        setFetching(false);
        return;
      }

      setName(data.name);
      setTitle(data.title);
      setImagePreview(data.image_url);
      setFetching(false);
    }

    fetchMember();
  }, [memberId, supabase]);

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
    setLoading(true);

    let imageUrl = imagePreview;

    if (imageFile) {
      const fileExt = imageFile.name.split(".").pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `team/${fileName}`;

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

    const { error: updateError } = await supabase
      .from("team_members")
      .update({
        name,
        title,
        image_url: imageUrl,
      })
      .eq("id", memberId);

    if (updateError) {
      setError("Ekip üyesi güncellenirken bir hata oluştu.");
      setLoading(false);
      return;
    }

    router.push("/admin/ekip");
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
        href="/admin/ekip"
        className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-navy"
      >
        <ArrowLeft size={16} />
        Ekibe Geri Dön
      </Link>

      <h1 className="mb-8 text-2xl font-bold text-navy">
        Ekip Üyesini Düzenle
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-lg bg-white p-8 shadow-sm"
      >
        <div>
          <label className="mb-2 block text-sm font-medium text-navy">
            Fotoğraf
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
            İsim Soyisim
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-navy">
            Ünvan
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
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