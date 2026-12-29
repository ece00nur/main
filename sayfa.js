const $ = s => document.querySelector(s);
const el = (ad, sinif, metin) => {
  const e = document.createElement(ad);
  if (sinif) e.className = sinif;
  if (metin != null) e.textContent = metin;
  return e;
};
const depo = {
  al(a, v) { try { return JSON.parse(localStorage.getItem(a)) ?? v; } catch { return v; } },
  koy(a, v) { try { localStorage.setItem(a, JSON.stringify(v)); return true; } catch { return false; } },
};
function ikonCiz(tuval, ad) {
  const kaynak = Piksel.ikon(ad).c;
  tuval.width = tuval.height = 22;
  tuval.getContext("2d").drawImage(kaynak, 0, 0);
}
document.querySelectorAll("canvas.ikon").forEach(c => ikonCiz(c, c.dataset.ikon));

/* ---------- ÜST BİLGİLER ---------- */
$("#isim").textContent = ICERIK.isim;
$("#durum").textContent = ICERIK.durum;
for (const { ad, deger } of ICERIK.kalpler) {
  const satir = el("div"), dd = el("dd");
  dd.setAttribute("aria-label", `5 üzerinden ${deger}`);
  for (let i = 0; i < 5; i++) dd.append(el("i", i < deger ? "dolu" : "", "♥"));
  satir.append(el("dt", "", ad), dd);
  $("#kalpler").append(satir);
}
function saatYaz() {
  const d = new Date();
  $("#tarih").textContent = d.toLocaleDateString("tr-TR", { day: "2-digit", month: "2-digit" }).replace(".", "/");
  $("#saat").textContent = d.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
}
saatYaz(); setInterval(saatYaz, 5000);

/* ---------- BÖLÜMLER ---------- */
for (const b of ICERIK.bolumler) {
  const d = el("button", "kutu"), c = el("canvas", "ikon");
  c.setAttribute("aria-hidden", "true");
  ikonCiz(c, b.ikon);
  d.dataset.id = b.id;
  d.append(c, el("span", "", b.ad));
  d.onclick = () => bolumAc(b.id);
  $("#kutular").append(d);

  const m = el("button", "hap", b.ad);
  m.onclick = () => { $("#menu").close(); basla(b.id); };
  $("#menu-liste").append(m);
}
function bolumAc(id) {
  const b = ICERIK.bolumler.find(x => x.id === id) || ICERIK.bolumler[0];
  document.querySelectorAll(".kutu").forEach(k => k.setAttribute("aria-current", k.dataset.id === b.id));
  const liste = el("ul");
  // Doldurulmamış örnek kayıtlar yayında görünmez
  const kayitlar = b.kayitlar.filter(k => Yukleme.duzenle || !k.baslik.startsWith("["));
  if (!kayitlar.length && !b.fotokartlar && !b.belgeler) liste.append(el("li", "", "Yakında burada!"));
  for (const k of kayitlar) {
    const li = el("li"), ust = el("div", "kayit-ust");
    let baslik = el("h3", "", k.baslik);
    if (k.link) {
      const a = el("a", "", k.baslik);
      a.href = k.link;
      if (/^https?:/.test(k.link)) { a.target = "_blank"; a.rel = "noopener"; }
      baslik = el("h3"); baslik.append(a);
    }
    ust.append(baslik);
    if (k.tarih) ust.append(el("span", "", k.tarih));
    li.append(ust, el("p", "", k.metin));
    if (k.etiketler) {
      const e = el("div", "etiketler");
      e.append(...k.etiketler.map(x => el("span", "", x)));
      li.append(e);
    }
    liste.append(li);
  }
  $("#icerik").replaceChildren(el("h2", "", b.ad), el("p", "giris", b.giris), ...(b.fotokartlar ? [fotoKlasoru()] : []), liste, ...(b.belgeler ? [belgeAlani()] : []));
  history.replaceState(null, "", "#" + b.id);
}

/* ---------- BAŞLIK HARFLERİ ---------- */
{
  const h1 = $("h1"), yurut = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT), metinler = [];
  const okunus = h1.textContent;
  while (yurut.nextNode()) metinler.push(yurut.currentNode);
  let sira = 0;
  for (const m of metinler) m.replaceWith(...[...m.data].map(h => {
    if (!h.trim()) return h;
    const b = el("b", "harf", h);
    b.style.animationDelay = `${-sira++ * 0.37}s`;
    return b;
  }));
  const gorsel = el("span");
  gorsel.setAttribute("aria-hidden", "true");
  gorsel.append(...h1.childNodes);
  h1.append(el("span", "okuyucu", okunus), gorsel);
}

