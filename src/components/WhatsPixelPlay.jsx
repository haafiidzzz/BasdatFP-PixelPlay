import './WhatsPixelPlay.css';

const genreNames = ['Action', 'Adventure', 'RPG', 'Shooter', 'Puzzle', 'Strategy', 'Horror', 'Arcade'];

const WhatsPixelPlay = () => (
  <section className="whats-pixelplay" aria-labelledby="about-title">
    <div className="about-heading">
      <div><span className="section-kicker">MORE THAN A GAME LIST</span><h2 className="section-title" id="about-title">Your play, in one place.</h2></div>
      <p>PixelPlay membantu kamu menata koleksi dan melihat perjalanan bermainmu tumbuh dari waktu ke waktu.</p>
    </div>
    <div className="info-box">
      <div className="info-content">
        <div className="info-left">
          <span className="about-mark" aria-hidden="true">P<span>.</span></span>
          <p className="info-tagline">Temukan. Koleksi.<br />Main lagi.</p>
          <p className="info-desc">Jelajahi katalog, simpan game ke library personal, catat sesi bermain, dan kumpulkan achievement. Semua progress kamu tinggal satu tempat.</p>
          <div className="info-stats">
            <div className="stat-item"><span className="stat-number">08</span><span className="stat-label">genre pilihan</span></div>
            <div className="stat-item"><span className="stat-number">01</span><span className="stat-label">library personal</span></div>
            <div className="stat-item"><span className="stat-number">∞</span><span className="stat-label">next sessions</span></div>
          </div>
        </div>
        <div className="info-right">
          <p className="info-right-title">Cari sesuai mood</p>
          <div className="genre-tags">
            {genreNames.map((genre, index) => <span key={genre} className="genre-tag"><i>0{index + 1}</i>{genre}</span>)}
          </div>
          <div className="about-feature-list">
            <div><span className="about-feature-icon">▤</span><span><b>Koleksi milikmu</b><small>Game yang sudah ditambahkan tersimpan di library.</small></span></div>
            <div><span className="about-feature-icon">↗</span><span><b>Progress terlihat</b><small>Lihat sesi bermain, achievement, dan poinmu.</small></span></div>
            <div><span className="about-feature-icon">⌁</span><span><b>Ruang terus berkembang</b><small>Katalog dan pengalaman PixelPlay bisa tumbuh bareng kamu.</small></span></div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default WhatsPixelPlay;
