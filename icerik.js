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
      giris: "Merhaba, ben Ece!",
      kayitlar: [
        { baslik: "Frontend Geliştirici & UI/UX Tasarımcı", metin: "" },
        { baslik: "Yazılım Mühendisliği", tarih: "3. sınıf", metin: "İstiklal Bilim ve Teknoloji Üniversitesi" },
        { baslik: "Kahramanmaraş, Türkiye", metin: "Yeni projelere, stajlara ve iş birliklerine her zaman açığım." },
      ],
    },
    {
      id: "projeler", ad: "PROJELER", ikon: "bilgisayar",
      giris: "",
      kayitlar: [
        { baslik: "Flying Birds", metin: "Karakter seçimiyle oynanan, skor takibi ve liderlik tablosu içeren tarayıcı tabanlı bir atlama oyunu.",
          etiketler: ["HTML5 Canvas", "JavaScript", "Oyun Geliştirme"], link: "https://melina.com.tr/flyingbirds/" },
        { baslik: "Kadir Oto Elektrik", metin: "Ağır vasıta elektrik ve hidrolik servisi veren Mersin merkezli bir firma için kurumsal tanıtım sitesi.",
          etiketler: ["Kurumsal Web Sitesi", "Otomotiv", "Responsive"], link: "https://kadirotoelektrik.com.tr/", gorsel: "projeler/kadir-oto-elektrik.webp" },
        { baslik: "Bemas Treyler", metin: "Damper ve dorse üretimi yapan bir ağır ticari araç üreticisi için kurumsal web sitesi.",
          etiketler: ["Kurumsal Web Sitesi", "Üretim", "Responsive"], link: "https://www.bemastreyler.com.tr/", gorsel: "projeler/bemas-treyler.webp" },
        { baslik: "MelLedger", metin: "Fatura, ödeme ve cari hesap takibi yapan bir Windows ön muhasebe uygulaması. Dekont ve fatura okuyor, bilgisayarında internetsiz çalışan sohbet botu sorularını yanıtlıyor.",
          etiketler: ["Masaüstü Uygulaması", "Windows", "Ön Muhasebe"], link: "https://melina.com.tr/melledger/", gorsel: "projeler/melledger.webp" },
        { baslik: "MelDownloader", metin: "Instagram, YouTube, TikTok, Twitter/X ve Pinterest videolarını tek tıkla indiren, FFmpeg dahil kendi kendine yeterli bir Windows masaüstü uygulaması.",
          etiketler: ["Python", "FastAPI", "Masaüstü Uygulaması"], link: "https://melina.com.tr/meldownloader/", gorsel: "projeler/meldownloader.webp" },
        { baslik: "MelWeather", metin: "Galaksi temalı, cam (glassmorphism) tasarımlı bir hava durumu uygulaması. Kullanıcılar o anki havayla birlikte fotoğraf paylaşır, paylaşımlar herkese canlı görünür.",
          etiketler: ["Kotlin", "Jetpack Compose", "Firebase", "Android"],
          ekranlar: [
            { resim: "projeler/melweather-giris.webp", ad: "Giriş" },
            { resim: "projeler/melweather-ana-ekran.webp", ad: "Ana ekran" },
            { resim: "projeler/melweather-anlar.webp", ad: "Paylaşımlar" },
            { resim: "projeler/melweather-widget.webp", ad: "Widget" },
          ] },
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
