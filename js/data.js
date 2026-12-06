// =====================================================
//  SADÈ SANAT ATÖLYESİ — İçerik dosyası
//  Ürünleri, koleksiyonları ve workshopları buradan düzenleyin.
//  Görsel eklemek için: images/ klasörüne koyup
//  gorsel: "images/dosya-adi.jpg" yazın.
// =====================================================

const AYARLAR = {
  atolyeAdi: "Sadè Sanat Atölyesi",
  whatsapp: "905000000000",          // Başında + olmadan, ülke koduyla
  eposta: "merhaba@sadesanat.com",
  instagram: "sadesanatolyesi",
  adres: "Gülhane İş Hanı No: 62/40 Kat: 3, Anafartalar Cad., Ulus / Ankara",
  calismaSaatleri: "Salı – Pazar, 11:00 – 19:00",
  paraBirimi: "₺",

  // true iken: üstte "hazırlanıyor" şeridi çıkar, sipariş ve kayıt
  // düğmeleri "Çok yakında" olur. Site tamamen hazır olunca false yapın.
  hazirlik: true,
  hazirlikMetni: "Sitemiz hazırlanıyor — ürünler ve workshoplar çok yakında. Görseller temsilidir.",
};

// Kategoriler: mağaza filtreleri ve ana sayfadaki koleksiyon kartları bu sırayla görünür.
const KATEGORILER = [
  { ad: "Yağlı Boya Tablolar",   kisa: "Yağlı Boya",   gorsel: "images/urunler/yagli-boya-1.jpg" },
  { ad: "Özel Boyanmış Mumlar",  kisa: "Boyalı Mumlar", gorsel: "images/urunler/boyali-mum-1.jpg" },
  { ad: "Kokulu Mumlar",         kisa: "Kokulu Mumlar", gorsel: "images/urunler/kokulu-mum-1.jpg" },
  { ad: "Seramik",               kisa: "Seramik",       gorsel: "images/urunler/seramik-kupa.jpg" },
  { ad: "Çini",                  kisa: "Çini",          gorsel: "images/urunler/cini-tabak.jpg" },
  { ad: "Hediye Kartları",       kisa: "Hediye Kartları", gorsel: "images/urunler/hediye-karti.jpg" },
  { ad: "Hediyelik El Yapımı",   kisa: "Hediyelik",     gorsel: "images/urunler/hediyelik.jpg" },
];

// Ana sayfadaki "Öne çıkan koleksiyon" bandı
const KOLEKSIYON = {
  etiket: "Öne çıkan koleksiyon",
  baslik: "Kış Masalı",
  metin: "Elde boyanmış mumlar, kış akşamlarına eşlik eden kokular ve İznik motifli çiniler. Uzun gecelere sıcak bir dokunuş.",
  gorsel: "images/koleksiyon-mum.jpg",
  kategoriler: ["Özel Boyanmış Mumlar", "Kokulu Mumlar", "Çini"],
};

