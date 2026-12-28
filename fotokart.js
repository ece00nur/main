/* Günlük bölümündeki klasör ve fotokartlar.
   Düzenleme düğmeleri yalnızca kendi bilgisayarında görünür; yayındaki sitede ziyaretçiler sadece bakar. */
const fotoKlasoru = (() => {
  const { duzenle, dugme } = Yukleme;
  const TASARIM = [
    { renk: "mavi", cikartma: ["cicek", "atac"], egim: -2.5 },
    { renk: "pembe", cikartma: ["kedi", "fiyonk"], egim: 2 },
    { renk: "lila", cikartma: ["yildiz", "cicek"], egim: 1.5 },
    { renk: "nane", cikartma: ["kiraz", "atac"], egim: -2 },
    { renk: "sari", cikartma: ["fiyonk", "kedi"], egim: -1.5 },
    { renk: "seftali", cikartma: ["cicek", "yildiz"], egim: 2.5 },
  ];
  const bos = () => ({ foto: "", yazi: "" });
  let kartlar = null, acik = false;

  async function yukle() {
    const kayit = duzenle ? await Yukleme.oku("kartlar") : null;
    kartlar = kayit || (window.FOTOKARTLAR || []).map(k => ({ ...k }));
    if (duzenle) while (!kayit && kartlar.length < TASARIM.length) kartlar.push(bos());
    else kartlar = kartlar.filter(k => k.foto);
  }
  async function kaydet() {
    try { await Yukleme.yaz("kartlar", kartlar); }
    catch { bildir("Kaydedilemedi: tarayıcının depolama alanı kapalı ya da dolu."); }
  }

  const sec = k => Yukleme.sec("image/*", false, d => fotoKoy(k, d[0]));
  async function fotoKoy(k, dosya) {
    try { k.foto = await Yukleme.resmeCevir(dosya, 1100); }
    catch (e) { return bildir(e.message); }
    bildir("Fotoğraf eklendi.");
    ciz(); kaydet();
  }

  let kok, panel, liste, durum, sayi;
  const bildir = m => { if (durum) durum.textContent = m; };
  const cikartmaTuval = (ad, sinif) => Yukleme.tuval(Piksel.cikartma(ad), "cikartma " + sinif);

  function kart(k, i) {
    const t = TASARIM[i % TASARIM.length], ad = `${i + 1}. fotokart`;
    const dis = el("div", `kart ${t.renk}`), on = el("div", "kart-on");
    dis.setAttribute("role", "listitem");
    dis.style.setProperty("--egim", t.egim + "deg");
    const bas = el("div", "kart-bas", ICERIK.isim.toLocaleLowerCase("tr"));
    const nokta = el("i"); nokta.setAttribute("aria-hidden", "true"); bas.append(nokta);

    let foto;
    if (k.foto) {
      foto = dugme("", () => Yukleme.buyut(k.foto, k.yazi), "kart-foto");
      foto.setAttribute("aria-label", `${ad}: büyüt`);
      const img = el("img"); img.src = k.foto; img.alt = k.yazi || "Fotoğraf"; foto.append(img);
    } else {
      foto = dugme("", () => sec(k), "kart-foto bos");
      foto.setAttribute("aria-label", `${ad}: fotoğraf ekle`);
      foto.append(el("b", "", "+"), el("span", "", "Fotoğraf ekle"));
    }
    const alt = el("div", "kart-alt"), simge = el("div", "kart-simge");
    simge.setAttribute("aria-hidden", "true");
    simge.innerHTML = '<svg viewBox="0 0 11 10"><path class="kalp" d="M1 1h4v1h1V1h4v4H9v1H8v1H7v1H6v1H5V8H4V7H3V6H2V5H1z"/></svg><svg viewBox="0 0 11 10"><path d="M2 0h7v1H2zM1 1h1v5H1zM9 1h1v5H9zM2 6h2v1H2zM6 6h3v1H6zM4 7h1v2H4zM5 7h1v1H5z"/></svg><svg viewBox="0 0 11 10"><path d="M0 1h11v1H0zM1 2h1v1H1zM2 3h2v1H2zM4 4h1v4H4zM9 2h1v2H9zM8 4h1v2H8zM7 6h1v2H7zM5 8h2v1H5zM5 4h1v1H5zM6 3h2v1H6z"/></svg>';
    alt.append(simge);
    if (duzenle) {
      const y = el("input", "kart-yazi");
      y.value = k.yazi; y.maxLength = 32; y.placeholder = "Bir not yaz...";
      y.setAttribute("aria-label", `${ad} notu`);
      y.oninput = () => { k.yazi = y.value; };
      y.onchange = kaydet;
      alt.append(y);
    } else alt.append(el("p", "kart-yazi", k.yazi));
    on.append(bas, foto, alt, cikartmaTuval(t.cikartma[0], "c1"), cikartmaTuval(t.cikartma[1], "c2"));
    dis.append(on);

    if (duzenle) {
      const islem = el("div", "kart-islem");
      if (k.foto) islem.append(dugme("Değiştir", () => sec(k)), dugme("Fotoğrafı kaldır", () => {
        if (!confirm("Bu fotoğraf karttan kaldırılsın mı?")) return;
        k.foto = ""; ciz(); kaydet();
      }));
      else islem.append(dugme("Kartı sil", () => { kartlar = kartlar.filter(x => x !== k); ciz(); kaydet(); }));
      dis.append(islem);
      Yukleme.birak(dis, d => fotoKoy(k, d[0]));
    }
    return dis;
  }
  function ciz() {
    liste.replaceChildren(...kartlar.map(kart));
    if (!kartlar.length) liste.append(el("p", "", duzenle ? "Hiç kart yok, aşağıdan ekleyebilirsin." : "Henüz fotoğraf yok."));
    const n = kartlar.filter(k => k.foto).length;
    sayi.textContent = n ? `${n} fotoğraf` : "Henüz boş";
  }
  function indir() {
    const dolu = kartlar.filter(k => k.foto);
    if (!dolu.length) return bildir("Önce en az bir fotoğraf ekle.");
    Yukleme.indir("fotokartlar.js", "FOTOKARTLAR", dolu);
    bildir("İndirildi. Site klasöründeki fotokartlar.js dosyasının yerine koy.");
  }

  function kur() {
    kok = el("section", "klasor-alani");
    kok.setAttribute("aria-label", "Fotokartlar");
    const d = dugme("", () => { acik = !acik; goster(); }, "klasor"), c = Yukleme.tuval(Piksel.klasor());
    const resim = el("span", "klasor-resim"); resim.append(el("i"), el("i"), c);
    sayi = el("small");
    const yazi = el("span", "klasor-ad", "Fotokartlar"); yazi.append(sayi);
    d.append(resim, yazi);
    panel = el("div", "kart-panel"); panel.id = "kart-panel";
    d.setAttribute("aria-controls", panel.id);
    liste = el("div", "kartlar"); liste.setAttribute("role", "list");
    durum = el("p", "kart-durum"); durum.setAttribute("role", "status");
    panel.append(liste, durum);
    if (duzenle) {
      const alt = el("div", "panel-alt");
      alt.append(dugme("YENİ KART", () => { kartlar.push(bos()); ciz(); kaydet(); }, "hap"), dugme("YAYIN DOSYASINI İNDİR", indir, "hap"));
      panel.append(alt, el("p", "panel-not", "Fotoğraflar şimdilik bu tarayıcıda duruyor. Siteyi yayınlarken bu dosyayı indirip site klasörüne koy, herkes görsün."));
    }
    const goster = () => { panel.hidden = !acik; kok.classList.toggle("acik", acik); d.setAttribute("aria-expanded", acik); };
    kok.append(d, panel);
    goster();
    yukle().then(ciz);
  }
  return () => { if (!kok) kur(); return kok; };
})();
