/* Akademik bölümündeki çerçeveli sertifika ve belgeler. */
const belgeAlani = (() => {
  const { duzenle, dugme } = Yukleme;
  const CERCEVE = ["gorev", "dantel", "gece", "bahce", "kareli"];
  const bos = i => ({ resim: "", ad: "", tarih: "", cerceve: i % CERCEVE.length });
  let belgeler = [], kok, liste, durum, resimler = {};
  const bildir = m => { if (durum) durum.textContent = m; };

  async function kaydet() {
    try { await Yukleme.yaz("belgeler", belgeler); }
    catch { bildir("Kaydedilemedi: tarayıcının depolama alanı kapalı ya da dolu."); }
  }
  // İlk dosya seçilen çerçeveye, kalanlar sıradaki boş çerçevelere girer
  async function ekle(b, dosyalar) {
    let tamam = 0, hata = "";
    for (const [i, d] of dosyalar.entries()) {
      bildir(`Hazırlanıyor: ${i + 1}/${dosyalar.length}`);
      try {
        const resim = await Yukleme.resmeCevir(d, 1700);
        let hedef = i === 0 && b ? b : belgeler.find(x => !x.resim);
        if (!hedef) belgeler.push(hedef = bos(belgeler.length));
        hedef.resim = resim;
        if (!hedef.ad) hedef.ad = d.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").slice(0, 60);
        tamam++;
      } catch (e) { hata = `${d.name}: ${e.message}`; }
    }
    ciz();
    bildir(hata || (tamam === 1 ? "Belge çerçevelendi." : `${tamam} belge çerçevelendi.`));
    if (tamam) kaydet();
  }
  const sec = b => Yukleme.sec("image/*,application/pdf,.pdf", true, d => ekle(b, d));

  function cerceveResmi(ad) {
    return resimler[ad] ||= `url(${Piksel.cerceve(ad).toDataURL()})`;
  }
  function alan(b, ozellik, etiket, enCok, satir) {
    if (!duzenle) return el("p", "belge-" + ozellik, b[ozellik]);
    const y = el(satir ? "textarea" : "input", "belge-" + ozellik);
    if (satir) y.rows = satir;
    y.value = b[ozellik]; y.maxLength = enCok; y.placeholder = etiket;
    y.setAttribute("aria-label", etiket);
    y.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); y.blur(); } };
    y.oninput = () => { b[ozellik] = y.value; };
    y.onchange = kaydet;
    return y;
  }
  function kart(b) {
    const tur = CERCEVE[b.cerceve % CERCEVE.length], dis = el("div", "belge"), ic = el("div", `belge-cerceve ${tur}`);
    dis.setAttribute("role", "listitem");
    ic.style.borderImageSource = cerceveResmi(tur);
    if (b.resim) {
      const d = dugme("", () => Yukleme.buyut(b.resim, [b.ad, b.tarih].filter(Boolean).join(" · ")), "belge-resim"), i = el("img");
      d.setAttribute("aria-label", `${b.ad || "Belge"}: büyüt`);
      i.src = b.resim; i.alt = b.ad || "Belge";
      d.append(i);
      ic.append(d, alan(b, "ad", "Belgenin adı", 60, 2), alan(b, "tarih", "Kurum, tarih", 60));
      if (/^https?:/.test(b.link || "")) {
        const a = el("a", "belge-link", "Belgeyi doğrula");
        a.href = b.link; a.target = "_blank"; a.rel = "noopener";
        a.setAttribute("aria-label", `${b.ad || "Belge"}: resmî sitede doğrula`);
        ic.append(a);
      }
    } else {
      const d = dugme("", () => sec(b), "belge-bos"), s = el("span", "belge-ikonlar");
      s.append(...["parsomen", "ask", "kilic"].map(x => Yukleme.tuval(Piksel.cikartma(x))));
      d.append(s, el("b", "", "BELGE EKLE"), el("small", "", "Görsel ya da PDF"));
      ic.append(d);
    }
    dis.append(ic);
    if (duzenle) {
      const is = el("div", "kart-islem");
      is.append(dugme("Çerçeve değiştir", () => { b.cerceve = (b.cerceve + 1) % CERCEVE.length; ciz(); kaydet(); }));
      is.append(dugme("Sil", () => {
        if (b.resim && !confirm("Bu belge sayfadan silinsin mi?")) return;
        if (b.resim && !b.resim.startsWith("data:")) depo.koy("silinenBelgeler", [...depo.al("silinenBelgeler", []), b.resim]);
        belgeler = belgeler.filter(x => x !== b); ciz(); kaydet();
      }));
      dis.append(is);
      Yukleme.birak(dis, d => ekle(b, d));
    }
    return dis;
  }
  function ciz() {
    liste.replaceChildren(...belgeler.map(kart));
    kok.hidden = !duzenle && !belgeler.length;
  }
  function kur() {
    kok = el("section", "belge-alani");
    const baslik = el("h3", "ara-baslik", "Sertifikalar ve belgeler");
    baslik.id = "belge-baslik"; kok.setAttribute("aria-labelledby", baslik.id);
    liste = el("div", "belgeler"); liste.setAttribute("role", "list");
    kok.append(baslik, liste);
    if (duzenle) {
      durum = el("p", "kart-durum"); durum.setAttribute("role", "status");
      const alt = el("div", "panel-alt");
      alt.append(
        dugme("YENİ ÇERÇEVE", () => { belgeler.push(bos(belgeler.length)); ciz(); kaydet(); }, "hap"),
        dugme("YAYIN DOSYASINI İNDİR", () => {
          const dolu = belgeler.filter(b => b.resim);
          if (!dolu.length) return bildir("Önce en az bir belge ekle.");
          Yukleme.indir("belgeler.js", "BELGELER", dolu);
          bildir("İndirildi. Site klasöründeki belgeler.js dosyasının yerine koy.");
        }, "hap"));
      kok.append(durum, alt, el("p", "panel-not", "Belgeler şimdilik bu tarayıcıda duruyor. Siteyi yayınlarken bu dosyayı indirip site klasörüne koy."));
    }
    kok.hidden = !duzenle;
    (async () => {
      const kayit = duzenle ? await Yukleme.oku("belgeler") : null;
      belgeler = kayit || (window.BELGELER || []).map(b => ({ ...b }));
      // Dosyaya sonradan eklenen belgeler, tarayıcıda kayıt olsa da görünsün
      if (kayit) {
        const silinen = depo.al("silinenBelgeler", []);
        const yeni = (window.BELGELER || []).filter(b => !b.resim.startsWith("data:") && !silinen.includes(b.resim) && !belgeler.some(x => x.resim === b.resim));
        belgeler = [...yeni.map(b => ({ ...b })), ...belgeler];
      }
      if (duzenle && !kayit) while (belgeler.length < 4) belgeler.push(bos(belgeler.length));
      ciz();
    })();
  }
  return () => { if (!kok) kur(); return kok; };
})();
