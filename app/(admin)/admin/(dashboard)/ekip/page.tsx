import Link from "next/link";
import Image from "next/image";
import { Plus, Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import DeleteTeamMemberButton from "@/components/admin/DeleteTeamMemberButton";

export default async function AdminTeamPage() {
  const supabase = await createClient();
  const { data: members } = await supabase
    .from("team_members")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-navy">Ekip Üyeleri</h1>
        <Link
          href="/admin/ekip/yeni"
          className="flex items-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
        >
          <Plus size={18} />
          Yeni Üye Ekle
        </Link>
      </div>

      {!members || members.length === 0 ? (
        <div className="rounded-lg bg-white p-10 text-center text-gray-500 shadow-sm">
          Henüz ekip üyesi eklenmemiş. &quot;Yeni Üye Ekle&quot; butonuyla ilk
          üyenizi ekleyebilirsiniz.
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-offwhite text-xs uppercase text-gray-500">
              <tr>
                <th className="px-6 py-4">Fotoğraf</th>
                <th className="px-6 py-4">İsim</th>
                <th className="px-6 py-4">Ünvan</th>
                <th className="px-6 py-4 text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {members.map((member) => (
                <tr key={member.id}>
                  <td className="px-6 py-4">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full bg-gray-100">
                      {member.image_url && (
                        <Image
                          src={member.image_url}
                          alt={member.name}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-navy">
                    {member.name}
                  </td>
                  <td className="px-6 py-4 text-gray-600">{member.title}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/ekip/${member.id}`}
                        className="rounded-md p-2 text-navy transition-colors hover:bg-offwhite"
                      >
                        <Pencil size={16} />
                      </Link>
                      <DeleteTeamMemberButton memberId={member.id} />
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