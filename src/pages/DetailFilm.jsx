import { useParams, Link, useNavigate } from "react-router-dom";
import { filmList } from "../data/FilmData";
import "./DetailFilm.css";

export default function DetailFilm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const film = filmList.find((f) => f.id === id);

  if (!film) {
    return (
      <div className="detail-notfound">
        <p className="notfound-emoji">🔍</p>
        <h2>Film Tidak Ditemukan</h2>
        <p>ID "<strong>{id}</strong>" tidak ada dalam database kami.</p>
        <div className="notfound-actions">
          <Link to="/katalog" className="btn-back">← Kembali ke Katalog</Link>
          <Link to="/tidak-ditemukan" className="btn-ghost-sm">Halaman 404</Link>
        </div>
      </div>
    );
  }

  // Film lain sebagai rekomendasi (kecuali yang sedang dilihat)
  const rekomendasi = filmList.filter((f) => f.id !== id).slice(0, 4);

  return (
    <div className="detail-page">
      {/* Back button */}
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Kembali
      </button>

      <div className="detail-hero">
        {/* Poster */}
        <div className="detail-poster-wrap">
          <img src={film.gambar} alt={film.judul} className="detail-poster" />
        </div>

        {/* Info */}
        <div className="detail-info">
          <div className="detail-badges">
            <span className={`status-badge ${film.status === "Ongoing" ? "ongoing" : "tamat"}`}>
              {film.status}
            </span>
            <span className="year-badge">{film.tahun}</span>
          </div>

          <h1 className="detail-title">{film.judul}</h1>
          <p className="detail-subtitle">{film.judulJepang}</p>

          <div className="detail-rating">
            <span className="rating-star">⭐</span>
            <span className="rating-num">{film.rating}</span>
            <span className="rating-max">/ 10</span>
          </div>

          <div className="detail-stats">
            <div className="detail-stat">
              <span className="ds-label">Studio</span>
              <span className="ds-value">{film.studio}</span>
            </div>
            <div className="detail-stat">
              <span className="ds-label">Episode</span>
              <span className="ds-value">{film.episode}</span>
            </div>
            <div className="detail-stat">
              <span className="ds-label">Tahun</span>
              <span className="ds-value">{film.tahun}</span>
            </div>
          </div>

          <div className="detail-genres">
            {film.genre.map((g) => (
              <span key={g} className="genre-tag">{g}</span>
            ))}
          </div>

          <div className="detail-sinopsis">
            <h3 className="sinopsis-label">Sinopsis</h3>
            <p className="sinopsis-text">{film.sinopsis}</p>
          </div>

          <a
            href={film.trailer}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-trailer"
          >
            ▶ Tonton Trailer
          </a>
        </div>
      </div>

      {/* Rekomendasi */}
      <div className="rekomendasi">
        <h2 className="rekomen-title">Film Lainnya</h2>
        <div className="rekomen-grid">
          {rekomendasi.map((f) => (
            <Link to={`/katalog/${f.id}`} key={f.id} className="rekomen-card">
              <img src={f.gambar} alt={f.judul} className="rekomen-img" />
              <p className="rekomen-name">{f.judul}</p>
              <p className="rekomen-rating">⭐ {f.rating}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
