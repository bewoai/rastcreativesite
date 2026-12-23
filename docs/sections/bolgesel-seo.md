# Bölüm: Bölgesel Hizmetler + SEO Metni (Sahne 03.5)

## Amaç (iş açısından)

Yerel arama niyetini hizmet × konum sayfalarıyla karşılamak; ziyaretçiyi ilgili iş kanıtı ve net CTA üzerinden ücretsiz ön görüşmeye taşımak.

## Konum ve dosyalar

- Ana sayfa hizmet/konum matrisi: `src/components/AreaIndex.astro`
- Hizmet hub’ı: `src/pages/[hizmet]/index.astro`
- Hizmet × konum sayfası: `src/pages/[hizmet]/[konum].astro`
- Hizmet verisi: `src/data/seo-services.ts`
- Konum ve tier verisi: `src/data/locations.ts`
- Sitemap filtreleri ve trailing-slash politikası: `astro.config.mjs`

## İçerik ve veri

- 6 hizmet × 22 konum = 132 statik rota.
- Her hizmet için bir hub sayfası ve konumlar arası ilgili bağlantılar bulunur.
- Kartlar yalnız gerçek dahili proje sayfasına veya içerikte tanımlı harici proje URL’sine gider.

## URL standardı

- Hizmet hub’ı: `/<hizmet>/`
- Hizmet × konum: `/<hizmet>/<konum>/`
- Dahili proje fallback’i: `/projeler/<proje-id>/`
- Breadcrumb ve JSON-LD öğeleri aynı canonical yolları kullanır.
- Ana sayfa matrisi ve ilgili bağlantılar canonical hedefe doğrudan gider; slash eklemek için ara 301 üretmez.
- Harici proje URL’leri değiştirilmez.

## Indexleme politikası

- Tüm 6 hizmet × 22 konum sayfası indexlenebilir ve sitemap’te yer alır.
- Her rota hizmete özgü giriş, fayda ve SSS içeriğini konuma özgü açıklamayla birleştirir.
- Portföy seçkisi gerçek işlere dayanır; konuma özel proje verisi yoksa o bölgede çekim yapıldığı iddia edilmez.
- Gizli proje sayfaları bu politikadan ayrıdır; `noindex` kalır ve sitemap’e girmez.

## Para sayfaları (güncelleme 20 Ekim 2026)

GSC'de en çok gösterim alan dört sayfa elle yazılmış uzun bloklarla güçlendirildi
(`src/data/location-content.ts`): `/video-cekimi/sakarya/`, `/video-cekimi/kocaeli/`,
`/sosyal-medya-icerigi/sakarya/`, `/drone-cekimi/sakarya/`.

- Her blok: ≤155 karakter description, soru biçiminde H2, 4 paragraf, 4–5 ek SSS
  (şablon SSS'leriyle çakışmaz, FAQPage şemasına girer) ve `projects` listesi.
- `projects`: metinde anılan gerçek işler ızgaranın başına sabitlenir; boş kalan
  yer eskisi gibi hizmet kategorilerinden dolar.
- Kurallar: rakam yalnızca Aytaş Home vaka sayfasındakiler (18,6 bin → 76,5 bin,
  +%311; 257 → 730). 2024 tarihli işler "kurucu ortakların stüdyo öncesi işleri"
  diye anılır, Rast adına "çektik" denmez. Aytaş'a şehir yazılmaz (birden fazla
  mağaza). Projelere kayıtta olmayan şehir eklenmez.
- Kocaeli SSS'si "yol/konaklama ücreti yok" diyor: dayanak fiyat politikası (yol
  farkı yalnızca Bolu/Bilecik). Politika değişirse bu SSS de değişmeli.
- Izgara başlığı "Tamamladığımız son … projeleri" → "Portföyden … örnekleri";
  alt metin 2024–2025 işlerinin stüdyo öncesi olduğunu söylüyor.
- Eşlik eden rehber: `/blog/sakarya-video-produksiyon-firmasi-nasil-secilir/`
  (dört sayfaya ve fiyat yazılarına iç link verir).
- `links`: paragraflar düz metin basıldığı için iç linkler bloğun altında
  "İlgili yazılar" listesi olarak çıkar (blog yazıları, Aytaş vaka sayfası).
- Tüm bölge sayfalarında telefonun yanında "Google'daki yorumlarımız ↗"
  (`CONTACT.googleShare`). SERP karşılaştırması (20 Eki): "sakarya sosyal medya"
  ilk sayfasındaki ajansların 2'si sayfada 45 ve 85 Google yorumu gösteriyor.
- **Adres kararı (sahip, 20 Eki):** İşletme Profili hizmet bölgesi olarak kalır;
  sitede açık adres ve harita gösterilmez. Şema ve metinlerde yalnızca
  "Serdivan, Sakarya" geçer.
- WhatsApp hazır mesajı hizmete göre değişiyor (`WHATSAPP_OPENERS`, `src/consts.ts`):
  sosyal medya sayfasından yazan "video çekimi teklifi" değil "sosyal medya
  yönetimi" diye açılır.


## Hizmet ana sayfaları (hub) — 2026-10-30

