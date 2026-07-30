import { createClient } from "@/lib/supabase/server";
import TeamGrid from "./TeamGrid";

export default async function TeamSection() {
  const supabase = await createClient();
  const { data: members } = await supabase
    .from("team_members")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <section className="bg-offwhite px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gold">
            Kadromuz
          </p>
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">
            Ekibimiz
          </h2>
        </div>

        {!members || members.length === 0 ? (
          <p className="text-center text-gray-500">
            Ekip bilgileri yakında burada listelenecek.
          </p>
        ) : (
          <TeamGrid members={members} />
        )}
      </div>
    </section>
  );
}