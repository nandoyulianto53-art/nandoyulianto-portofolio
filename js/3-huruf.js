/* Pecah teks Home menjadi huruf satu per satu */
$$(".kata").forEach((teks) => {
  const posisi = [...teks.textContent].map((h, i) => [
    h,
    teks.getStartPositionOfChar(i),
  ]);
  posisi.forEach(([h, p]) => {
    const t = teks.cloneNode();
    t.removeAttribute("textLength");
    t.setAttribute("x", p.x);
    t.classList.add("huruf");
    t.textContent = h;
    teks.parentNode.append(t);
  });
  teks.remove();
});

/* Nama di bagian About juga dipecah per huruf */
$("#namaHi").innerHTML = [...NAMA]
  .map((h) => `<span class="huruf">${h}</span>`)
  .join("");

$("#judulAbout").innerHTML = [..."About Me"]
  .map((h) => `<span class="huruf">${h}</span>`)
  .join("");

/* Huruf bergelombang saat kursor dekat, dan mata mengikuti kursor */
let mouse = { x: -999, y: -999 };
addEventListener(
  "pointermove",
  (e) => (mouse = { x: e.clientX, y: e.clientY }),
);
function gelombang(waktu) {
  $$(".huruf").forEach((h, i) => {
    const r = h.getBoundingClientRect();
    const kuat = Math.max(
      0,
      1 -
        Math.hypot(mouse.x - r.x - r.width / 2, mouse.y - r.y - r.height / 2) /
          160,
    );
    const ombak = Math.sin(waktu / 130 - i * 0.8);
    h.style.translate = `0 ${ombak * kuat * 22}px`;
    h.style.rotate = `${ombak * kuat * 9}deg`;
    h.style.fontWeight = kuat ? Math.round(600 + ombak * kuat * 300) : "";
  });
  const m = $("#bola").getBoundingClientRect();
  const sudut = Math.atan2(mouse.y - m.y, mouse.x - m.x);
  $("#bola").style.translate =
    `${Math.cos(sudut) * 5}px ${Math.sin(sudut) * 5}px`;
  requestAnimationFrame(gelombang);
}
requestAnimationFrame(gelombang);
