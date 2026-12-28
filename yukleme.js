/* Fotokartların ve belgelerin ortak işleri: dosya seçme, küçültme, saklama, yayın dosyası. */
const Yukleme = (() => {
  // Düzenleme düğmeleri yalnızca kendi bilgisayarında görünür
  const duzenle = location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);

  /* Tarayıcı içi depo (görseller localStorage'a sığmaz) */
  function islem(tur, is) {
    return new Promise((tamam, hata) => {
      const ac = indexedDB.open("fotokart", 1);
      ac.onupgradeneeded = () => ac.result.createObjectStore("d");
      ac.onerror = () => hata(ac.error);
      ac.onsuccess = () => {
        const t = ac.result.transaction("d", tur), istek = is(t.objectStore("d"));
        t.oncomplete = () => { ac.result.close(); tamam(istek.result); };
        t.onerror = t.onabort = () => hata(t.error);
      };
    });
  }
  const oku = anahtar => islem("readonly", d => d.get(anahtar)).catch(() => null);
  const yaz = (anahtar, deger) => islem("readwrite", d => d.put(deger, anahtar));

  function sec(kabul, coklu, is) {
    const s = el("input");
    s.type = "file"; s.accept = kabul; s.multiple = coklu;
    s.onchange = () => { if (s.files.length) is([...s.files]); };
    s.click();
  }

  let pdfHazir;
  function pdfYukle() {
    return pdfHazir ||= new Promise((tamam, hata) => {
      const kok = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/", s = el("script");
      s.src = kok + "pdf.min.js";
      s.onload = () => { pdfjsLib.GlobalWorkerOptions.workerSrc = kok + "pdf.worker.min.js"; tamam(); };
      s.onerror = () => { pdfHazir = null; hata(new Error("PDF okuyucu yüklenemedi, internet bağlantını kontrol et.")); };
      document.head.append(s);
    });
  }
  // Görseli ya da PDF'in ilk sayfasını küçültülmüş JPG'ye çevirir
  async function resmeCevir(dosya, enBuyuk) {
    const c = el("canvas"), g = c.getContext("2d");
    const hazirla = (w, h) => { c.width = Math.round(w); c.height = Math.round(h); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); };
    if (dosya.type === "application/pdf" || /\.pdf$/i.test(dosya.name)) {
      await pdfYukle();
      let pdf;
      try { pdf = await pdfjsLib.getDocument({ data: await dosya.arrayBuffer(), isEvalSupported: false }).promise; }
      catch { throw new Error("Bu PDF açılamadı. Şifreli ya da bozuk olabilir."); }
      const sayfa = await pdf.getPage(1), b = sayfa.getViewport({ scale: 1 });
      const v = sayfa.getViewport({ scale: enBuyuk / Math.max(b.width, b.height) });
      hazirla(v.width, v.height);
      await sayfa.render({ canvasContext: g, viewport: v }).promise;
      pdf.destroy();
    } else {
      let r;
      try { r = await createImageBitmap(dosya); }
      catch { throw new Error("Bu dosya açılamadı. JPG, PNG ya da WEBP dene."); }
      const o = Math.min(1, enBuyuk / Math.max(r.width, r.height));
      hazirla(r.width * o, r.height * o);
      g.imageSmoothingQuality = "high";
      g.drawImage(r, 0, 0, c.width, c.height);
    }
    return c.toDataURL("image/jpeg", .87);
  }

  function indir(dosyaAdi, degisken, veri) {
    const a = el("a"), url = URL.createObjectURL(new Blob([`window.${degisken} = ${JSON.stringify(veri)};\n`], { type: "text/javascript" }));
    a.href = url; a.download = dosyaAdi; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  function buyut(src, yazi) {
    const d = $("#foto-buyuk"), i = d.querySelector("img");
    i.src = src; i.alt = yazi || "Görsel";
    d.querySelector("p").textContent = yazi;
    d.showModal();
  }
  function tuval(cizim, sinif) {
    const c = el("canvas", sinif);
    c.width = cizim.c.width; c.height = cizim.c.height;
    c.getContext("2d").drawImage(cizim.c, 0, 0);
    c.setAttribute("aria-hidden", "true");
    return c;
  }
  const dugme = (yazi, is, sinif = "kucuk") => { const d = el("button", sinif, yazi); d.type = "button"; d.onclick = is; return d; };
  function birak(hedef, is) {
    hedef.ondragover = e => { e.preventDefault(); hedef.classList.add("ustunde"); };
    hedef.ondragleave = () => hedef.classList.remove("ustunde");
    hedef.ondrop = e => { e.preventDefault(); hedef.classList.remove("ustunde"); if (e.dataTransfer.files.length) is([...e.dataTransfer.files]); };
  }
  return { duzenle, oku, yaz, sec, resmeCevir, indir, buyut, tuval, dugme, birak };
})();
