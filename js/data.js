// =====================================================
//  SADÈ SANAT ATÖLYESİ — İçerik dosyası
//  Ürünleri ve workshopları buradan düzenleyin.
//  Görsel eklemek için: images/ klasörüne koyup
//  "gorsel": "images/dosya-adi.jpg" yazın.
//  Görsel yoksa otomatik renkli bir kapak gösterilir.
// =====================================================

const AYARLAR = {
  atolyeAdi: "Sadè Sanat Atölyesi",
  whatsapp: "905000000000",          // Başında + olmadan, ülke koduyla
  eposta: "merhaba@sadesanat.com",
  instagram: "sadesanatolyesi",
  adres: "Gülhane İş Hanı No: 62/40 Kat: 3, Anafartalar Cad., Ulus / Ankara",
  paraBirimi: "₺",

  // true iken: üstte "hazırlanıyor" şeridi çıkar, sipariş ve kayıt
  // düğmeleri "Çok yakında" olur. Site tamamen hazır olunca false yapın.
  hazirlik: true,
  hazirlikMetni: "Sitemiz hazırlanıyor — ürünler ve workshoplar çok yakında. Görseller temsilidir.",
};

// Mağazadaki kategoriler (filtre düğmeleri bu sırayla görünür)
const KATEGORILER = [
  "Yağlı Boya Tablolar",
  "Hediye Kartları",
  "Özel Boyanmış Mumlar",
  "Kokulu Mumlar",
  "Seramik",
  "Çini",
  "Hediyelik El Yapımı",
];

// ÖRNEK ürünler: isim, fiyat ve stokları gerçek ürünlerinizle değiştirin.
// Örnek fotoğraflar Pexels'ten (ücretsiz lisans); gerçek fotoğraflarla değiştirilecek.
const URUNLER = [
  { id: "u1",  ad: "Yağlı Boya — Ulus'ta Akşam",  kategori: "Yağlı Boya Tablolar",  fiyat: 4500, stok: 1,  aciklama: "Tuval üzerine yağlı boya, 40×50 cm. Tek eser.", gorsel: "images/urunler/yagli-boya-1.jpg", renk: ["#f3dcd3", "#6e0808"] },
  { id: "u2",  ad: "Yağlı Boya — Natürmort",       kategori: "Yağlı Boya Tablolar",  fiyat: 3200, stok: 0,  aciklama: "Tuval üzerine yağlı boya, 30×40 cm.", gorsel: "images/urunler/yagli-boya-2.jpg", renk: ["#e8c3bb", "#8d0b0b"] },
  { id: "u3",  ad: "El Boyaması Hediye Kartı",     kategori: "Hediye Kartları",      fiyat: 120,  stok: 30, aciklama: "Zarflı, her biri elle boyanmış.", gorsel: "images/urunler/hediye-karti.jpg", renk: ["#f7ecd2", "#c98b84"] },
  { id: "u4",  ad: "Çiçek Desenli Boyalı Mum",     kategori: "Özel Boyanmış Mumlar", fiyat: 350,  stok: 12, aciklama: "Elle boyanmış sütun mum, 15 cm.", gorsel: "images/urunler/boyali-mum-1.jpg", renk: ["#f3dcd3", "#c98b84"] },
  { id: "u5",  ad: "İsme Özel Boyalı Mum",         kategori: "Özel Boyanmış Mumlar", fiyat: 450,  stok: 10, aciklama: "İstediğiniz isim veya tarihle boyanır.", gorsel: "images/urunler/boyali-mum-2.jpg", renk: ["#e8c3bb", "#8d0b0b"] },
  { id: "u6",  ad: "Soya Mumu — Vanilya",          kategori: "Kokulu Mumlar",        fiyat: 380,  stok: 15, aciklama: "Cam kavanozda, yaklaşık 40 saat yanma.", gorsel: "images/urunler/kokulu-mum-1.jpg", renk: ["#f7ecd2", "#c98b84"] },
  { id: "u7",  ad: "Soya Mumu — Lavanta",          kategori: "Kokulu Mumlar",        fiyat: 380,  stok: 3,  aciklama: "Cam kavanozda, yaklaşık 40 saat yanma.", gorsel: "images/urunler/kokulu-mum-2.jpg", renk: ["#f3dcd3", "#6e0808"] },
  { id: "u8",  ad: "El Yapımı Seramik Kupa",       kategori: "Seramik",              fiyat: 650,  stok: 8,  aciklama: "Sırlı, 300 ml. Her biri tektir.", gorsel: "images/urunler/seramik-kupa.jpg", renk: ["#f3dcd3", "#c98b84"] },
  { id: "u9",  ad: "Seramik Servis Tabağı",        kategori: "Seramik",              fiyat: 1200, stok: 2,  aciklama: "28 cm çap, gıdaya uygun sır.", gorsel: "images/urunler/seramik-tabak.jpg", renk: ["#e8c3bb", "#8d0b0b"] },
  { id: "u10", ad: "Çini Tabak — Lale Motifi",     kategori: "Çini",                 fiyat: 1500, stok: 4,  aciklama: "Elle desenlenmiş, 25 cm.", gorsel: "images/urunler/cini-tabak.jpg", renk: ["#f7ecd2", "#6e0808"] },
  { id: "u11", ad: "Çini Karo",                    kategori: "Çini",                 fiyat: 550,  stok: 9,  aciklama: "15×15 cm, askılı.", gorsel: "images/urunler/cini-karo.jpg", renk: ["#f3dcd3", "#c98b84"] },
  { id: "u12", ad: "El Yapımı Anahtarlık",         kategori: "Hediyelik El Yapımı",  fiyat: 180,  stok: 20, aciklama: "Seramik, elle boyanmış.", gorsel: "images/urunler/hediyelik.jpg", renk: ["#e8c3bb", "#8d0b0b"] },
];