Altı hizmet ana sayfası (`/video-cekimi/`, `/drone-cekimi/`, `/tanitim-filmi/`, `/reklam-filmi/`, `/sosyal-medya-icerigi/`, `/urun-mekan-cekimi/`) artık yalnız şehir listesi değil, alıcı sayfası: "Kısaca" özeti (ilk paragrafta net cevap), teslim edilenler, süreç ve süre (genellikle 2–4 hafta, /sss/ ile aynı), hizmete özel SSS (görünür + FAQPage), portföy ızgarası (+ ItemList) ve kategori sayfalarına link, "Karar vermeden önce okuyun" rehber listesi, WhatsApp CTA ve "fiyat için iletişime geçin" notu. İçerik: `src/data/service-hub.ts`. Kurallar: fiyat rakamı yok, yapay zekâ işlerinde araç/yöntem adı yok, Medikal kategori linki hub'lardan verilmez.

Konum sayfalarında `extra.description` yoksa üretilen açıklama 160 karakteri geçerse son cümleler düşer.

## Tasarım ve motion

Kâğıt zemin ve bölgesel keşif akışı korunur. Bu URL standardizasyonu görsel, layout veya motion davranışını değiştirmemelidir.

## Bilinen sorunlar / kapsam dışı

- [ ] Secondary konumlar için özgün yerel içerik derinliği
- [ ] Arka arkaya gelen sıkı içerik bloklarındaki tekrar hissini azaltma
- [ ] Genel içerik ve dönüşüm metni optimizasyonu

## “Bitti” kontrolleri

- [x] Tüm 132 rota build oluyor (209 toplam sayfa, hata yok) — 2026-09-10
- [x] Hizmet ve konum canonical’ları tek slash ile bitiyor — 2026-09-10
- [x] `og:url` canonical ile eşleşiyor — 2026-09-10
- [x] Primary ve secondary örnekler sitemap’te (`/video-cekimi/sakarya/`, `/video-cekimi/akyazi/`) — 2026-09-10
- [x] Tüm hizmet × konum örnekleri indexlenebilir; yanlış `noindex` kaldırıldı — 2026-09-10
- [x] Dahili kart ve breadcrumb URL’leri canonical hedefe gidiyor — 2026-09-10
- [x] Harici proje URL’leri aynen korunuyor — 2026-09-10
- [ ] Mobil (≤390px), a11y, reduced-motion ve CLS smoke kontrolü

## Sakarya Dalga 1 (2026-11-01)

- Yeni şehir hub'ı `/sakarya-reklam-ajansi/` (`src/pages/sakarya-reklam-ajansi.astro`): ajans niyeti, kapsam (video, sosyal medya, Meta reklam yönetimi, web sitesi tasarımı; yapmadıklarımız), 7 soruluk seçim listesi, kanıt, 16 ilçe, SSS. Footer'da "Sakarya'da hizmetler"; Sakarya ilindeki her hizmet×konum sayfası "diğer hizmetler" sütununda hub'a link veriyor.
- `location-content.ts` yeni alanlar: `answer` (üst özet kutusunda BRAND.entity'den sonra), `sections[].links` (ilçe linkleri). Güçlendirilen: video/ürün-mekan/tanıtım/reklam × Sakarya, drone×Sapanca, tanıtım×Sapanca/Karasu.
- İlçe adı yalnız çekim yeri doğrulanmış işlerde yazılır (Candles and Echoes = Sapanca, Dr. Erdem Çalışkan = Serdivan).
- Plan: vault `07-Research/2026-11-01-sakarya-arama-hakimiyeti-plani.md`.

## Konsolide edilen Sakarya ilçe sayfaları (1.11.2026, Sakarya dalga 2)
- Liste tek yerde: `src/data/consolidated.ts` (36 URL: 11 ürün-mekan ilçesi + 0 tık, <10 gösterim/90 gün, özel içeriği olmayan video/sosyal/tanıtım/reklam ilçe sayfaları). Drone ilçe sayfaları ve tık/≥10 gösterim alan sayfalar kaldı.
- Bu rotalar üretilmez (getStaticPaths), sitemap'te yok; `public/.htaccess` her biri için 301 → `/<hizmet>/sakarya/`. Liste değişirse ikisini birlikte güncelle.
- Tüm iç linkler `isConsolidated()` / `serviceLocationHref()` üzerinden; Sakarya sayfalarında `#ilceler` bölümü 11 ilçeyi metin olarak tutar (konsolide ilçeler kendi metniyle, kalanlar linkle).

## 23.12.2026 SEO turu
- Kocaeli drone ve Kocaeli sosyal medya sayfaları derinleştirildi; Sakarya/Gebze drone ve iki blog yazısı 30.07.2026 tarihli SHT-İHA’ya göre güncellendi (P0/P1/P2, yeşil bölge). İHATTYS duyurulunca ve 31.07.2027 uyum süresi dolunca bu metinler yeniden kontrol edilecek.
- Title/description değişen tek sayfa: /arastirma/meta-reklam-maliyetleri/. Etkisi ~20.01.2027’de ölçülecek.
