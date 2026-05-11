import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1 className="contact-title">
          Hubungi <span className="text-red">Kami</span>
        </h1>

        <p className="contact-lead">
          Ada saran, pertanyaan, atau ingin berkontribusi? Jangan ragu untuk
          menghubungi kami melalui form di bawah ini.
        </p>
      </div>

      <div className="contact-form-section">
        <h2 className="contact-form-title">Kirim Pesan</h2>

        <div className="contact-form">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Nama</label>
              <input
                type="text"
                placeholder="Nama kamu"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                placeholder="email@contoh.com"
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Subjek</label>
            <input
              type="text"
              placeholder="Subjek pesan"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Pesan</label>

            <textarea
              placeholder="Tulis pesanmu di sini..."
              className="form-textarea"
              rows={5}
            />
          </div>

          <button className="btn-submit">
            Kirim Pesan →
          </button>
        </div>
      </div>
    </div>
  );
}