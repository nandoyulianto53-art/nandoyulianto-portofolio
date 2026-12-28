/* Stiker alat desain di footer */
ALAT.forEach(([nama, warna, logo], i) => {
  const el = document.createElement("div");
  el.className = "gerak stiker " + ["goyang", "lompat"][i % 2];
  el.style.background = warna;
  el.style.rotate = (i % 2 ? 8 : -8) + "deg";
  el.innerHTML = logo ? `<img src="${logo}" alt="${nama}">` : nama;
  $("#alat").append(el);
});

/* Seret setiap elemen satu per satu */
$$(".gerak").forEach((el) => {
  let x = 0,
    y = 0,
    awalX,
    awalY,
    digeser = false;
  el.draggable = false;
  el.onpointerdown = (e) => {
    awalX = e.clientX - x;
    awalY = e.clientY - y;
    digeser = false;
    el.setPointerCapture(e.pointerId);
  };
  el.onpointermove = (e) => {
    if (!el.hasPointerCapture(e.pointerId)) return;
    const bx = e.clientX - awalX,
      by = e.clientY - awalY;
    if (Math.abs(bx - x) + Math.abs(by - y) > 2) digeser = true;
    x = bx;
    y = by;
    const k = el.ownerSVGElement ? el.parentNode.getScreenCTM().a : 1; // skala SVG
    el.style.translate = `${x / k}px ${y / k}px`;
  };
  el.onclick = (e) => {
    if (digeser) e.preventDefault();
  }; // habis diseret, link tidak terbuka
});

/* Animasi saat kursor MENDEKAT */
addEventListener("pointermove", (e) => {
  $$(".gerak").forEach((el) => {
    const r = el.getBoundingClientRect();
    const jarak = Math.hypot(
      e.clientX - (r.left + r.width / 2),
      e.clientY - (r.top + r.height / 2),
    );
    el.classList.toggle("dekat", jarak < Math.max(r.width, r.height) / 2 + 50);
  });
});