/* ---------- ANİMASYON ---------- */
const manzara = Piksel.Manzara($("#baslangic-tuval")), oda = Piksel.Oda($("#oda"));
Piksel.kapak($("#kapak"));
let hareketli = depo.al("hareket", !matchMedia("(prefers-reduced-motion: reduce)").matches);
let baslangicta = true, sonKare = 0;
document.body.classList.toggle("hareketsiz", !hareketli);
const ciz = t => (baslangicta ? manzara : oda).ciz(t);
function boyutla() { manzara.boyutla(); oda.boyutla(); ciz(performance.now()); }
addEventListener("resize", boyutla);
function kare(t) {
  if (hareketli && t - sonKare > (baslangicta ? 45 : 80)) { sonKare = t; ciz(t); }
  requestAnimationFrame(kare);
}
boyutla(); requestAnimationFrame(kare);

/* ---------- ODADA DOKUNMA ---------- */
const odaTuval = $("#oda"), balon = $("#balon");
let balonZaman, sonDokunma = 0;
function balonGoster(metin, x, y, sure) {
  if (!metin) return;
  balon.textContent = metin;
  // Sayfanın kenarından taşmasın, ucu yine konuşanı göstersin
  const g = odaTuval.parentElement.clientWidth, yari = balon.offsetWidth / 2 + 8;
  const hedef = odaTuval.offsetLeft + x, sol = Math.max(yari, Math.min(g - yari, hedef));
  balon.style.left = sol + "px";
  balon.style.top = odaTuval.offsetTop + y - 8 + "px";
  balon.style.setProperty("--uc", Math.max(16 - yari, Math.min(yari - 28, hedef - sol)) + "px");
  balon.classList.remove("yeni"); void balon.offsetWidth; balon.classList.add("yeni");
  balonKapat(sure);
}
function balonKapat(sure) {
  clearTimeout(balonZaman);
  balonZaman = setTimeout(() => { balon.textContent = ""; if (!hareketli && !baslangicta) ciz(performance.now()); }, sure);
}
function odaTepki(x, y) {
  const t = performance.now(), s = oda.dokun(x, y, t);
  if (!s) return;
  const sozler = ICERIK.tepkiler?.[s.ad] || [];
  balonGoster(sozler[s.sira % sozler.length], s.x, s.y, s.sure);
  depo.koy("dokundu", true);
  if (!hareketli) ciz(t + 400);
}
const odaNokta = e => {
  const k = odaTuval.getBoundingClientRect();
  return [(e.clientX - k.left) * odaTuval.width / k.width, (e.clientY - k.top) * odaTuval.height / k.height];
};
odaTuval.addEventListener("click", e => { if (performance.now() - sonDokunma > 250) odaTepki(...odaNokta(e)); });
odaTuval.addEventListener("pointermove", e => {
  if (!e.buttons) return;
  const [x, y] = odaNokta(e);
  if (oda.bul(x, y) !== "kedi") return;
  sonDokunma = performance.now();
  if (!balon.textContent) odaTepki(x, y);
  else { oda.oksa(x, y, sonDokunma); balonKapat(1800); }
});
document.querySelectorAll("[data-dokun]").forEach(b => b.onclick = () => odaTepki(...oda.yerler()[b.dataset.dokun]));
function odaSelam() {
  if (depo.al("dokundu", false)) return;
  setTimeout(() => { if (!baslangicta && !balon.textContent) balonGoster(ICERIK.tepkiler?.selam?.[0], ...oda.yerler().selam, 5000); }, 1200);
}

