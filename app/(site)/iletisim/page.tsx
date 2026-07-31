import PageHeader from "@/components/layout/PageHeader";
import ContactSection from "@/components/contact/ContactSection";

export const metadata = {
  title: "İletişim",
  description:
    "Projeniz için Abbasoğlu Mühendislik ve Mimarlık ile iletişime geçin. Size en kısa sürede dönüş yapalım.",
};

export default function IletisimPage() {
  return (
    <main>
      <PageHeader title="İletişim" breadcrumb="İletişim" />
      <ContactSection />
    </main>
  );
}