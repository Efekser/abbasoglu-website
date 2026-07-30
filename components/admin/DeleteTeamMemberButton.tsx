"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function DeleteTeamMemberButton({
  memberId,
}: {
  memberId: string;
}) {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Bu ekip üyesini silmek istediğinize emin misiniz? Bu işlem geri alınamaz."
    );
    if (!confirmed) return;

    setLoading(true);
    await supabase.from("team_members").delete().eq("id", memberId);
    setLoading(false);
    router.refresh();
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="rounded-md p-2 text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
    >
      {loading ? (
        <Loader2 size={16} className="animate-spin" />
      ) : (
        <Trash2 size={16} />
      )}
    </button>
  );
}