/* ---------- EKRAN GEÇİŞİ ---------- */
function ekran(bas) {
  baslangicta = bas;
  document.body.classList.toggle("baslangicta", bas);
  $("#baslangic").inert = !bas;
  $("#ana").inert = bas;
  scrollTo(0, 0);
  boyutla();
  balon.textContent = "";
  if (!bas) odaSelam();
}
function basla(id) {
  bolumAc(id);
  ekran(false);
  $("#icerik").focus({ preventScroll: true });
}
$("#start").onclick = () => basla(ICERIK.bolumler[0].id);
$("#geri").onclick = () => { history.replaceState(null, "", location.pathname + location.search); ekran(true); $("#start").focus(); };
$("#menu-ac").onclick = () => $("#menu").showModal();
document.querySelectorAll("[data-ayar-ac]").forEach(b => b.onclick = () => $("#ayarlar").showModal());
$("#hareket").checked = hareketli;
$("#hareket").onchange = e => { hareketli = e.target.checked; document.body.classList.toggle("hareketsiz", !hareketli); depo.koy("hareket", hareketli); };

/* ---------- ŞARKI KUTUSU ---------- */
// Özgün kısa melodiler. Her sayı bir nota (MIDI), 0 = sus. Akorlar 8 adımda bir değişir.
const MELODILER = [
  { hiz: 230, dalga: "triangle", akor: [[48, 55, 64], [45, 52, 60], [41, 48, 57], [43, 50, 59]],
    nota: [76, 0, 79, 0, 83, 0, 79, 76, 72, 0, 76, 0, 81, 0, 0, 0, 77, 0, 81, 0, 84, 83, 81, 0, 79, 0, 74, 0, 71, 0, 0, 0,
           76, 0, 79, 0, 84, 0, 83, 79, 81, 0, 76, 0, 72, 0, 0, 0, 69, 72, 77, 0, 76, 0, 72, 0, 74, 0, 79, 0, 72, 0, 0, 0] },
  { hiz: 170, dalga: "square", akor: [[50, 57, 66], [47, 54, 62], [43, 50, 59], [45, 52, 61]],
    nota: [78, 81, 0, 78, 74, 0, 76, 0, 78, 0, 74, 71, 0, 74, 0, 0, 79, 0, 78, 74, 0, 71, 74, 0, 76, 0, 81, 0, 76, 0, 0, 0,
           78, 81, 0, 86, 85, 0, 81, 0, 83, 0, 81, 78, 0, 74, 0, 0, 71, 74, 79, 0, 78, 0, 76, 0, 74, 0, 0, 0, 0, 0, 0, 0] },
  { hiz: 290, dalga: "sine", akor: [[45, 52, 60], [41, 48, 57], [48, 55, 64], [40, 47, 56]],
    nota: [72, 0, 0, 76, 0, 0, 74, 72, 69, 0, 0, 0, 72, 0, 0, 0, 67, 0, 0, 72, 0, 76, 0, 0, 71, 0, 0, 0, 68, 0, 0, 0,
           81, 0, 0, 79, 0, 76, 0, 0, 77, 0, 76, 0, 72, 0, 0, 0, 74, 0, 76, 0, 72, 0, 67, 0, 69, 0, 0, 0, 0, 0, 0, 0] },
];
const calar = { sira: 0, adim: 0, caliyor: false, zaman: null };
let sesDuzeyi = depo.al("ses", 50), ctx, ana;
const dosya = new Audio();
let spotify = null, spotifyKonum = { position: 0, duration: 0 }, bastan = false, durmaAni = 0;
const sarki = () => ICERIK.sarkilar[calar.sira];

