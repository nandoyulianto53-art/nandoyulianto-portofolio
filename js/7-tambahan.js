/* ---------- 1. Home: huruf diketik, bentuk berjalan seperti ular ---------- */
const bentuk = $$("#panggung > g").filter((g) => !g.querySelector("text"));
$$("#panggung > g").forEach((g) => g.getAnimations().forEach((a) => a.cancel()));

$$("#panggung .huruf").forEach((huruf, i) => {
  huruf.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: 1,
    delay: 300 + i * 110, // jeda antar huruf
    fill: "backwards",
  });
});

bentuk.forEach((el, i) => {
  const langkah = [];
  for (let n = 0; n <= 20; n++) {
    const sisa = 1 - n / 20;
    const x = -1900 * sisa;
    const y = Math.sin(sisa * Math.PI * 5) * 90 * sisa;
    langkah.push({ translate: `${x}px ${y}px` });
  }
  el.animate(langkah, {
    duration: 1800,
    delay: (bentuk.length - 1 - i) * 160, // yang depan jalan dulu
    fill: "backwards",
  });
});

/* ---------- 2. Kontak: hanya Instagram dan TikTok ---------- */
$$(".sosmed a").forEach((a) => {
  if (!["Instagram", "TikTok"].includes(a.textContent)) a.remove();
});

/* ---------- 3. Detail: foto besar dan deskripsi lengkap ---------- */
function bukaDetail(jenis, i) {
  const [judul, isi, gambar] = DATA[jenis][i];
  let foto = $("#detail img");
  if (!foto) {
    foto = document.createElement("img");
    $("#detail").prepend(foto);
  }
  foto.src = gambar;
  foto.alt = judul;
  $("#detail h3").textContent = judul;
  $("#detail p").textContent = isi;
  $("#detail").showModal();
}

/* ---------- 4. Ikon navbar ---------- */
const ikonNav = new Image();
ikonNav.onload = () => $("nav").classList.add("ada-ikon");
ikonNav.src = "img/ikon/navbar.png";

/* ---------- 5. Garis biru yang mulus sampai Portofolio ---------- */
const NS = "http://www.w3.org/2000/svg";
const svgGaris = document.createElementNS(NS, "svg");
const jalur = document.createElementNS(NS, "path");
svgGaris.id = "garisPanjang";
svgGaris.append(jalur);
$("#about").before(svgGaris);

let tinggi = 0;
let panjangJalur = 0;
let titik = [];
let ujung = 0;

function buatGaris() {
  const w = document.documentElement.clientWidth;
  const atas = $("#about").offsetTop;
  svgGaris.style.top = atas + "px";
  tinggi = $("#zoom").getBoundingClientRect().top + scrollY - atas + innerHeight * 0.3;
  svgGaris.setAttribute("width", w);
  svgGaris.setAttribute("height", tinggi);
  const h = tinggi;
  jalur.setAttribute(
    "d",
    `M-40 ${h * 0.02}
     C${w * 0.3} ${h * 0.07} ${w * 0.42} ${h * 0.13} ${w * 0.3} ${h * 0.22}
     S${w * -0.02} ${h * 0.34} ${w * 0.2} ${h * 0.44}
     S${w * 0.92} ${h * 0.54} ${w * 0.84} ${h * 0.68}
     S${w * 0.45} ${h * 0.84} ${w * 0.5} ${h}`,
  );
  panjangJalur = jalur.getTotalLength();
  // Catat tinggi tiap titik, supaya ujung garis bisa mengikuti layar
  titik = Array.from({ length: 301 }, (_, i) => jalur.getPointAtLength((panjangJalur * i) / 300).y);
}

function gerakGaris() {
  const terlihat = innerHeight * 0.8 - svgGaris.getBoundingClientRect().top;
  let i = titik.findIndex((y) => y > terlihat);
  if (i < 0) i = 300;
  ujung += ((panjangJalur * i) / 300 - ujung) * 0.08; // kecil = makin lembut
  jalur.style.strokeDasharray = `${ujung} ${panjangJalur + 100}`;
  jalur.style.opacity = ujung > 2 ? 1 : 0;

  requestAnimationFrame(gerakGaris);
}
/* ---------- 7. Gerakan saat scroll ---------- */
const [kiri, , kanan] = $$("#about .profil > *");
const nol = (n) => Math.min(1, Math.max(0, n));
let masuk = 0;
let turun = 0;

