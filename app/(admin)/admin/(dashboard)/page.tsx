import Link from "next/link";
import { Building2, Wrench, Users, Mail } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const [
    { count: projectCount },
    { count: serviceCount },
    { count: teamCount },
    { count: unreadCount },
  ] = await Promise.all([
    supabase.from("projects").select("*", { count: "exact", head: true }),
    supabase.from("services").select("*", { count: "exact", head: true }),
    supabase.from("team_members").select("*", { count: "exact", head: true }),
    supabase
      .from("contact_messages")
      .select("*", { count: "exact", head: true })
      .eq("is_read", false),
  ]);

  const { data: recentMessages } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(3);

  const stats = [
    {
      label: "Toplam Proje",
      value: projectCount ?? 0,
      icon: Building2,
      href: "/admin/projeler",
    },
    {
      label: "Toplam Hizmet",
      value: serviceCount ?? 0,
      icon: Wrench,
      href: "/admin/hizmetler",
    },
    {
      label: "Ekip Üyesi",
      value: teamCount ?? 0,
      icon: Users,
      href: "/admin/ekip",
    },
    {
      label: "Okunmamış Mesaj",
      value: unreadCount ?? 0,
      icon: Mail,
      href: "/admin/mesajlar",
    },
  ];

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold text-navy">Hoş Geldiniz</h1>
      <p className="mb-8 text-sm text-gray-500">
        Yönetim paneline genel bakış aşağıda yer almaktadır.
      </p>

      {/* İstatistik Kartları */}
      <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-lg bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-offwhite">
              <stat.icon size={20} className="text-gold" />
            </div>
            <p className="text-3xl font-bold text-navy">{stat.value}</p>
            <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
          </Link>
        ))}
      </div>

      {/* Son Mesajlar */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-navy">Son Mesajlar</h2>
          <Link
            href="/admin/mesajlar"
            className="text-sm font-medium text-gold hover:underline"
          >
            Tümünü Gör
          </Link>
        </div>

        {!recentMessages || recentMessages.length === 0 ? (
          <div className="rounded-lg bg-white p-8 text-center text-sm text-gray-500 shadow-sm">
            Henüz mesaj bulunmuyor.
          </div>
        ) : (
          <div className="space-y-3">
            {recentMessages.map((msg) => (
              <div
                key={msg.id}
                className="flex items-center justify-between rounded-lg bg-white p-4 shadow-sm"
              >
                <div>
                  <p className="text-sm font-medium text-navy">
                    {msg.name}{" "}
                    <span className="font-normal text-gray-400">
                      — {msg.subject || "Konu belirtilmedi"}
                    </span>
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(msg.created_at).toLocaleString("tr-TR")}
                  </p>
                </div>
                {!msg.is_read && (
                  <span className="rounded-full bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
                    Yeni
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}