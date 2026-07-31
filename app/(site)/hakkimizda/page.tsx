import PageHeader from "@/components/layout/PageHeader";
import CompanyStory from "@/components/about/CompanyStory";
import MissionVision from "@/components/about/MissionVision";
import CoreValues from "@/components/about/CoreValues";
import TeamSection from "@/components/about/TeamSection";

export const metadata = {
  title: "Hakkımızda",
  description:
    "Abbasoğlu Mühendislik ve Mimarlık'ın hikayesi, misyonu, vizyonu ve uzman ekibi hakkında bilgi edinin.",
};

export default function HakkimizdaPage() {
  return (
    <main>
      <PageHeader title="Hakkımızda" breadcrumb="Hakkımızda" />
      <CompanyStory />
      <MissionVision />
      <CoreValues />
      <TeamSection />
    </main>
  );
}