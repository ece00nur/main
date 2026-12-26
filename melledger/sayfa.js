const m = window.MELLEDGER;
const bul = (id) => document.getElementById(id);
if (m.yayinda) {
  bul("indir").href = "https://github.com/ece00nur/MelLedger/releases/latest/download/MelLedger-Kurulum.exe";
  bul("indir").removeAttribute("aria-disabled");
  bul("surum").textContent = `Sürüm ${m.surum}, ${m.boyut_mb} MB, Windows 10 ve 11`;
  bul("ozet").textContent = m.sha256;
} else {
  bul("surum").textContent = `Sürüm ${m.surum} henüz yayımlanmadı, indirme yakında açılacak.`;
}
