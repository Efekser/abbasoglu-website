import PageHeader from "@/components/layout/PageHeader";
import DetailedServicesList from "@/components/services/DetailedServicesList";
import ProcessSection from "@/components/services/ProcessSection";

export const metadata = {
  title: "Hizmetlerimiz",
  description:
    "Mimari proje tasarımı, statik mühendislik, yapı denetimi ve daha fazlası - sunduğumuz tüm mühendislik ve mimarlık hizmetlerini keşfedin.",
};

export default function HizmetlerimizPage() {
  return (
    <main>
      <PageHeader title="Hizmetlerimiz" breadcrumb="Hizmetlerimiz" />
      <DetailedServicesList />
      <ProcessSection />
    </main>
  );
}