function gerakScroll() {
  // Teks kiri dan kanan berjalan ke arah foto
  const atas = $("#about .profil").getBoundingClientRect().top;
  masuk += (nol((innerHeight - atas) / (innerHeight * 0.75)) - masuk) * 0.1;
  const jarakGeser = innerWidth > 800 ? (1 - masuk) * 450 : 0;
  kiri.style.translate = `${-jarakGeser}px 0`;
  kanan.style.translate = `${jarakGeser}px 0`;
  kiri.style.opacity = kanan.style.opacity = masuk;

  // Kotak biru membesar, turun, lalu memudar dan berganti menjadi kartu
  const r = $("#tumbuh").getBoundingClientRect();
  turun += (nol(-r.top / (r.height - innerHeight)) - turun) * 0.08;
  const ganti = nol((turun - 0.45) / 0.3); // 0 = kotak biru, 1 = kartu
  $("#jendela").style.translate = `0 ${turun * 130 + ganti * 250}px`;
  $("#tumbuh").style.setProperty("--jendela", 1 - ganti);
  $("#tumbuh").style.setProperty("--kartu", ganti);
  $("#tumbuh").style.setProperty("--klik", ganti > 0.5 ? "auto" : "none");
  $("#kotak").style.translate = `0 ${(1 - ganti) * 220}px`;
  requestAnimationFrame(gerakScroll);
}
requestAnimationFrame(gerakScroll);

/* ---------- 8. Klik foto untuk melihat layar penuh ---------- */
const layarPenuh = document.createElement("dialog");
layarPenuh.id = "layarPenuh";
layarPenuh.innerHTML = "<img alt=''>";
document.body.append(layarPenuh);
layarPenuh.onclick = () => layarPenuh.close();

document.addEventListener("click", (e) => {
  if (e.target.matches("#detail img")) {
    layarPenuh.querySelector("img").src = e.target.src;
    layarPenuh.showModal();
  }
  if (e.target.matches(".item img")) {
    e.target.parentElement.querySelector("button").click();
  }
});

buatGaris();
addEventListener("resize", buatGaris);
addEventListener("load", buatGaris);
requestAnimationFrame(gerakGaris);

/* ---------- 9. PORTOFOLIO muncul satu huruf demi satu huruf ---------- */
$("#judul").innerHTML = [..."PORTOFOLIO"]
  .map((h, i) => `<span class="hurufJudul"${i === 3 ? ' id="hurufT"' : ""}>${h}</span>`)
  .join("");

function munculJudul() {
  // 0 = bagian ini baru terlihat, 1 = sudah memenuhi layar
  const p = 1 - $("#zoom").getBoundingClientRect().top / innerHeight;
  $$(".hurufJudul").forEach((huruf, i) => {
    const tampil = Math.min(1, Math.max(0, (p - 0.15 - i * 0.07) / 0.15));
    huruf.style.opacity = tampil;
    huruf.style.translate = `0 ${(1 - tampil) * 90}px`;
  });
  requestAnimationFrame(munculJudul);
}
requestAnimationFrame(munculJudul);
/* Garis panah di Home digambar dari ujung ke ujung */
const panah = $('#panggung > path[stroke="#eee"]');
const [isiGaris, isiKepala] = panah.getAttribute("d").split("M981");
const kepala = panah.cloneNode();
panah.setAttribute("d", isiGaris);
kepala.setAttribute("d", "M981" + isiKepala);
panah.after(kepala);

const panjangPanah = panah.getTotalLength();
panah.style.strokeDasharray = panjangPanah;

new IntersectionObserver(([masukLayar]) => {
  if (!masukLayar.isIntersecting) return;
  panah.animate([{ strokeDashoffset: panjangPanah }, { strokeDashoffset: 0 }], {
    duration: 2500, // lama gambar garis (milidetik)
    delay: 500,
    easing: "ease-in-out",
    fill: "backwards",
  });
  // Mata panah muncul setelah garisnya sampai
  kepala.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: 200,
    delay: 3000,
    fill: "backwards",
  });
}).observe($("#home"));

