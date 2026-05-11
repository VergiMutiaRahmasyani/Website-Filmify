import { useState } from "react";
import { filmList, allGenre } from "../data/FilmData";
import FilmCard from "../components/FilmCard";
import "./Katalog.css";

export default function Katalog() {
  // === STATE MANAGEMENT ===
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("Semua");
  const [selectedStatus, setSelectedStatus] = useState("Semua");
  const [sortBy, setSortBy] = useState("rating");

  // Filter + Search Logic
  const filteredFilms = filmList
    .filter((film) => {
      const cocokSearch = film.judul
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const cocokGenre =
        selectedGenre === "Semua" || film.genre.includes(selectedGenre);
      const cocokStatus =
        selectedStatus === "Semua" || film.status === selectedStatus;
      return cocokSearch && cocokGenre && cocokStatus;
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "tahun") return b.tahun - a.tahun;
      if (sortBy === "judul") return a.judul.localeCompare(b.judul);
      return 0;
    });

  const handleReset = () => {
    setSearchQuery("");
    setSelectedGenre("Semua");
    setSelectedStatus("Semua");
    setSortBy("rating");
  };

  return (
    <div className="katalog-page">
      <div className="katalog-header">
        <h1 className="katalog-title">
          Semua <span className="text-red">Film</span>
        </h1>
        <p className="katalog-subtitle">
          {filteredFilms.length} film ditemukan
        </p>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        {/* Search */}
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Cari judul film..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => setSearchQuery("")}>
              ✕
            </button>
          )}
        </div>

        {/* Status Filter */}
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="filter-select"
        >
          <option value="Semua">Semua Status</option>
          <option value="Ongoing">Ongoing</option>
          <option value="Tamat">Tamat</option>
        </select>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="filter-select"
        >
          <option value="rating">Rating Tertinggi</option>
          <option value="tahun">Tahun Terbaru</option>
          <option value="judul">Nama A-Z</option>
        </select>

        {/* Reset */}
        <button className="btn-reset" onClick={handleReset}>
          Reset Filter
        </button>
      </div>

      {/* Genre Tabs */}
      <div className="genre-tabs">
        {allGenre.map((genre) => (
          <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            className={`genre-btn ${selectedGenre === genre ? "active" : ""}`}
          >
            {genre}
          </button>
        ))}
      </div>

      {/* Results */}
      {filteredFilms.length > 0 ? (
        <div className="film-grid">
          {filteredFilms.map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p className="empty-emoji">😢</p>
          <p className="empty-title">Film tidak ditemukan</p>
          <p className="empty-desc">
            Coba ubah kata kunci pencarian atau filter yang dipilih.
          </p>
          <button className="btn-primary-sm" onClick={handleReset}>
            Reset Semua Filter
          </button>
        </div>
      )}
    </div>
  );
}
