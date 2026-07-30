import Link from "next/link";
import Image from "next/image";
import { Plus, Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import DeleteServiceButton from "@/components/admin/DeleteServiceButton";

export default async function AdminServicesPage() {
  const supabase = await createClient();
  const { data: services } = await supabase
    .from("services")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-navy">Hizmetler</h1>
        <Link
          href="/admin/hizmetler/yeni"
          className="flex items-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
        >
          <Plus size={18} />
          Yeni Hizmet Ekle
        </Link>
      </div>

      {!services || services.length === 0 ? (
        <div className="rounded-lg bg-white p-10 text-center text-gray-500 shadow-sm">
          Henüz hizmet eklenmemiş. &quot;Yeni Hizmet Ekle&quot; butonuyla ilk
          hizmetinizi ekleyebilirsiniz.
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-offwhite text-xs uppercase text-gray-500">
              <tr>
                <th className="px-6 py-4">Görsel</th>
                <th className="px-6 py-4">Başlık</th>
                <th className="px-6 py-4 text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {services.map((service) => (
                <tr key={service.id}>
                  <td className="px-6 py-4">
                    <div className="relative h-14 w-20 overflow-hidden rounded-md bg-gray-100">
                      {service.image_url && (
                        <Image
                          src={service.image_url}
                          alt={service.title}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-navy">
                    {service.title}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/hizmetler/${service.id}`}
                        className="rounded-md p-2 text-navy transition-colors hover:bg-offwhite"
                      >
                        <Pencil size={16} />
                      </Link>
                      <DeleteServiceButton serviceId={service.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}