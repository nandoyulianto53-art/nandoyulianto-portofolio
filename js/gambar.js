// Bentuk dan garis (SVG). Angka-angkanya adalah posisi, tidak perlu diubah.
const gambar = {
  panggung: `
<svg id="panggung" viewBox="0 30 1900 830">
    <g class="gerak putar"><circle cx="83" cy="66" r="8" fill="#f7c035"/></g>
    <g class="gerak putar"><path d="M1723 137h21M1733.5 126v21" stroke="#3a6cc6" stroke-width="4"/></g>
    <g class="gerak putar"><circle cx="1798" cy="403" r="6" fill="#108558"/></g>
    <g class="gerak putar"><circle cx="69" cy="648" r="10" fill="none" stroke="#f94141" stroke-width="5"/></g>
    <g class="gerak putar"><path d="M1459 734h22M1470 723v22" stroke="#f94141" stroke-width="4"/></g>
    <circle cx="1830" cy="822" r="102" fill="none" stroke="#264681" stroke-width="37"/>
    <path d="M937 389H227C205 389 193 402 193 423V517C193 539 206 551 228 551H1000M981 532L1001 551L981 569" fill="none" stroke="#eee" stroke-width="5" stroke-linecap="round"/>
    <g class="gerak "><text class="kata" x="190" y="280" textLength="420">Welcome,</text></g>
    <g class="gerak "><text class="kata" x="1450" y="431" textLength="250">to my</text></g>
    <g class="gerak "><text class="kata" x="1036" y="591" textLength="430">Portofolio</text></g>
    <g class="gerak lompat"><path d="M656 200L704 239L656 276M718 273L747 275" fill="none" stroke="#108558" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g><rect x="808" y="180" width="306" height="119" rx="59.5" fill="#f94141"/><circle cx="1055" cy="239.5" r="46" fill="#161920" stroke="#f7c035" stroke-width="26"/></g>
    <g class="gerak goyang"><path d="M1152 177V302H1278Z" fill="#3a6cc6"/></g>
    <g class="gerak lompat"><circle cx="1375" cy="239" r="60" fill="#f7c035"/><g fill="#fff"><circle cx="1354" cy="239" r="15"/><circle cx="1396" cy="239" r="15"/></g><g id="bola" fill="#161920"><circle cx="1350" cy="239" r="8"/><circle cx="1392" cy="239" r="8"/></g></g>
    <g class="gerak putar"><path d="M1470 232L1540 247M1513 207L1497 273" stroke="#eee" stroke-width="12" stroke-linecap="round"/></g>
    <g class="gerak lompat"><circle cx="1635" cy="239" r="62" fill="#f94141"/></g>
    <g class="gerak goyang"><path d="M971 322C1005 326 1033 352 1033 390C1005 390 971 362 971 322ZM971 457C971 418 1005 390 1033 390C1033 428 1005 454 971 457Z" fill="#3a6cc6"/><path d="M971 322C1005 326 1033 352 1033 390C1005 390 971 362 971 322ZM971 457C971 418 1005 390 1033 390C1033 428 1005 454 971 457Z" transform="translate(65 0)" fill="#3a6cc6"/></g>
    <g class="gerak putar"><path d="M1194 324C1196 362 1220 388 1258 392C1220 396 1194 420 1190 457C1186 420 1166 392 1130 386C1168 382 1192 362 1194 324Z" fill="#f94141"/></g>
    <g class="gerak goyang"><path d="M1290 318H1425C1425 355 1396 384 1358 384C1320 384 1290 355 1290 318ZM1290 451C1290 414 1320 384 1358 384C1396 384 1425 414 1425 451Z" fill="#f7c035"/></g>
    <g class="gerak lompat"><g fill="none" stroke-width="30" stroke-linecap="round"><path d="M1574 515L1520 546" stroke="#f94141"/><path d="M1520 546L1574 578" stroke="#3a6cc6"/><path d="M1621 578L1676 546" stroke="#f7c035"/><path d="M1621 515L1676 546" stroke="#108558"/></g></g>
    <text x="940" y="696" text-anchor="middle" font-size="17" fill="#999">Scroll</text>
    <text x="940" y="728" text-anchor="middle" font-size="20" fill="#999">↓</text>
  </svg>
  `,
  adegan: `
<svg id="adegan" class="adegan" viewBox="0 20 1920 970">
<g id="latar">
<path d="M-10 80C200 185 420 300 540 448C650 590 660 740 540 845C430 940 250 935 185 840C140 770 170 710 233 681" fill="none" stroke="#3a6cc6" stroke-width="37" stroke-linecap="round"/>
<g class="gerak putar"><circle cx="38" cy="848" r="92" fill="none" stroke="#20304d" stroke-width="35"/></g>
<g class="gerak lompat"><circle cx="139" cy="208" r="8" fill="#108558"/></g>
<g class="gerak putar"><rect x="1802" y="356" width="17" height="17" rx="3" fill="none" stroke="#f94141" stroke-width="4"/></g>
<g class="gerak "><text class="kata judulBesar" x="405" y="213" textLength="760">From Concept,</text></g>
<g class="gerak "><text class="kata judulBesar" x="195" y="357" textLength="822">To Live Product.</text></g>
</g>
<g id="jendela">
<rect x="277" y="443" width="747" height="358" rx="24" fill="#2d62c6" /><path d="M277 476H1024" stroke="#ffffff30"/>
<g class="gerak"><circle cx="298" cy="459" r="4" fill="#fff" opacity="0.95"/></g>
<g class="gerak"><circle cx="313" cy="459" r="4" fill="#fff" opacity="0.6"/></g>
<g class="gerak"><circle cx="328" cy="459" r="4" fill="#fff" opacity="0.4"/></g>
<g class="gerak"><rect x="291" y="491" width="413" height="141" rx="14" fill="#477ee8" stroke="#ffffff30"/><rect x="309" y="592" width="139" height="20" rx="6" fill="#ffffff44" /></g>
<g class="gerak"><rect x="291" y="642" width="130" height="145" rx="14" fill="#3a6dd6" stroke="#ffffff30"/><rect x="305" y="736" width="30" height="23" rx="6" fill="#ffffff35" /><rect x="305" y="767" width="92" height="9" rx="4" fill="#ffffff35" /></g>
<g class="gerak"><rect x="432" y="642" width="130" height="145" rx="14" fill="#4276dd" stroke="#ffffff30"/><rect x="446" y="736" width="30" height="23" rx="6" fill="#ffffff35" /><rect x="446" y="767" width="92" height="9" rx="4" fill="#ffffff35" /></g>
<g class="gerak"><rect x="573" y="642" width="130" height="145" rx="14" fill="#3664cb" stroke="#ffffff30"/><rect x="587" y="736" width="30" height="23" rx="6" fill="#ffffff35" /><rect x="587" y="767" width="92" height="9" rx="4" fill="#ffffff35" /></g>
<g class="gerak"><rect x="715" y="491" width="295" height="296" rx="14" fill="#1f479d" stroke="#ffffff30"/><rect x="729" y="506" width="69" height="68" rx="8" fill="#ffffff30" /><rect x="810" y="521" width="180" height="11" rx="5" fill="#ffffff30" /><rect x="810" y="541" width="99" height="8" rx="4" fill="#ffffff30" /><rect x="729" y="605" width="265" height="25" rx="6" fill="#ffffff25" /><rect x="729" y="644" width="265" height="25" rx="6" fill="#ffffff25" /><rect x="729" y="683" width="265" height="25" rx="6" fill="#ffffff25" /><rect x="729" y="722" width="265" height="25" rx="6" fill="#ffffff25" /></g>
<g class="gerak"><circle cx="650" cy="639" r="73" fill="none" stroke="#ffffff80"/><path d="M538 639H762M650 484V794" stroke="#ffffff80"/></g>
</g>
</svg>
  `,
  ekor: `
<svg id="ekor" viewBox="0 0 1920 1200" preserveAspectRatio="none">
  <path id="garisEkor" d="M290 0C370 200 700 230 870 390C1020 530 520 560 610 720C700 860 940 920 960 1150"/>
</svg>
  `,
  ulir: `
<svg id="ulir" viewBox="0 0 1000 800" preserveAspectRatio="none">
    <path id="garis" d="M-20 80C300 0 500 300 250 380S100 650 450 620S800 200 900 420S750 800 1040 760"/>
  </svg>
  `,
};
document.querySelectorAll("[data-gambar]").forEach(el => el.outerHTML = gambar[el.dataset.gambar]);

