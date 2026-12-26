/**
 * Published short videos per account (/projeler/seri/<slug>/). Items come from
 * reel-series.json: only publicly posted pieces; covers with prices or children
 * are left out. `client` links the series to its brand page.
 */
import data from "./reel-series.json";

export interface ReelItem {
  title: string;
  date: string;
  url: string;
  cover?: string;
}

export const REEL_SERIES = [
  {
    slug: "rast-creative-reelleri",
    client: "Rast Creative",
    name: "Rast'ın kendi işleri",
    eyebrow: `Rast Creative · ${data.rast.length} reel`,
    description:
      "Rast Creative Studio'nun kendi hesabında yayımladığı filmler ve reeller: hareketli grafik, marka hikâyeleri, oyunlar ve reklam işleri.",
    intro:
      "Kendi markamız için ürettiklerimiz: filmler, hareketli grafikler, marka hikâyeleri ve oyunlaştırılmış kısa videolar. Fikir, üretim ve kurgu bizden.",
    films: data.rastFilms,
    items: data.rast as ReelItem[],
    pages: [{ href: "/projeler/rast-mermi-7-saniye/", label: "7 Saniye (Mermi) proje sayfası" }],
    cover: data.rastFilms[0].poster,
  },
  {
    slug: "aytas-home-reelleri",
    client: "Aytaş Home",
    name: "Aytaş Home reelleri",
    eyebrow: `Aytaş Home · ${data.aytas.length} reel`,
    description:
      "Aytaş Home hesabında yayımlanan reeller: ürün tanıtımları, kampanya duyuruları, mağaza videoları ve özel gün içerikleri tek sayfada.",
    intro:
      "Yönettiğimiz Aytaş Home hesabında Mayıs 2026'dan beri yayımlanan reeller: ürün tanıtımı, kampanya duyurusu, mağaza ve özel gün videoları. Çekim, kurgu ve paylaşım bizden.",
    films: data.aytasFilms,
    items: data.aytas as ReelItem[],
    pages: [{ href: "/projeler/marka/aytas-home/", label: "Aytaş Home projeleri" }],
    cover: data.aytas.find((i) => i.cover)!.cover!,
  },
];