/* ---------- 10. Bentuk yang terus bergerak di Portofolio ---------- */
["●", "✕", "▲", "■", "✚", "○", "★", "◆", "●", "✕"].forEach((bentuk, i) => {
  const el = document.createElement("span");
  el.className = "apung";
  el.textContent = bentuk;
  el.style.left = (i % 2 ? 88 : 3) + (i % 3) * 3 + "%";
  el.style.top = 4 + i * 9 + "%";
  el.style.color = ["#3a6cc6", "#f94141", "#f7c035", "#108558"][i % 4];
  el.style.animationDuration = 4 + (i % 4) + "s";
  $("#portofolio").append(el);
});

/* ---------- 11. Menu Admin ---------- */
const menuAdmin = document.createElement("a");
menuAdmin.href = "admin.html";
menuAdmin.textContent = "Admin";
$("nav").append(menuAdmin);

/* ---------- 12. Ikon kecil muncul di dekat tombol CV dan proyek ---------- */
let waktuPercik = 0;
$$("a.tombol").forEach((tombol) => {
  tombol.addEventListener("pointermove", (e) => {
    if (Date.now() - waktuPercik < 90) return;
    waktuPercik = Date.now();
    const el = document.createElement("span");
    el.className = "percik";
    el.textContent = ["□", "○", "✕", "✿", "+"][Math.floor(Math.random() * 5)];
    el.style.color = ["#3a6cc6", "#f94141", "#f7c035", "#108558"][Math.floor(Math.random() * 4)];
    el.style.left = e.clientX + "px";
    el.style.top = e.clientY + "px";
    document.body.append(el);
    const x = (Math.random() - 0.5) * 140;
    const y = -30 - Math.random() * 80;
    el.animate(
      [
        { translate: "0 0", scale: 0, rotate: "0deg" },
        { translate: `${x / 2}px ${y}px`, scale: 1.3, rotate: "180deg", offset: 0.5 },
        { translate: `${x}px ${y + 40}px`, scale: 0, rotate: "360deg" },
      ],
      { duration: 900, easing: "ease-out" },
    ).onfinish = () => el.remove();
  });
});

/* ---------- 13. Animasi hantu saat masuk dan keluar CV ---------- */
function tirai(pesan) {
  const el = document.createElement("div");
  el.className = "tirai";
  el.innerHTML = `<div class="hantu"></div><p>${pesan}</p>`;
  document.body.append(el);
  return el;
}

$$('a[href="cv.html"]').forEach((link) => {
  link.removeAttribute("target");
  link.addEventListener("click", (e) => {
    e.preventDefault();
    sessionStorage.setItem("dariCv", "ya");
    tirai("Sebentar, hantunya ambil CV dulu...").animate(
      [{ translate: "0 100%" }, { translate: "0 0" }],
      { duration: 500, easing: "ease-out", fill: "both" },
    );
    setTimeout(() => (location.href = "cv.html"), 1200);
  });
});

// Kembali dari CV: tirai langsung tampil, lalu naik ke atas
function sambutPulang() {
  $$(".tirai").forEach((el) => el.remove());
  if (!sessionStorage.getItem("dariCv")) return;
  sessionStorage.removeItem("dariCv");
  $$("#panggung > g, #panggung .huruf").forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
  const el = tirai("Sampai jumpa, CV!");
  el.animate([{ translate: "0 0" }, { translate: "0 0", offset: 0.6 }, { translate: "0 -100%" }], {
    duration: 1600,
    easing: "ease-in-out",
    fill: "both",
  }).onfinish = () => el.remove();
}
sambutPulang();
addEventListener("pageshow", (e) => e.persisted && sambutPulang());

/* ---------- 14. Sertifikat & penghargaan: foto saja ---------- */
const tombolTutup = document.createElement("button");
tombolTutup.className = "tutup";
tombolTutup.textContent = "✕";
tombolTutup.setAttribute("aria-label", "Tutup");
layarPenuh.append(tombolTutup); // klik di mana saja juga menutup

function hiasKartu() {
  const jenis = $(".tab button.aktif").dataset.t;
  const fotoSaja = jenis !== "proyek";
  $("#daftar").classList.toggle("foto-saja", fotoSaja);
  if (!fotoSaja) return;
  $$("#daftar .item").forEach((kartu, i) => {
    if (kartu.querySelector(".lihat")) return;
    const tombol = document.createElement("button");
    tombol.className = "lihat";
    tombol.textContent = jenis === "sertifikat" ? "⤢ Lihat Sertifikat" : "⤢ Lihat Penghargaan";
    tombol.onclick = () => {
      const gambar = layarPenuh.querySelector("img");
      gambar.src = DATA[jenis][i][2];
      gambar.alt = DATA[jenis][i][0];
      layarPenuh.showModal();
    };
    kartu.append(tombol);
  });
}
new MutationObserver(hiasKartu).observe($("#daftar"), { childList: true });
hiasKartu();