// ÖRNEK ürünler — isim, fiyat, hikâye ve içerikleri gerçekleriyle değiştirin.
// Örnek fotoğraflar Pexels'ten (ücretsiz lisans); gerçek fotoğraflarla değiştirilecek.
// tur: ürünün türü, isim: ürünün kendi adı (tırnak içinde görünür)
// oneCikan: true olanlar ana sayfadaki "Sizin için seçtiklerimiz"de görünür.
const URUNLER = [
  { id: "u1", kategori: "Yağlı Boya Tablolar", tur: "Yağlı Boya Tablo", isim: "Ulus'ta Akşam", fiyat: 4500, stok: 1, oneCikan: true,
    gorsel: "images/urunler/yagli-boya-1.jpg",
    ozet: "Tuval üzerine yağlı boya, tek eser.",
    hikaye: "Atölyemizin penceresinden Ankara Kalesi'ne vuran son ışık… Bu tablo, Ulus'un taş sokaklarında akşamın yavaşça çöktüğü o kısa anı yakalamak için doğdu. Kat kat sürülen boya, her bakışta başka bir ton gösteriyor.",
    icerik: { "Teknik": "Tuval üzerine yağlı boya", "Ölçü": "40 × 50 cm", "Not": "Tek eserdir, imzalıdır. Çerçevesiz gönderilir." } },
  { id: "u2", kategori: "Yağlı Boya Tablolar", tur: "Yağlı Boya Tablo", isim: "Bahçe Masası", fiyat: 3200, stok: 0,
    gorsel: "images/urunler/yagli-boya-2.jpg",
    ozet: "Natürmort, tuval üzerine yağlı boya.",
    hikaye: "Bir yaz sabahı, bahçe masasında unutulmuş birkaç elma ve cam bir sürahi. Sıradan nesnelerin içindeki sessiz güzelliği anlatan bir natürmort.",
    icerik: { "Teknik": "Tuval üzerine yağlı boya", "Ölçü": "30 × 40 cm", "Not": "Tek eserdir." } },
  { id: "u3", kategori: "Hediye Kartları", tur: "El Boyaması Kart", isim: "Bahar Mektubu", fiyat: 120, stok: 30,
    gorsel: "images/urunler/hediye-karti.jpg",
    ozet: "Zarflı, her biri elle boyanmış.",
    hikaye: "Mesajlaşmanın hızlandığı bir dünyada, elle yazılmış birkaç satırın değerine inanıyoruz. Her kart tek tek boyanır; ikisi asla birebir aynı olmaz.",
    icerik: { "Malzeme": "300 gr suluboya kâğıdı, kraft zarf", "Ölçü": "10 × 15 cm", "Not": "İç kısmı boştur." } },
  { id: "u4", kategori: "Özel Boyanmış Mumlar", tur: "Boyalı Mum", isim: "Gül Dalı", fiyat: 350, stok: 12, oneCikan: true,
    gorsel: "images/urunler/boyali-mum-1.jpg",
    ozet: "Elle boyanmış sütun mum.",
    hikaye: "İnce fırçalarla, tek tek boyanan gül dalları… Yakmaya kıyamayacağınız, ama yandığında da ayrı bir güzelliği olan bir mum.",
    icerik: { "Malzeme": "Parafin–soya karışımı, akrilik boya", "Ölçü": "Ø 6 cm × 15 cm", "Yanma süresi": "Yaklaşık 35 saat" } },
  { id: "u5", kategori: "Özel Boyanmış Mumlar", tur: "Kişiye Özel Mum", isim: "Sana Dair", fiyat: 450, stok: 10, oneCikan: true,
    gorsel: "images/urunler/boyali-mum-2.jpg",
    ozet: "İstediğiniz isim veya tarihle boyanır.",
    hikaye: "Bir doğum günü, bir yıl dönümü, bir yeni ev… Sevdiğiniz kişinin adını ya da sizin için anlamlı bir tarihi mumun üzerine elle işliyoruz.",
    icerik: { "Malzeme": "Parafin–soya karışımı, akrilik boya", "Ölçü": "Ø 7 cm × 12 cm", "Hazırlık süresi": "3–5 iş günü" } },
  { id: "u6", kategori: "Kokulu Mumlar", tur: "Kokulu Mum", isim: "Kış Akşamı", fiyat: 380, stok: 15, oneCikan: true,
    gorsel: "images/urunler/kokulu-mum-1.jpg",
    ozet: "Vanilya ve tarçın, cam kavanozda.",
    hikaye: "Soğuk bir akşam eve döndüğünüzde sizi karşılayan sıcaklık. Vanilya ve tarçının yumuşak birlikteliği, odaya yavaşça yayılır.",
    icerik: { "Malzeme": "%100 soya mumu, pamuk fitil", "Koku": "Vanilya, tarçın", "Yanma süresi": "Yaklaşık 40 saat" } },
  { id: "u7", kategori: "Kokulu Mumlar", tur: "Kokulu Mum", isim: "Lavanta Sokağı", fiyat: 380, stok: 3,
    gorsel: "images/urunler/kokulu-mum-2.jpg",
    ozet: "Lavanta ve bergamot.",
    hikaye: "Yaz sonunda lavantaların kokusuyla dolan dar bir sokak. Günün yorgunluğunu bırakmak için.",
    icerik: { "Malzeme": "%100 soya mumu, pamuk fitil", "Koku": "Lavanta, bergamot", "Yanma süresi": "Yaklaşık 40 saat" } },
  { id: "u8", kategori: "Seramik", tur: "Seramik Kupa", isim: "Sabah Kahvesi", fiyat: 650, stok: 8, oneCikan: true,
    gorsel: "images/urunler/seramik-kupa.jpg",
    ozet: "Elde şekillendirilmiş, sırlı.",
    hikaye: "Günün ilk yudumu, avuçlarınızın arasında tam oturan bir kupadan. Her kupa çarkta tek tek çekilir, kendi küçük kusurlarıyla benzersizdir.",
    icerik: { "Malzeme": "Stoneware, gıdaya uygun sır", "Hacim": "300 ml", "Not": "Bulaşık makinesine uygundur." } },
  { id: "u9", kategori: "Seramik", tur: "Seramik Tabak", isim: "Beyaz Sofra", fiyat: 1200, stok: 2,
    gorsel: "images/urunler/seramik-tabak.jpg",
    ozet: "Servis tabağı, mat beyaz sır.",
    hikaye: "Sofranın sade ama en çok konuşulan parçası. Mat beyaz sır, yemeklerin renklerini öne çıkarır.",
    icerik: { "Malzeme": "Stoneware, gıdaya uygun sır", "Ölçü": "Ø 28 cm" } },
  { id: "u10", kategori: "Çini", tur: "Çini Tabak", isim: "Lale Devri", fiyat: 1500, stok: 4,
    gorsel: "images/urunler/cini-tabak.jpg",
    ozet: "Elle desenlenmiş, lale motifli.",
    hikaye: "Yüzyıllardır süren İznik geleneğinin lale motifi, bugünün atölyesinde yeniden hayat buluyor. Desen önce kâğıda, sonra fırça ile tabağa aktarılır.",
    icerik: { "Malzeme": "Çini hamuru, sır altı boya", "Ölçü": "Ø 25 cm", "Not": "Duvar askılıdır." } },
  { id: "u11", kategori: "Çini", tur: "Çini Karo", isim: "İznik Mavisi", fiyat: 550, stok: 9,
    gorsel: "images/urunler/cini-karo.jpg",
    ozet: "Askılı dekoratif karo.",
    hikaye: "Camilerin ve hanların duvarlarından ilham alan küçük bir parça. Evinizin bir köşesine biraz İznik mavisi.",
    icerik: { "Malzeme": "Çini hamuru, sır altı boya", "Ölçü": "15 × 15 cm" } },
  { id: "u12", kategori: "Hediyelik El Yapımı", tur: "El Yapımı Anahtarlık", isim: "Küçük Dostlar", fiyat: 180, stok: 20,
    gorsel: "images/urunler/hediyelik.jpg",
    ozet: "Elle boyanmış küçük figürler.",
    hikaye: "Cebinizde, çantanızda taşıyabileceğiniz küçük bir atölye hatırası. Her figür ayrı ayrı boyanır.",
    icerik: { "Malzeme": "Ahşap / seramik, akrilik boya", "Ölçü": "Yaklaşık 5 cm" } },
];

