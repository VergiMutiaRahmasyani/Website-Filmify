import { Link } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  return (
    <div className="notfound-page">
      <div className="nf-bg">
        <div className="nf-orb" />
      </div>
      <div className="nf-content">
        <p className="nf-emoji">😵</p>
        <h1 className="nf-code">
          <span className="nf-red">4</span>0<span className="nf-red">4</span>
        </h1>
        <h2 className="nf-title">Halaman Tidak Ditemukan</h2>
        <p className="nf-desc">
          Sepertinya halaman yang kamu cari tidak ada atau sudah dihapus. Mungkin
          kamu salah ketik URL?
        </p>
        <div className="nf-actions">
          <Link to="/" className="btn-home">← Ke Beranda</Link>
          <Link to="/katalog" className="btn-katalog">Lihat Katalog</Link>
        </div>

        <div className="nf-suggest">
          <p className="nf-suggest-label">Coba halaman ini:</p>
          <div className="nf-suggest-links">
            <Link to="/" className="nf-link">/</Link>
            <Link to="/katalog" className="nf-link">/katalog</Link>
            <Link to="/katalog/death-note" className="nf-link">/katalog/death-note</Link>
            <Link to="/about" className="nf-link">/about</Link>
            <Link to="/contact" className="nf-link">/contact</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
