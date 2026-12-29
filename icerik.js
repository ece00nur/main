/* SAYFANIN İÇERİĞİ
   Yazıları değiştirmek için sadece bu dosyayı düzenlemen yeterli.
   Köşeli parantezle başlayan kayıtlar örnektir: sen kendi bilgisayarında görürsün, yayındaki sitede gizlenir. */

const ICERIK = {
  isim: "ECE",
  durum: "ODAKLI VE ÖĞRENİYOR",

  // 0 ile 5 arası kalp
  kalpler: [
    { ad: "MERAK", deger: 5 },
    { ad: "MUTLU", deger: 4 },
    { ad: "ENERJİ", deger: 3 },
  ],

  // Odadaki karaktere ve eşyalara dokununca çıkan sözler. Aynı şeye tekrar dokununca sıradaki söz gelir.
  tepkiler: {
    selam: ["Bana ya da kediye dokunsana!"],
    yuz: ["Hihi, yanaklarım!", "Çok tatlısın!", "Aa, bana mı dokundun?"],
    goz: ["Ay, gözüm!", "Göz kırptım!"],
    agiz: ["Bleee!", "Oo!"],
    sac: ["Saçlarımı mı sevdin?", "Aa, buklelerim!", "Kıvır kıvır!"],
    papatya: ["Papatyam!"],
    kitap: ["Şşt, ders çalışıyorum.", "Mola mı versem?"],
    kedi: ["Mırrr...", "Miyav!", "Mır mır...", "Biraz daha sev!"],
    kurbaga: ["Vrak!", "Vrak vrak!"],
    fincan: ["Mis gibi koktu!", "Bir yudum daha."],
    raf: ["Hangisini okusam?", "Ne çok kitap!"],
    pano: ["Yapacak çok şey var!"],
    pencere: ["Yıldız kaydı, dilek tut!"],
    yigin: ["Devrilmesin!"],
    yiginSol: ["Devrilmesin!"],
    bitki: ["Sulama zamanı!"],
    bitkiSol: ["Sulama zamanı!"],
  },

  // Spotify'da playlist > Paylaş > "Bağlantıyı kopyala" ile aldığın linki tırnakların arasına yapıştır.
  // Playlist, albüm ya da tek şarkı olabilir. Boş kalırsa ya da Spotify açılmazsa aşağıdaki melodiler çalar.
  spotify: "https://open.spotify.com/playlist/7FIrB2NM9ttTjVWd55GxWM",

  // Pikselli çalardaki şarkılar. Yeni şarkı: Spotify'da şarkı > Paylaş > "Şarkı bağlantısını kopyala".
  // Liste boş kalırsa yukarıdaki playlist, Spotify'ın kendi kutucuğuyla çalar.
  spotifySarkilar: [
    { ad: "Yarı Fiyatına", sanatci: "PERMA", link: "https://open.spotify.com/track/1Nn9UtR613T7Hrt5q3emlU" },
    { ad: "Hayat", sanatci: "PERMA", link: "https://open.spotify.com/track/6lLn2WGrrMXg7VO19hC93c" },
    { ad: "Oynarım Ben", sanatci: "PERMA", link: "https://open.spotify.com/track/6hd7aK4WdlgdOgCsa5DkVP" },
    { ad: "Taş Kalbim", sanatci: "PERMA", link: "https://open.spotify.com/track/6SLLqKk0dcfTIC3dmgZ5gd" },
    { ad: "Ah Güzelim", sanatci: "PERMA", link: "https://open.spotify.com/track/3Jwomutm7O2d2vwTYtdCGq" },
    { ad: "Tazele Makyajını", sanatci: "PERMA", link: "https://open.spotify.com/track/1fpDt4NZmcoe8qwynbZaji" },
    { ad: "Bugünlerde", sanatci: "PERMA", link: "https://open.spotify.com/track/7nncjKCKoXepYoonBIX327" },
    { ad: "Bulamazsın", sanatci: "PERMA", link: "https://open.spotify.com/track/4kBoNYKSM8s7qObLjhZWTR" },
  ],

  // Kendi şarkını eklemek için: { ad: "Şarkı adı", dosya: "muzik/sarki.mp3" }
  sarkilar: [
    { ad: "AY IŞIĞI", melodi: 0 },
    { ad: "KİRAZ ÇİÇEĞİ", melodi: 1 },
    { ad: "GECE DERSİ", melodi: 2 },
  ],

  // ikon: kalp, bilgisayar, takvim, kep, defter, zarf
  bolumler: [
    {
      id: "hakkimda", ad: "HAKKIMDA", ikon: "kalp",
      giris: "Merhaba, ben Ece! Kullanıcı dostu ve işlevsel arayüzler tasarlamayı, onları özenli kodla hayata geçirmeyi seviyorum. Küçük detaylarda büyük fark yaratmaya inanıyorum.",
      kayitlar: [
        { baslik: "Frontend Geliştirici & UI/UX Tasarımcı", metin: "Kod yazarım, tasarım yaparım, problem çözerim." },
        { baslik: "Yazılım Mühendisliği", tarih: "3. sınıf", metin: "İstiklal Bilim ve Teknoloji Üniversitesi" },
        { baslik: "Kahramanmaraş, Türkiye", metin: "Yeni projelere, stajlara ve iş birliklerine her zaman açığım." },
      ],
    },
    {
      id: "projeler", ad: "PROJELER", ikon: "bilgisayar",
      giris: "Fikirden gerçeğe dönüşen, sevgiyle kodladığım bazı işler.",
      kayitlar: [
        { baslik: "Flying Birds", metin: "Karakter seçimiyle oynanan, skor takibi ve liderlik tablosu içeren tarayıcı tabanlı bir atlama oyunu.",
          etiketler: ["HTML5 Canvas", "JavaScript", "Oyun Geliştirme"], link: "https://melina.com.tr/flyingbirds/" },
        { baslik: "Kadir Oto Elektrik", metin: "Ağır vasıta elektrik ve hidrolik servisi veren Mersin merkezli bir firma için kurumsal tanıtım sitesi.",
          etiketler: ["Kurumsal Web Sitesi", "Otomotiv", "Responsive"], link: "https://kadirotoelektrik.com.tr/" },
        { baslik: "Bemas Treyler", metin: "Damper ve dorse üretimi yapan bir ağır ticari araç üreticisi için kurumsal web sitesi.",
          etiketler: ["Kurumsal Web Sitesi", "Üretim", "Responsive"], link: "https://www.bemastreyler.com.tr/" },
        { baslik: "Bemas Muhasebe", metin: "Fatura Excel listelerini ve banka dekontu PDF'lerini otomatik işleyen, firma bazlı cari hesap takibi yapan bir Windows masaüstü uygulaması.",
          etiketler: ["Masaüstü Uygulaması", "Windows", "Otomasyon"], link: "https://melina.com.tr/bemas-muhasebe/" },
        { baslik: "MelDownloader", metin: "Instagram, YouTube, TikTok, Twitter/X ve Pinterest videolarını tek tıkla indiren, FFmpeg dahil kendi kendine yeterli bir Windows masaüstü uygulaması.",
          etiketler: ["Python", "FastAPI", "Masaüstü Uygulaması"], link: "https://melina.com.tr/meldownloader/" },
        { baslik: "MelWeather", metin: "Galaksi temalı, cam (glassmorphism) tasarımlı bir hava durumu uygulaması. Kullanıcılar o anki havayla birlikte fotoğraf paylaşır, paylaşımlar herkese canlı görünür.",
          etiketler: ["Kotlin", "Jetpack Compose", "Firebase", "Android"] },
      ],
    },
    {
      id: "etkinlikler", ad: "ETKİNLİK", ikon: "takvim",
      giris: "Katıldığım yarışmalar, atölyeler ve topluluk buluşmaları.",
      kayitlar: [
        { baslik: "[Etkinlik adı]", tarih: "[Tarih]", metin: "[Nerede oldu, sen ne yaptın?]" },
        { baslik: "[Etkinlik adı]", tarih: "[Tarih]", metin: "[Kısa açıklama.]" },
      ],
    },
    {
      id: "akademik", ad: "AKADEMİK", ikon: "kep", belgeler: true,
      giris: "Dersler, araştırmalar, sunumlar ve yazılar.",
      kayitlar: [
        { baslik: "Siber Vatan Katılım Sertifikası", tarih: "Haziran 2025", metin: "Doğu Akdeniz Kalkınma Ajansı. Başlığa tıklayarak doğrulayabilirsin.", link: "https://drdogrulama.sanayi.gov.tr/tr/verify/15531206708032/" },
        { baslik: "[Araştırma, makale ya da ödev]", tarih: "[Tarih]", metin: "[Konusu ve sonucu.]", link: "" },
      ],
    },
    {
      id: "gunluk", ad: "GÜNLÜK", ikon: "defter", fotokartlar: true,
      giris: "Okuduklarım, izlediklerim, aklımdan geçenler.",
      kayitlar: [
        { baslik: "[Günlük başlığı]", tarih: "[Tarih]", metin: "[Bugün ne oldu?]" },
      ],
    },
    {
      id: "iletisim", ad: "İLETİŞİM", ikon: "zarf",
      giris: "Birlikte harika şeyler yapalım! Bana buradan ulaşabilirsin.",
      // link örnekleri: "mailto:adres@ornek.com" ya da "https://..."
      kayitlar: [
        { baslik: "E-posta", metin: "ariece33@gmail.com", link: "mailto:ariece33@gmail.com" },
        { baslik: "GitHub", metin: "ece00nur", link: "https://github.com/ece00nur" },
        { baslik: "LinkedIn", metin: "Ece Nur Arı", link: "https://www.linkedin.com/in/ece-nur-ar%C4%B1-907638343/" },
      ],
    },
  ],
};
