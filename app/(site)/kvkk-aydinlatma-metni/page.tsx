import PageHeader from "@/components/layout/PageHeader";

export default function KvkkPage() {
  return (
    <main>
      <PageHeader
        title="KVKK Aydınlatma Metni"
        breadcrumb="KVKK Aydınlatma Metni"
      />
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-3xl space-y-8 text-gray-700">
          <div>
            <h2 className="mb-3 text-xl font-semibold text-navy">
              1. Veri Sorumlusu
            </h2>
            <p className="leading-relaxed">
              6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;)
              uyarınca, kişisel verileriniz veri sorumlusu sıfatıyla Abbasoğlu
              Mühendislik ve Mimarlık tarafından aşağıda açıklanan kapsamda
              işlenebilecektir.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-semibold text-navy">
              2. Kişisel Verilerin İşlenme Amacı
            </h2>
            <p className="leading-relaxed">
              İletişim formu aracılığıyla paylaştığınız ad soyad, e-posta
              adresi, telefon numarası ve mesaj içeriğiniz; talebinizin
              değerlendirilmesi, tarafınıza dönüş sağlanması ve talep edilen
              hizmetin sunulabilmesi amacıyla işlenmektedir.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-semibold text-navy">
              3. Kişisel Verilerin Aktarılması
            </h2>
            <p className="leading-relaxed">
              Kişisel verileriniz, yasal yükümlülükler dışında üçüncü kişilerle
              paylaşılmamakta olup yalnızca hizmetin sunulabilmesini sağlayan
              teknik altyapı sağlayıcılarımızla sınırlı biçimde paylaşılabilir.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-semibold text-navy">
              4. Kişisel Veri Toplamanın Yöntemi ve Hukuki Sebebi
            </h2>
            <p className="leading-relaxed">
              Kişisel verileriniz, Site üzerindeki iletişim formunu doldurmanız
              yoluyla elektronik ortamda toplanmakta olup, KVKK madde 5/2
              kapsamında veri sorumlusunun meşru menfaati için veri işlenmesinin
              zorunlu olması hukuki sebebine dayanılarak işlenmektedir.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-semibold text-navy">
              5. KVKK Kapsamındaki Haklarınız
            </h2>
            <p className="mb-2 leading-relaxed">
              KVKK madde 11 uyarınca kişisel veri sahibi olarak aşağıdaki
              haklara sahipsiniz:
            </p>
            <ul className="list-disc space-y-1 pl-5 leading-relaxed">
              <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
              <li>İşlenmişse buna ilişkin bilgi talep etme</li>
              <li>
                İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını
                öğrenme
              </li>
              <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme</li>
              <li>
                KVKK&apos;da öngörülen şartlar çerçevesinde silinmesini veya yok
                edilmesini isteme
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-semibold text-navy">
              6. Başvuru Yöntemi
            </h2>
            <p className="leading-relaxed">
              Yukarıda belirtilen haklarınızı kullanmak için{" "}
              <a
                href="mailto:info@abbasoglu.com"
                className="text-gold hover:underline"
              >
                info@abbasoglu.com
              </a>{" "}
              adresine yazılı olarak başvurabilirsiniz.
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
