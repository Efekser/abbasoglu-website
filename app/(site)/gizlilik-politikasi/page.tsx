import PageHeader from "@/components/layout/PageHeader";

export default function GizlilikPolitikasiPage() {
  return (
    <main>
      <PageHeader
        title="Gizlilik Politikası"
        breadcrumb="Gizlilik Politikası"
      />
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-3xl space-y-8 text-gray-700">
          <div>
            <h2 className="mb-3 text-xl font-semibold text-navy">1. Giriş</h2>
            <p className="leading-relaxed">
              Abbasoğlu Mühendislik ve Mimarlık olarak, internet sitemizi
              ziyaret eden kullanıcılarımızın gizliliğine önem veriyoruz. Bu
              Gizlilik Politikası, Site üzerinden toplanan kişisel verilerin
              nasıl işlendiğini açıklamaktadır.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-semibold text-navy">
              2. Toplanan Veriler
            </h2>
            <p className="leading-relaxed">
              İletişim formumuz aracılığıyla ad soyad, e-posta adresi, telefon
              numarası ve tarafınızca iletilen mesaj içeriği toplanmaktadır. Bu
              veriler yalnızca talebinize dönüş yapabilmek amacıyla
              kullanılmaktadır.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-semibold text-navy">
              3. Verilerin Kullanım Amacı
            </h2>
            <p className="leading-relaxed">
              Toplanan kişisel veriler; talebinizin değerlendirilmesi,
              tarafınızla iletişime geçilmesi ve talep edilen hizmete ilişkin
              bilgilendirme yapılması amacıyla kullanılır. Verileriniz üçüncü
              taraflarla pazarlama amacıyla paylaşılmaz.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-semibold text-navy">
              4. Verilerin Saklanması
            </h2>
            <p className="leading-relaxed">
              Kişisel verileriniz, ilgili mevzuatta öngörülen süreler boyunca
              veya işleme amacının gerektirdiği süre kadar güvenli sunucularda
              saklanır.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-semibold text-navy">
              5. Çerezler
            </h2>
            <p className="leading-relaxed">
              Sitemiz, kullanıcı deneyimini geliştirmek amacıyla sınırlı düzeyde
              çerez kullanabilir. Tarayıcı ayarlarınızdan çerez tercihlerinizi
              yönetebilirsiniz.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-semibold text-navy">
              6. İletişim
            </h2>
            <p className="leading-relaxed">
              Gizlilik politikamıza ilişkin sorularınız için{" "}
              <a
                href="mailto:info@abbasoglu.com"
                className="text-gold hover:underline"
              >
                info@abbasoglu.com
              </a>{" "}
              adresinden bizimle iletişime geçebilirsiniz.
            </p>
          </div>

          <p className="text-xs text-gray-400">
            Son güncelleme: {new Date().toLocaleDateString("tr-TR")}
          </p>
        </div>
      </section>
    </main>
  );
}