/* ---------- 15. Portofolio & Contact dibuat lebih hidup ---------- */
// Judul bergelombang huruf per huruf
$$("#portofolio h2, #contact h2").forEach((judul) => {
  judul.innerHTML = [...judul.textContent.trim()]
    .map((h, i) => `<span class="huruf naik" style="animation-delay:${i * 0.09}s">${h}</span>`)
    .join("");
});

// Pita tulisan berjalan di Contact
const pita = document.createElement("div");
pita.className = "pita";
pita.innerHTML = `<div>${"DESAIN ✦ ILUSTRASI ✦ UI DESIGN ✦ KODE ✦ ".repeat(8)}</div>`;
$("#contact").append(pita);

// Hiasan melayang yang menghindari kursor
const hiasan = [];
["#portofolio", "#contact"].forEach((bagian) => {
  [
    ["cincin", 4, 14],
    ["kotak", 90, 22],
    ["bintang", 12, 68],
    ["segi", 82, 70],
    ["keriting", 72, 10],
    ["titik", 24, 30],
  ].forEach(([bentuk, x, y], i) => {
    const luar = document.createElement("span");
    luar.className = "hiasan";
    luar.style.left = x + "%";
    luar.style.top = y + "%";
    luar.innerHTML = `<i class="${bentuk}" style="animation-delay:${-i * 0.7}s"></i>`;
    $(bagian).append(luar);
    hiasan.push(luar);
  });
});
addEventListener("pointermove", (e) => {
  hiasan.forEach((el) => {
    const r = el.getBoundingClientRect();
    const dx = r.x + r.width / 2 - e.clientX;
    const dy = r.y + r.height / 2 - e.clientY;
    const jauh = Math.hypot(dx, dy) || 1;
    const dorong = Math.max(0, 220 - jauh) * 0.6;
    el.style.translate = `${(dx / jauh) * dorong}px ${(dy / jauh) * dorong}px`;
  });
});

/* ---------- 16. Menu Admin hanya tampil di laptop sendiri ---------- */
if (!["", "localhost", "127.0.0.1"].includes(location.hostname)) menuAdmin.remove();

/* ---------- 17. Galeri foto setelah zoom ----------
   Taruh foto di img/galeri dengan nama foto1.jpg, foto2.jpg, dan seterusnya */
const galeri = document.createElement("div");
galeri.id = "galeri";
galeri.innerHTML = '<div class="galeriLayar"></div>';
$("#portofolio").before(galeri);

// posisi: [kiri %, atas %, lebar vw, miring derajat]
const tempat = [
  [50, 40, 17, 6], [24, 58, 19, -7], [76, 55, 20, 4], [60, 72, 17, -9],
  [40, 70, 14, 4], [14, 32, 16, 8], [86, 30, 15, -6], [35, 30, 15, -4],
  [66, 30, 16, 7], [12, 75, 15, 5], [88, 76, 15, -8], [50, 58, 22, -2],
];

function cariFoto(nomor, jenis = ["jpg", "jpeg", "png", "webp", "JPG"]) {
  return new Promise((selesai) => {
    const coba = (i) => {
      if (i >= jenis.length) return selesai(null);
      const img = new Image();
      img.onload = () => selesai(img);
      img.onerror = () => coba(i + 1);
      img.src = `img/galeri/foto${nomor}.${jenis[i]}`;
    };
    coba(0);
  });
}

// Foto besar dikecilkan dulu supaya scroll tidak macet
async function kecilkan(img) {
  try {
    const skala = Math.min(1, 800 / Math.max(img.naturalWidth, img.naturalHeight));
    const kecil = await createImageBitmap(img, {
      resizeWidth: Math.round(img.naturalWidth * skala),
      resizeHeight: Math.round(img.naturalHeight * skala),
    });
    const kanvas = document.createElement("canvas");
    kanvas.width = kecil.width;
    kanvas.height = kecil.height;
    kanvas.getContext("bitmaprenderer").transferFromImageBitmap(kecil);
    const hasil = await new Promise((ok) => kanvas.toBlob(ok, "image/webp", 0.85));
    img.onload = null;
    img.src = URL.createObjectURL(hasil);
  } catch (e) {
    // dibuka langsung dari file: pakai foto asli
  }
}

