// Data diambil dari js/profil.js
const NAMA = profil.nama;
const DATA = {};
["proyek", "sertifikat", "penghargaan"].forEach((jenis) => {
  DATA[jenis] = profil[jenis].map((p) => [p.judul, p.isi, p.gambar]);
});
const ALAT = profil.alat.map((a) => [a.nama, a.warna, a.ikon]);

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
$$(".nama").forEach((e) => (e.textContent = NAMA));

/* Isi teks, link, dan angka kartu dari profil */
$("#perkenalan").textContent = profil.perkenalan;
["linkedin", "instagram", "github", "tiktok"].forEach(
  (m) =>
    ($$(".sosmed a").find(
      (a) =>
        a.textContent ===
        {
          linkedin: "LinkedIn",
          instagram: "Instagram",
          github: "GitHub",
          tiktok: "TikTok",
        }[m],
    ).href = profil[m]),
);
$$("#bento .kartu b")
  .slice(0, 3)
  .forEach(
    (b, i) =>
      (b.textContent = [profil.proyek, profil.sertifikat, profil.penghargaan][
        i
      ].length),
  );