function nota(midi, sure, guc, dalga) {
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
  o.type = dalga; o.frequency.value = 440 * 2 ** ((midi - 69) / 12);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(guc, t + .015);
  g.gain.exponentialRampToValueAtTime(.0001, t + sure);
  o.connect(g).connect(ana); o.start(t); o.stop(t + sure);
}
function adimCal() {
  const m = MELODILER[sarki().melodi], s = calar.adim, akor = m.akor[(s >> 3) % 4];
  if (m.nota[s]) nota(m.nota[s], .7, m.dalga === "square" ? .07 : .22, m.dalga);
  if (s % 2 === 0) nota(akor[[0, 1, 2, 1][(s >> 1) % 4]], .6, .12, "triangle");
  calar.adim++;
  if (calar.adim >= m.nota.length) return sarkiSec(calar.sira + 1);
  $("#ilerleme").value = calar.adim / m.nota.length * 1000;
}
async function cal() {
  clearInterval(calar.zaman);
  calar.caliyor = true;
  if (sarki().dosya) {
    try { await dosya.play(); }
    catch (e) {
      if (e.name === "AbortError") return;
      calar.caliyor = false;
      $("#sarki-ad").textContent = "DOSYA AÇILAMADI";
    }
  } else {
    if (!ctx) { ctx = new AudioContext(); ana = ctx.createGain(); ana.connect(ctx.destination); }
    ctx.resume(); sesAyarla();
    calar.zaman = setInterval(adimCal, MELODILER[sarki().melodi].hiz);
  }
  calarGoster();
}
function duraklat() { clearInterval(calar.zaman); dosya.pause(); calar.caliyor = false; calarGoster(); }
function sarkiSec(i) {
  const calsin = calar.caliyor, n = ICERIK.sarkilar.length;
  clearInterval(calar.zaman); dosya.pause();
  calar.sira = (i + n) % n; calar.adim = 0;
  $("#ilerleme").value = 0;
  $("#sarki-ad").textContent = sarki().ad;
  $("#sarki-sira").textContent = `${calar.sira + 1}/${n}`;
  if (sarki().dosya) dosya.src = sarki().dosya;
  if (calsin) cal();
}
function calarGoster() {
  $("#cal").classList.toggle("caliyor", calar.caliyor);
  $("#cal").setAttribute("aria-label", calar.caliyor ? "Duraklat" : "Çal");
  const b = $("[data-ses-dugmesi]");
  b.textContent = calar.caliyor ? "SES: AÇIK" : "SES: KAPALI";
  b.setAttribute("aria-pressed", calar.caliyor);
}
function sesAyarla() { dosya.volume = sesDuzeyi / 100; if (ana) ana.gain.value = sesDuzeyi / 100; }
// Pikselli çalarda Spotify şarkıları arasında gezinme
const spListe = (ICERIK.spotifySarkilar || []).map(s => ({ ...s, uri: "spotify:track:" + (/track[/:]([A-Za-z0-9]{22})/.exec(s.link) || [])[1] })).filter(s => !s.uri.endsWith("undefined"));
let spSira = 0, spEnSon = 0, spYukleniyor = 0;
function spYaz() {
  const s = spListe[spSira];
  $("#sarki-ad").textContent = s.ad.toLocaleUpperCase("tr");
  $("#sarki-sanatci").textContent = s.sanatci || "";
  $("#sarki-sira").textContent = `${spSira + 1}/${spListe.length}`;
  $("#ilerleme").value = 0;
}
function spSec(i, calsin = calar.caliyor) {
  spSira = (i + spListe.length) % spListe.length;
  spEnSon = 0; bastan = false; spYukleniyor = Date.now();
  spotifyKonum = { position: 0, duration: 0 };
  spYaz();
  spotify.loadUri(spListe[spSira].uri);
  if (calsin) spotify.play();
}
const gez = yon => spotify && spListe.length ? spSec(spSira + yon) : sarkiSec(calar.sira + yon);

const calDegis = () => {
  if (!spotify) return calar.caliyor ? duraklat() : cal();
  if (calar.caliyor) spotify.pause();
  else if (bastan) spotify.restart();
  else if (spotifyKonum.position > 0) spotify.resume();
  else spotify.play();
};
$("#cal").onclick = $("[data-ses-dugmesi]").onclick = calDegis;
$("#durdur").onclick = () => {
  if (spotify) { bastan = true; durmaAni = Date.now(); spotify.pause(); $("#ilerleme").value = 0; return; }
  duraklat(); sarkiSec(calar.sira);
};
$("#onceki").onclick = () => gez(-1);
$("#sonraki").onclick = () => gez(1);
$("#ilerleme").oninput = e => {
  const o = e.target.value / 1000;
  if (spotify) return spotify.seek(Math.floor(o * spotifyKonum.duration / 1000));
  if (sarki().dosya) { if (dosya.duration) dosya.currentTime = o * dosya.duration; }
  else calar.adim = Math.min(63, Math.floor(o * 64));
};
dosya.ontimeupdate = () => { if (dosya.duration) $("#ilerleme").value = dosya.currentTime / dosya.duration * 1000; };
dosya.onended = () => sarkiSec(calar.sira + 1);
$("#ses-duzeyi").value = sesDuzeyi;
$("#ses-duzeyi").oninput = e => { sesDuzeyi = +e.target.value; depo.koy("ses", sesDuzeyi); sesAyarla(); };
sesAyarla(); sarkiSec(0);