// Tunggu animasi pembuka selesai, atau sampai pengunjung mulai scroll
const siapGaleri = new Promise((mulai) => {
  setTimeout(mulai, 4500);
  addEventListener("scroll", () => scrollY > innerHeight && mulai(), { passive: true });
});

(async () => {
  await siapGaleri;
  const layar = galeri.firstElementChild;
  const fotoGaleri = [];
  for (let n = 1; n <= 60; n++) {
    const img = await cariFoto(n);
    if (!img) break; // berhenti di nomor yang kosong
    await kecilkan(img);
    const [x, y, lebar, miring] = tempat[(n - 1) % tempat.length];
    img.alt = "Foto proyek " + n;
    img.draggable = false;
    img.style.cssText = `left:${x}%;top:${y}%;width:max(${lebar}vw,130px);rotate:${miring}deg`;
    layar.append(img);
    fotoGaleri.push(img);
  }
  if (!fotoGaleri.length) return galeri.remove();

  galeri.style.height = 200 + fotoGaleri.length * 18 + "vh";
  buatGaris();

  // Hanya dihitung saat halaman di-scroll; gerak halusnya diurus CSS
  function aturGaleri() {
    const r = galeri.getBoundingClientRect();
    const p = -r.top / (r.height - innerHeight);
    const aktif = r.top <= 2;
    galeri.classList.toggle("penuh", aktif);
    fotoGaleri.forEach((img, i) => {
      img.classList.toggle("muncul", aktif && p >= (i / fotoGaleri.length) * 0.85);
    });
  }
  addEventListener("scroll", aturGaleri, { passive: true });
  addEventListener("resize", aturGaleri);
  aturGaleri();
})();

/* ---------- 18. Home khusus HP (tulisan besar dan bersusun) ---------- */
const homeHp = document.createElement("div");
homeHp.id = "homeHp";
homeHp.innerHTML = `
  <div class="gd">
    <svg class="gd-pena" viewBox="0 0 90 80">
      <path d="M8 30Q10 62 40 70M8 30Q30 8 60 8" fill="none" stroke="#3b9cff" stroke-width="2"/>
      <path d="M22 30L58 16L76 38L62 60L42 56Z" fill="#3b9cff"/>
      <path d="M22 30L52 40" stroke="#000" stroke-width="3"/><circle cx="53" cy="40" r="5" fill="#000"/>
      <g fill="#3b9cff"><circle cx="8" cy="30" r="5"/><circle cx="60" cy="8" r="5"/><circle cx="40" cy="70" r="5"/></g>
    </svg>
    <div class="gd-kecil">Welcome to my</div>
    <div class="gd-besar">Porto<span>folio</span></div>
    <div class="gd-kotak"></div>
  </div>
  <div class="gd-alat"><div><b>тT</b>size</div><div><b>I</b>padding</div><div><b>◆</b>color</div><div><b>▨</b>texture</div><div><b>◎</b>opacity</div><div><b>Ab</b>font</div><div><b>B</b>style</div><div><b>❏</b>to front</div><div><b>❐</b>to back</div><div><b>✥</b>position</div></div>
  <small>Scroll ↓</small>`;
document.head.insertAdjacentHTML(
  "beforeend",
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Montserrat:wght@800&display=swap">',
);
$("#home").append(homeHp);

/* ---------- 19. Layar ditahan sampai ledakan air selesai ---------- */
const ledakanAsli = ledakanAir;
let posisiTahan = null;
window.ledakanAir = (x, y) => {
  ledakanAsli(x, y);
  if (posisiTahan !== null) return;
  posisiTahan = scrollY;
  setTimeout(() => (posisiTahan = null), 1700); // lama ditahan (milidetik)
};
const tahan = (e) => {
  if (posisiTahan !== null) e.preventDefault();
};
addEventListener("wheel", tahan, { passive: false });
addEventListener("touchmove", tahan, { passive: false });
addEventListener("keydown", (e) => {
  if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "End", "Home"].includes(e.key)) tahan(e);
});
addEventListener("scroll", () => {
  if (posisiTahan !== null && Math.abs(scrollY - posisiTahan) > 2) scrollTo({ top: posisiTahan, behavior: "instant" });
});
