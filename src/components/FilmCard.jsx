import { Link } from "react-router-dom";
import "./FilmCard.css";

export default function FilmCard({ film }) {
  return (
    <Link to={`/katalog/${film.id}`} className="film-card">
      <div className="card-img-wrap">
        <img src={film.gambar} alt={film.judul} className="card-img" />
        <div className="card-overlay">
          <span className="card-cta">Lihat Detail →</span>
        </div>
        <span className={`card-status ${film.status === "Ongoing" ? "ongoing" : "tamat"}`}>
          {film.status}
        </span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{film.judul}</h3>
        <p className="card-subtitle">{film.judulFilm}</p>
        <div className="card-meta">
          <span className="card-rating">⭐ {film.rating}</span>
          <span className="card-year">{film.tahun}</span>
          <span className="card-ep">{film.episode} eps</span>
        </div>
        <div className="card-genres">
          {film.genre.slice(0, 2).map((g) => (
            <span key={g} className="genre-tag">{g}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
