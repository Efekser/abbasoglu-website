import PageHeader from "@/components/layout/PageHeader";
import ProjectsGallery from "@/components/projects/ProjectsGallery";
import { createClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Projelerimiz",
  description:
    "Abbasoğlu Mühendislik ve Mimarlık'ın tamamladığı konut, ticari ve karma kullanım projelerinden bir seçki.",
};

export default async function ProjelerPage() {
  const supabase = await createClient();
  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main>
      <PageHeader title="Projelerimiz" breadcrumb="Projeler" />
      <ProjectsGallery projects={projects || []} />
    </main>
  );
}