/* Spotify: hazır olana kadar melodiler devrede kalır, böylece açılmazsa kutu boş kalmaz. */
function spotifyBagla(link) {
  const m = /(playlist|album|track|artist|show|episode)[/:]([A-Za-z0-9]{22})/.exec(link);
  if (!m) { $("#sarki-ad").textContent = "SPOTIFY LİNKİ HATALI"; return; }
  const [, tur, id] = m;
  const pikselli = spListe.length > 0;
  const goster = acik => {
    $(".calar").classList.toggle("spotifyli", acik);
    $(".calar").classList.toggle("pikselli", acik && pikselli);
    $("#spotify-kutu").hidden = !acik;
    $("#cekmece").hidden = $("#spotify-link").hidden = !(acik && pikselli);
  };
  $("#spotify-link").href = `https://open.spotify.com/${tur}/${id}`;
  const cekmece = acik => {
    $(".calar").classList.toggle("cekmece-acik", acik);
    $("#spotify-kutu").inert = pikselli && !acik;
    $("#cekmece").setAttribute("aria-expanded", acik);
    $("#cekmece").setAttribute("aria-label", acik ? "Spotify kutucuğunu gizle" : "Spotify kutucuğunu göster");
  };
  $("#cekmece").onclick = () => { const a = !$(".calar").classList.contains("cekmece-acik"); cekmece(a); depo.koy("cekmece", a); };
  cekmece(depo.al("cekmece", false));
  goster(true);
  // Spotify açılmazsa melodili kutuya geri dön
  setTimeout(() => { if (!spotify) goster(false); }, 12000);
  window.onSpotifyIframeApiReady = api => {
    api.createController($("#spotify-yer"), { uri: pikselli ? spListe[0].uri : `spotify:${tur}:${id}`, width: "100%", height: 80 }, c => {
      c.addListener("ready", () => {
        if (spotify) return;
        duraklat();
        spotify = c;
        goster(true);
        $("#sarki-ad").textContent = "SPOTIFY";
        $("#sarki-sira").textContent = "";
        $("#ilerleme").value = 0;
        $("#ses-satiri").hidden = true; // Spotify ses düzeyini dışarıdan değiştirtmiyor
        if (pikselli) return spYaz();
        fetch(`https://open.spotify.com/oembed?url=https://open.spotify.com/${tur}/${id}`)
          .then(r => r.json()).then(o => { if (o.title) $("#sarki-ad").textContent = o.title; }).catch(() => {});
      });
      c.addListener("playback_update", ({ data }) => {
        if (pikselli) {
          if (data.playingURI && data.playingURI !== spListe[spSira].uri) return; // eski şarkının geciken bilgisi
          if (!data.isPaused) spEnSon = Math.max(spEnSon, data.position);
          // Şarkı bittiyse sıradakine geç
          const bitti = data.position >= data.duration - 50 || (data.isPaused && !data.position && spEnSon > data.duration - 1500);
          if (bitti && data.duration && Date.now() - spYukleniyor > 3000) return spSec(spSira + 1, true);
        }
        spotifyKonum = data;
        if (!data.isPaused && (!calar.caliyor || Date.now() - durmaAni > 1000)) bastan = false; // yeniden çalıyor
        calar.caliyor = !data.isPaused;
        if (data.duration && !bastan) $("#ilerleme").value = data.position / data.duration * 1000;
        calarGoster();
      });
    });
  };
  const s = el("script");
  s.src = "https://open.spotify.com/embed/iframe-api/v1";
  s.async = true;
  s.onerror = () => goster(false);
  document.head.append(s);
}
if (ICERIK.spotify) spotifyBagla(ICERIK.spotify);

