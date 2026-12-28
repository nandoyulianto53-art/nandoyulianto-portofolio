/* ========== LEDAKAN AIR ========== */
let sedangMeledak = false;
function ledakanAir(x, y) {
  if (sedangMeledak || matchMedia("(prefers-reduced-motion: reduce)").matches)
    return;
  sedangMeledak = true;
  const pin = $("#tumbuh .pin");
  const buat = (kelas, ukuran) => {
    const el = document.createElement("div");
    el.className = kelas;
    el.style.left = x + "px";
    el.style.top = y + "px";
    if (ukuran) el.style.width = el.style.height = ukuran + "px";
    pin.append(el);
    return el;
  };
  // 1. Tiga cincin gelombang
  [0, 180, 360].forEach((tunda) => {
    const cincin = buat("riak");
    cincin.animate(
      [
        { scale: 0.02, opacity: 1 },
        { scale: 1.3, opacity: 0 },
      ],
      {
        duration: 1300,
        delay: tunda,
        easing: "cubic-bezier(.15,.7,.3,1)",
        fill: "both",
      },
    ).onfinish = () => cincin.remove();
  });
  // 2. Cipratan tetes air (terlempar lalu jatuh)
  for (let i = 0; i < 45; i++) {
    const tetes = buat("tetes", 6 + Math.random() * 18);
    const sudut = Math.random() * Math.PI * 2,
      jauh = 180 + Math.random() * 480;
    const dx = Math.cos(sudut) * jauh,
      dy = Math.sin(sudut) * jauh * 0.7;
    tetes.animate(
      [
        { translate: "0 0", opacity: 1 },
        { translate: `${dx}px ${dy - 80}px`, opacity: 1, offset: 0.55 },
        { translate: `${dx * 1.2}px ${dy + 160}px`, opacity: 0, scale: 0.3 },
      ],
      { duration: 900 + Math.random() * 600, easing: "ease-out", fill: "both" },
    ).onfinish = () => tetes.remove();
  }
  // 3. Permukaan bergoyang seperti air, lalu tenang lagi
  const layar = [$("#adegan"), $("#kotak")],
    mulai = performance.now();
  layar.forEach((el) => (el.style.filter = "url(#air)"));
  (function goyangAir(t) {
    const p = Math.min(1, Math.max(0, (t - mulai) / 1400));
    $("#kuatAir").setAttribute(
      "scale",
      Math.sin(p * Math.PI * 5) * (1 - p) * 90,
    );
    if (p < 1) return requestAnimationFrame(goyangAir);
    layar.forEach((el) => (el.style.filter = ""));
    sedangMeledak = false;
  })(mulai);
}
/* Klik di area kotak juga memicu ledakan */
$("#tumbuh .pin").addEventListener("click", (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  ledakanAir(e.clientX - r.left, e.clientY - r.top);
});
let sebelumnya = 0;