// ÖRNEK workshoplar — tarih: "YYYY-MM-DD", saat: "SS:DD". Tarihi geçenler otomatik "Geçmiş" olur.
const WORKSHOPLAR = [
  { id: "w1", ad: "Yağlı Boyaya Giriş",          tarih: "2026-12-13", saat: "14:00", sure: "3 saat",   fiyat: 1500, kontenjan: 8,  kalan: 3,  aciklama: "Tuval hazırlığından renk karıştırmaya, ilk küçük tablonuzu birlikte yapıyoruz. Tüm malzemeler dahildir." },
  { id: "w2", ad: "Mum Boyama Atölyesi",         tarih: "2026-12-20", saat: "11:00", sure: "2 saat",   fiyat: 750,  kontenjan: 10, kalan: 10, aciklama: "Kendi desenlerinizle iki sütun mum boyayın. Yeni yıl hediyeleri için birebir." },
  { id: "w3", ad: "Kokulu Mum Yapımı",           tarih: "2026-12-27", saat: "15:00", sure: "2 saat",   fiyat: 850,  kontenjan: 12, kalan: 0,  aciklama: "Soya mumu ve esanslarla kendi kokunuzu oluşturup kavanoz mumunuzu dökün." },
  { id: "w4", ad: "Çini Desen Atölyesi",         tarih: "2027-01-10", saat: "13:00", sure: "3 saat",   fiyat: 1200, kontenjan: 8,  kalan: 6,  aciklama: "Geleneksel motiflerle tanışın, desen aktarıp kendi çini karonuzu boyayın." },
  { id: "w5", ad: "Seramik: Elde Şekillendirme", tarih: "2027-01-17", saat: "12:00", sure: "3 saat",   fiyat: 1300, kontenjan: 8,  kalan: 7,  aciklama: "Çamurla tanışın; kupa ya da kase yapın. Ürünleriniz pişirilip size teslim edilir." },
  { id: "w6", ad: "Sonbahar Natürmort",          tarih: "2026-11-15", saat: "14:00", sure: "3 saat",   fiyat: 1300, kontenjan: 8,  kalan: 0,  aciklama: "Yağlı boya ile mevsim natürmortu." },
];
