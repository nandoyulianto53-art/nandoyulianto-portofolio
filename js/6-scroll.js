/* ========== KOTAK BIRU (diperbarui tiap frame) ========== */
let halus = 0;
const lembut = (x) => {
  x = Math.min(1, Math.max(0, x));
  return x * x * (3 - 2 * x);
};
function adeganBiru() {
  // 1. Jendela biru membesar ke tengah, lalu berubah jadi kartu
  halus += (progres($("#tumbuh")) - halus) * 0.07; // makin kecil, makin lembut
  const a = halus;
  const besar = lembut(a / 0.55);
  const tampil = lembut((a - 0.55) / 0.3);
  $("#jendela").setAttribute(
    "transform",
    `translate(${650 + 310 * besar} ${622 - 80 * besar}) scale(${1 + 0.5 * besar}) translate(-650 -622)`,
  );
  $("#latar").style.opacity = 1 - lembut(besar * 1.6);
  $("#latar").style.pointerEvents = besar > 0.9 ? "none" : "";
  $("#adegan").style.opacity = 1 - tampil;
  $("#adegan").style.visibility = tampil === 1 ? "hidden" : "";
  $("#kotak").style.opacity = tampil > 0 ? 1 : 0;
  $("#kotak").style.clipPath = `circle(${tampil * 75}% at 50% 50%)`; // kartu terbuka dari tengah
  if (sebelumnya < 0.02 && tampil >= 0.02)
    ledakanAir(innerWidth / 2, innerHeight / 2);
  sebelumnya = tampil;
  $("#kotak").style.pointerEvents = tampil > 0.5 ? "auto" : "none";
  requestAnimationFrame(adeganBiru);
}

/* ========== ANIMASI SCROLL ========== */
const progres = (el) => {
  const r = el.getBoundingClientRect();
  return Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
};
const garis = $("#garis"),
  panjang = garis.getTotalLength();
garis.style.strokeDasharray = panjang;

function saatScroll() {
  // Garis biru makin panjang mengikuti scroll
  const kotakEkor = $("#ekor").getBoundingClientRect();
  const pe = Math.min(
    1,
    Math.max(0, (innerHeight * 0.75 - kotakEkor.top) / kotakEkor.height),
  );
  const ekor = $("#garisEkor"),
    pj = ekor.getTotalLength();
  ekor.style.strokeDasharray = `${pj} ${pj + 80}`;
  ekor.style.strokeDashoffset = pj * (1 - pe);
  ekor.style.opacity = pe > 0 ? 1 : 0;

  // 2. Zoom masuk ke huruf T
  const z = progres($("#zoom")),
    T = $("#hurufT"),
    J = $("#judul");
  const tx = T.offsetLeft - J.offsetLeft + T.offsetWidth / 2;
  J.style.transformOrigin = `${tx}px 50%`;
  J.style.transform = `translateX(${(J.offsetWidth / 2 - tx) * Math.min(1, z * 2)}px) rotate(${-8 * Math.min(1, z * 2)}deg) scale(${1 + z * z * z * 70})`;

  $("#putih").style.opacity = Math.max(0, (z - 0.75) * 5);

  // 3. Garis ulir tergambar mengikuti scroll
  const r = $("#portofolio").getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (innerHeight - r.top) / r.height));
  garis.style.strokeDashoffset = panjang * (1 - p);

  // 4. Menu aktif mengikuti bagian
  let aktif = 0;
  ["#home", "#about", "#zoom", "#contact"].forEach((id, i) => {
    if ($(id).getBoundingClientRect().top < innerHeight / 2) aktif = i;
  });
  const link = $$("nav a")[aktif];
  $("#pil").style.left = link.offsetLeft + "px";
  $("#pil").style.width = link.offsetWidth + "px";
}
requestAnimationFrame(adeganBiru);
addEventListener("scroll", saatScroll, { passive: true });
addEventListener("resize", saatScroll);
saatScroll();
