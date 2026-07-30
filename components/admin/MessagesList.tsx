"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, MailOpen, Trash2, ChevronDown } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface Message {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
}

export default function MessagesList({ messages }: { messages: Message[] }) {
  const router = useRouter();
  const supabase = createClient();
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleMessage = async (msg: Message) => {
    const isOpening = openId !== msg.id;
    setOpenId(isOpening ? msg.id : null);

    if (isOpening && !msg.is_read) {
      await supabase
        .from("contact_messages")
        .update({ is_read: true })
        .eq("id", msg.id);
      router.refresh();
    }
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm("Bu mesajı silmek istediğinize emin misiniz?");
    if (!confirmed) return;

    await supabase.from("contact_messages").delete().eq("id", id);
    router.refresh();
  };

  if (messages.length === 0) {
    return (
      <div className="rounded-lg bg-white p-10 text-center text-gray-500 shadow-sm">
        Henüz mesaj bulunmuyor.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {messages.map((msg) => (
        <div key={msg.id} className="overflow-hidden rounded-lg bg-white shadow-sm">
          <button
            onClick={() => toggleMessage(msg)}
            className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
          >
            <div className="flex items-center gap-3">
              {msg.is_read ? (
                <MailOpen size={18} className="shrink-0 text-gray-400" />
              ) : (
                <Mail size={18} className="shrink-0 text-gold" />
              )}
              <div>
                <p
                  className={`text-sm ${
                    msg.is_read ? "font-normal text-gray-700" : "font-semibold text-navy"
                  }`}
                >
                  {msg.name}{" "}
                  <span className="text-gray-400">— {msg.subject || "Konu belirtilmedi"}</span>
                </p>
                <p className="text-xs text-gray-400">
                  {new Date(msg.created_at).toLocaleString("tr-TR")}
                </p>
              </div>
            </div>
            <ChevronDown
              size={18}
              className={`shrink-0 text-gray-400 transition-transform ${
                openId === msg.id ? "rotate-180" : ""
              }`}
            />
          </button>

          {openId === msg.id && (
            <div className="border-t border-gray-100 px-6 py-4">
              <p className="mb-1 text-sm text-gray-600">
                <span className="font-medium text-navy">E-posta:</span> {msg.email}
              </p>
              {msg.phone && (
                <p className="mb-3 text-sm text-gray-600">
                  <span className="font-medium text-navy">Telefon:</span> {msg.phone}
                </p>
              )}
              <p className="mb-4 whitespace-pre-line text-sm text-gray-700">
                {msg.message}
              </p>
              <button
                onClick={() => handleDelete(msg.id)}
                className="flex items-center gap-2 rounded-md bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
              >
                <Trash2 size={16} />
                Mesajı Sil
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}