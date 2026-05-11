import { Link } from "react-router-dom";
import "./About.css";

export default function About() {
  const fitur = [
    {
      judul: "Katalog Lengkap",
      deskripsi: "Database film dari berbagai genre dan era.",
    },
    {
      judul: "Pencarian Cepat",
      deskripsi: "Cari film berdasarkan judul secara real-time.",
    },
    {
      judul: "Filter Genre",
      deskripsi: "Saring film berdasarkan genre favoritmu.",
    },
  ];

  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="about-orb" />
        <h1 className="about-title">
          Tentang <span className="text-red">FilmIfy</span>
        </h1>
        <p className="about-lead">
          Filmify adalah platform katalog film berbasis web yang dibangun
          dengan React. Proyek ini merupakan tugas frontend development untuk
          mempelajari routing dan state management.
        </p>
      </div>

      {/* Fitur */}
      <div className="about-section">
        <h2 className="section-h2">Fitur Aplikasi</h2>
        <div className="fitur-grid">
          {fitur.map((f) => (
            <div key={f.judul} className="fitur-card">
              <span className="fitur-icon">{f.icon}</span>
              <h3 className="fitur-judul">{f.judul}</h3>
              <p className="fitur-desc">{f.deskripsi}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Routing Info */}
      <div className="about-section">
        <h2 className="section-h2">Struktur Routing</h2>
        <div className="routing-list">
          {[
            { path: "/", tipe: "Statis", deskripsi: "Halaman beranda dengan hero section dan film populer" },
            { path: "/katalog", tipe: "Statis", deskripsi: "Daftar semua film dengan fitur pencarian & filter (state management)" },
            { path: "/katalog/:id", tipe: "Dinamis", deskripsi: "Detail film berdasarkan ID — contoh: /katalog/death-note" },
            { path: "/about", tipe: "Statis", deskripsi: "Halaman tentang aplikasi ini" },
            { path: "/tidak-ditemukan", tipe: "Statis", deskripsi: "Halaman 404 ketika URL tidak ditemukan" },
          ].map((r) => (
            <div key={r.path} className="route-item">
              <div className="route-left">
                <code className="route-path">{r.path}</code>
                <span className={`route-tipe ${r.tipe === "Dinamis" ? "dinamis" : "statis"}`}>
                  {r.tipe}
                </span>
              </div>
              <p className="route-desc">{r.deskripsi}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="about-cta">
        <Link to="/katalog" className="btn-primary-lg">Mulai Jelajahi →</Link>
      </div>
    </div>
  );
}
