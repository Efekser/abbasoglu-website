import PageHeader from "@/components/layout/PageHeader";
import ContactSection from "@/components/contact/ContactSection";

export default function IletisimPage() {
  return (
    <main>
      <PageHeader title="İletişim" breadcrumb="İletişim" />
      <ContactSection />
    </main>
  );
}