import PageHeader from "@/components/layout/PageHeader";
import ProjectsGallery from "@/components/projects/ProjectsGallery";

export default function ProjelerPage() {
  return (
    <main>
      <PageHeader title="Projelerimiz" breadcrumb="Projeler" />
      <ProjectsGallery />
    </main>
  );
}