/* Hemat tenaga: animasi mengikuti kursor/scroll berhenti kalau halaman didiamkan */
const rafAsli = window.requestAnimationFrame.bind(window);
const tertunda = new Set();
let aktifSampai = performance.now() + 300;
window.requestAnimationFrame = (fungsi) => {
  if (performance.now() < aktifSampai) return rafAsli(fungsi);
  tertunda.add(fungsi);
  return 0;
};
["scroll", "pointermove", "pointerdown", "resize", "keydown"].forEach((kejadian) =>
  addEventListener(
    kejadian,
    () => {
      aktifSampai = performance.now() + 2000;
      tertunda.forEach(rafAsli);
      tertunda.clear();
    },
    { passive: true },
  ),
);

/* ===== MODE HP: ringan, tanpa animasi scroll dan seret ===== */
if (matchMedia("(max-width: 800px), (hover: none) and (pointer: coarse)").matches) {
  window.requestAnimationFrame = () => 0; // hentikan semua animasi per frame
  addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".gerak").forEach((el) => (el.onpointerdown = null));

    // PORTOFOLIO: huruf muncul satu per satu, lalu zoom ke huruf T
    const bagian = document.querySelector("#zoom");
    const judul = document.querySelector("#judul");
    const putih = document.querySelector("#putih");
    const batasi = (n) => Math.min(1, Math.max(0, n));
    let menunggu = false;
    function zoomHp() {
      menunggu = false;
      const r = bagian.getBoundingClientRect();
      const masuk = 1 - r.top / innerHeight;
      document.querySelectorAll(".hurufJudul").forEach((huruf, i) => {
        const tampil = batasi((masuk - 0.2 - i * 0.07) / 0.15);
        huruf.style.opacity = tampil;
        huruf.style.translate = `0 ${(1 - tampil) * 60}px`;
      });
      const z = batasi(-r.top / (r.height - innerHeight));
      const t = document.querySelector("#hurufT");
      const geser = t.offsetParent === judul ? 0 : judul.offsetLeft;
      const tengahT = t.offsetLeft - geser + t.offsetWidth / 2;
      judul.style.transformOrigin = `${tengahT}px 50%`;
      judul.style.transform = `translateX(${(judul.offsetWidth / 2 - tengahT) * batasi(z * 2)}px) rotate(${-8 * batasi(z * 2)}deg) scale(${1 + z * z * z * 70})`;
      putih.style.opacity = batasi((z - 0.6) * 3); // gelap memudar jadi putih
    }
    addEventListener(
      "scroll",
      () => {
        if (menunggu) return;
        menunggu = true;
        rafAsli(zoomHp);
      },
      { passive: true },
    );
    zoomHp();

    // Muncul saat di-scroll
    const pengamat = new IntersectionObserver(
      (daftar) =>
        daftar.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          pengamat.unobserve(target);
          const miring = Math.random() > 0.5 ? 8 : -8;
          target.animate(
            [{ opacity: 0, transform: `translateY(60px) rotate(${miring}deg) scale(0.7)` }, { opacity: 1, transform: "none" }],
            { duration: 700, easing: "cubic-bezier(0.3, 1.5, 0.5, 1)", fill: "backwards" },
          );
        }),
      { threshold: 0.1 },
    );
    const amati = () =>
      document
        .querySelectorAll("#judulAbout, .profil > *, .kartu, .item, .galeriLayar img, .sosmed a, .stiker")
        .forEach((el) => {
          if (el.dataset.diamati) return;
          el.dataset.diamati = "ya";
          pengamat.observe(el);
        });
    amati();
    new MutationObserver(amati).observe(document.body, { childList: true, subtree: true });

    // Sentuh layar: ikon kecil berhamburan
    addEventListener("click", (e) => {
      ["□", "○", "✕", "✿", "+", "★"].forEach((bentuk, i) => {
        const el = document.createElement("span");
        el.className = "percik";
        el.textContent = bentuk;
        el.style.color = ["#3a6cc6", "#f94141", "#f7c035", "#108558"][i % 4];
        el.style.left = e.clientX + "px";
        el.style.top = e.clientY + "px";
        document.body.append(el);
        const sudut = (i / 6) * Math.PI * 2;
        el.animate(
          [{ translate: "0 0", scale: 1 }, { translate: `${Math.cos(sudut) * 70}px ${Math.sin(sudut) * 70}px`, scale: 0, rotate: "300deg" }],
          { duration: 700, easing: "ease-out", fill: "forwards" },
        ).onfinish = () => el.remove();
      });
    });
  });
}