// tarih: "YYYY-MM-DD", saat: "SS:DD". Tarihi geçen workshoplar otomatik "Geçmiş" olur.
const WORKSHOPLAR = [
  { id: "w1", ad: "Çömlekçi Çarkına Giriş",   tarih: "2026-12-13", saat: "14:00", sure: "3 saat", fiyat: 1500, kontenjan: 8,  kalan: 3, egitmen: "Elif Kaya",   aciklama: "Çamuru merkezlemekten ilk kasenizi çekmeye kadar temel teknikler. Tüm malzemeler dahil, ürünleriniz pişirilip size teslim edilir.", renk: ["#f3dcd3", "#c98b84"] },
  { id: "w2", ad: "Suluboya ile Kış Manzaraları", tarih: "2026-12-20", saat: "11:00", sure: "2,5 saat", fiyat: 950, kontenjan: 10, kalan: 10, egitmen: "Deniz Arslan", aciklama: "Islak üstüne ıslak tekniğiyle sisli, karlı manzaralar. Başlangıç seviyesine uygundur.", renk: ["#e8c3bb", "#8d0b0b"] },
  { id: "w3", ad: "Yılbaşı Seramik Süsleri",  tarih: "2026-12-27", saat: "15:00", sure: "2 saat", fiyat: 800,  kontenjan: 12, kalan: 0, egitmen: "Elif Kaya",   aciklama: "Kendi ağaç süslerinizi şekillendirip boyayın. Çocuklu aileler için de uygundur.", renk: ["#f7ecd2", "#c98b84"] },
  { id: "w4", ad: "Linol Baskı Atölyesi",     tarih: "2027-01-10", saat: "13:00", sure: "3 saat", fiyat: 1100, kontenjan: 8,  kalan: 6, egitmen: "Mert Yılmaz", aciklama: "Desen tasarımı, oyma ve baskı. Atölyeden kendi baskı serinizle ayrılın.", renk: ["#f3dcd3", "#6e0808"] },
  { id: "w5", ad: "Makrome: Duvar Süsü",      tarih: "2027-01-17", saat: "12:00", sure: "3 saat", fiyat: 900,  kontenjan: 10, kalan: 7, egitmen: "Zeynep Ak",  aciklama: "Temel düğümler ve kendi duvar süsünüz. Tüm ipler dahildir.", renk: ["#f3dcd3", "#c98b84"] },
  { id: "w6", ad: "Sonbahar Kupa Atölyesi",   tarih: "2026-11-15", saat: "14:00", sure: "3 saat", fiyat: 1300, kontenjan: 8,  kalan: 0, egitmen: "Elif Kaya",   aciklama: "Elde şekillendirme ile kupa yapımı.", renk: ["#e8c3bb", "#8d0b0b"] },
];
