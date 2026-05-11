import { Link } from "react-router-dom";
import { filmList } from "../data/FilmData";
import FilmCard from "../components/FilmCard";
import "./Home.css";

export default function Home() {
  const featured = filmList.slice(0, 3);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orb hero-orb1" />
          <div className="hero-orb hero-orb2" />
        </div>
        <div className="hero-content">
          <p className="hero-eyebrow">🎌 Selamat Datang di</p>
          <h1 className="hero-title">
            <span className="hero-title-red">FILM</span>IFY
          </h1>
          <p className="hero-desc">
            Temukan, eksplorasi, dan simpan film favoritmu. Database lengkap
            dengan informasi detail setiap judul.
          </p>
          <div className="hero-actions">
            <Link to="/katalog" className="btn-primary">
              Jelajahi Katalog →
            </Link>
            <Link to="/about" className="btn-ghost">
              Tentang Kami
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">{filmList.length}+</span>
              <span className="stat-label">Film</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">5+</span>
              <span className="stat-label">Genre</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">Free</span>
              <span className="stat-label">Akses</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="featured">
        <div className="section-header">
          <h2 className="section-title">
            Film <span className="text-red">Populer</span>
          </h2>
          <Link to="/katalog" className="see-all">
            Lihat Semua →
          </Link>
        </div>
        <div className="featured-grid">
          {featured.map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
      </section>
    </div>
  );
}
