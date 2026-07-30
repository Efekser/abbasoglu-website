import { createClient } from "@/lib/supabase/server";
import MessagesList from "@/components/admin/MessagesList";

export default async function AdminMessagesPage() {
  const supabase = await createClient();
  const { data: messages } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold text-navy">İletişim Mesajları</h1>
      <MessagesList messages={messages || []} />
    </div>
  );
}