/* ---------- KUTUYU TAŞIMA ---------- */
{
  const kutu = $(".calar"), tut = $("#calar-tut");
  let yer = depo.al("kutuYeri", { x: 0, y: 0 }), bas = null;
  function tasi(x, y) {
    // Kutunun taşınmamış hâline göre sayfanın dışına çıkmasını engelle
    const k = kutu.getBoundingClientRect(), a = $("#ana").getBoundingClientRect(), p = 6;
    const sol = k.left - yer.x - a.left, ust = k.top - yer.y - a.top;
    const sinir = (d, enAz, enCok) => Math.round(Math.max(enAz, Math.min(d, Math.max(enAz, enCok))));
    yer = { x: sinir(x, p - sol, a.width - k.width - p - sol), y: sinir(y, p - ust, a.height - k.height - p - ust) };
    kutu.style.transform = yer.x || yer.y ? `translate(${yer.x}px, ${yer.y}px)` : "";
  }
  const kaydet = () => depo.koy("kutuYeri", yer);
  tut.onpointerdown = e => {
    if (e.button || e.target.closest("a, button")) return;
    tut.setPointerCapture(e.pointerId);
    bas = { x: e.pageX - yer.x, y: e.pageY - yer.y };
    kutu.classList.add("tasiniyor");
  };
  tut.onpointermove = e => { if (bas) tasi(e.pageX - bas.x, e.pageY - bas.y); };
  tut.onlostpointercapture = () => { bas = null; kutu.classList.remove("tasiniyor"); kaydet(); };
  tut.ondblclick = e => {
    if (e.target.closest("a, button")) return; tasi(0, 0); kaydet(); };
  tut.onkeydown = e => {
    const yon = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key];
    if (!yon) return;
    e.preventDefault();
    tasi(yer.x + yon[0], yer.y + yon[1]); kaydet();
  };
  const yerlestir = () => { const { x, y } = yer; kutu.style.transform = `translate(${x}px, ${y}px)`; tasi(x, y); };
  yerlestir();
  addEventListener("resize", yerlestir);
}

/* ---------- YORUMLAR ---------- */
// Şimdilik yalnızca bu tarayıcıda saklanır. Herkesin görmesi için bir sunucuya bağlanmalı.
let yorumlar = depo.al("yorumlar", []);
function yorumSatiri(y, sahip) {
  const li = el("li", sahip ? "sahip" : ""), c = el("canvas", "ikon"), g = el("div");
  c.setAttribute("aria-hidden", "true");
  ikonCiz(c, sahip ? "defter" : "kalp");
  const ust = el("p", "kim", y.isim + (y.zaman ? ` [${new Date(y.zaman).toLocaleString("tr-TR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}]` : ""));
  g.append(ust, el("p", "balon", y.metin));
  li.append(c, g);
  if (!sahip) {
    const sil = el("button", "sil", "×");
    sil.setAttribute("aria-label", `${y.isim} adlı kişinin yorumunu sil`);
    sil.onclick = () => { yorumlar = yorumlar.filter(x => x !== y); depo.koy("yorumlar", yorumlar); yorumCiz(); };
    li.append(sil);
  }
  return li;
}
function yorumCiz() {
  const l = $("#yorum-liste");
  l.replaceChildren(yorumSatiri({ isim: ICERIK.isim, metin: "Hoş geldin! Bana bir not bırakır mısın? (Notlar şimdilik yalnızca senin tarayıcında görünür. Bana ulaşmak için İletişim'e bak.)" }, true), ...yorumlar.map(y => yorumSatiri(y)));
  $("#yorum-sayi").textContent = yorumlar.length ? `(${yorumlar.length})` : "";
  l.scrollTop = l.scrollHeight;
}
function yorumGoster(acik) {
  $("#yorum").classList.toggle("kapali", !acik);
  $("#yorum-ac").setAttribute("aria-expanded", acik);
}
$("#yorum-ac").onclick = () => yorumGoster($("#yorum").classList.contains("kapali"));
$("#kalp-ekle").onclick = () => { $("#yorum-metin").setRangeText("♥", $("#yorum-metin").selectionStart, $("#yorum-metin").selectionEnd, "end"); $("#yorum-metin").focus(); };
$("#yorum-metin").onkeydown = e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $("#yorum-form").requestSubmit(); } };
$("#yorum-form").onsubmit = e => {
  e.preventDefault();
  const isim = $("#yorum-isim").value.trim(), metin = $("#yorum-metin").value.trim();
  if (!isim || !metin) return;
  yorumlar.push({ isim, metin, zaman: Date.now() });
  depo.koy("yorumlar", yorumlar);
  $("#yorum-metin").value = "";
  yorumCiz();
};
yorumCiz();
yorumGoster(innerWidth >= 1300);

// Adreste bölüm varsa (ör. #projeler) doğrudan oradan aç
const ilk = { sertifikalar: "akademik" }[location.hash.slice(1)] || location.hash.slice(1); // eski portfolyo linkleri de çalışsın
if (ICERIK.bolumler.some(b => b.id === ilk)) basla(ilk);
