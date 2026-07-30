"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Wrench,
  Users,
  Mail,
  LogOut,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const menuItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/projeler", label: "Projeler", icon: Building2 },
  { href: "/admin/hizmetler", label: "Hizmetler", icon: Wrench },
  { href: "/admin/ekip", label: "Ekip", icon: Users },
  { href: "/admin/mesajlar", label: "Mesajlar", icon: Mail },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <aside className="flex w-64 flex-col bg-navy px-4 py-6">
      <div className="mb-8 flex items-center gap-3 px-2">
        <Image src="/images/logo.png" alt="Abbasoğlu" width={36} height={36} />
        <span className="text-sm font-semibold text-white">
          Yönetim Paneli
        </span>
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-gold text-navy"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
      >
        <LogOut size={18} />
        Çıkış Yap
      </button>
    </aside>
  );
}