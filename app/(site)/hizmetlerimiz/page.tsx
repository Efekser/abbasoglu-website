import PageHeader from "@/components/layout/PageHeader";
import DetailedServicesList from "@/components/services/DetailedServicesList";
import ProcessSection from "@/components/services/ProcessSection";

export default function HizmetlerimizPage() {
  return (
    <main>
      <PageHeader title="Hizmetlerimiz" breadcrumb="Hizmetlerimiz" />
      <DetailedServicesList />
      <ProcessSection />
    </main>
  );
}