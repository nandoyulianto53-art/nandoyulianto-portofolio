/* Efek "ungkap" pada foto */
const foto = $("#foto");
foto.onpointermove = (e) => {
  const r = foto.getBoundingClientRect();
  foto.style.setProperty("--x", e.clientX - r.left + "px");
  foto.style.setProperty("--y", e.clientY - r.top + "px");
  foto.style.setProperty("--r", "90px");
};
foto.onpointerleave = () => foto.style.setProperty("--r", "0px");

/* Pemutar lagu */
const lagu = $("#lagu"),
  tombolLagu = $("#putarLagu");
tombolLagu.onclick = () =>
  lagu.paused
    ? lagu.play().catch(() => (tombolLagu.textContent = "Tambahkan lagu.mp3"))
    : lagu.pause();
lagu.onplay = () => {
  $("#musik").classList.add("main");
  tombolLagu.textContent = "⏸ Jeda";
};
lagu.onpause = () => {
  $("#musik").classList.remove("main");
  tombolLagu.textContent = "▶ Putar";
};

/* Tab portofolio */
function tampilkan(tipe) {
  $("#daftar").innerHTML = DATA[tipe]
    .map(
      ([judul, isi, gambar], i) => `
    <article class="item" style="animation-delay:${i * 0.12}s">
      <div style="background:url('${gambar}') center/cover, linear-gradient(135deg,var(--biru),var(--${["hijau", "merah", "kuning"][i % 3]}))"></div>
      <h3>${judul}</h3><p>${isi}</p><button onclick="bukaDetail('${tipe}',${i})">Details →</button>
    </article>`,
    )
    .join("");
}
$$(".tab button").forEach(
  (b) =>
    (b.onclick = () => {
      $$(".tab button").forEach((t) => t.classList.toggle("aktif", t === b));
      tampilkan(b.dataset.t);
    }),
);
tampilkan("proyek");

/* Tombol geser & jendela detail */
$$(".geser").forEach(
  (b) =>
    (b.onclick = () =>
      $("#daftar").scrollBy({
        left: b.dataset.arah * 384,
        behavior: "smooth",
      })),
);
function bukaDetail(tipe, i) {
  $("#detail h3").textContent = DATA[tipe][i][0];
  $("#detail p").textContent = DATA[tipe][i][1];
  $("#detail").showModal();
}

/* Elemen Home muncul satu per satu */
$$("#home .gerak").forEach((el, i) =>
  el.animate(
    [{ scale: 0, opacity: 0 }, { scale: 1.2, opacity: 1 }, { scale: 1 }],
    { duration: 600, delay: i * 90, fill: "backwards" },
  ),
);

/* Stiker jatuh lalu memantul saat footer terlihat */
new IntersectionObserver(
  ([e], pengamat) => {
    if (!e.isIntersecting) return;
    $$(".stiker").forEach((el, i) =>
      el.animate(
        [
          { transform: "translateY(-400px)" },
          { transform: "translateY(0)", offset: 0.6 },
          { transform: "translateY(-50px)", offset: 0.8 },
          { transform: "translateY(0)" },
        ],
        {
          duration: 1100,
          delay: i * 120,
          fill: "backwards",
          easing: "ease-in",
        },
      ),
    );
    pengamat.disconnect();
  },
  { threshold: 0.3 },
).observe($("footer"));

/* Foto dari profil.js. Kalau file tidak ditemukan, muncul pesan */
const [foto1, foto2] = $$("#foto img");
foto1.onerror = () => {
  foto.textContent = "Foto tidak ditemukan: " + profil.foto;
};
foto1.src = profil.foto;
foto2.onerror = () => foto2.remove();
if (profil.fotoKedua) foto2.src = profil.fotoKedua;
else foto2.remove();

/* Ikon aplikasi: kalau gambarnya belum ada, tampilkan namanya */
$$(".stiker img").forEach((img) => {
  const stiker = img.parentElement;
  const nama = img.alt;
  stiker.title = nama;
  img.onerror = () => (stiker.textContent = nama);
  img.src = img.getAttribute("src");
});

/* Tombol "Lihat proyek": pindah ke menu Portfolio, tab Projects */
$('a.tombol[href="#portofolio"]').onclick = (e) => {
  e.preventDefault();
  $('.tab button[data-t="proyek"]').click();
  $("#portofolio").scrollIntoView({ behavior: "instant" });
};
