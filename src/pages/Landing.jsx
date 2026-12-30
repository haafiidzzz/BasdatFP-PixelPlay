import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEffect } from 'react';
import './Landing.css';
import doom from '../assets/Doom.gif';
import slendrina from '../assets/slendrina.gif';
import tombRaider from '../assets/tombraider.gif';
import simcity from '../assets/simcity.gif';

const picks = [
  { image: doom, title: 'Doom', genre: 'Action', tone: 'coral' },
  { image: tombRaider, title: 'Tomb Raider', genre: 'Adventure', tone: 'lime' },
  { image: simcity, title: 'SimCity', genre: 'Strategy', tone: 'blue' },
  { image: slendrina, title: 'Slendrina', genre: 'Horror', tone: 'violet' },
];

const features = [
  { number: '01', title: 'Temukan game', copy: 'Jelajahi pilihan game dari berbagai genre dan temukan yang pas untuk sesi bermainmu.' },
  { number: '02', title: 'Bangun koleksi', copy: 'Simpan game pilihanmu dalam satu library yang rapi dan mudah dibuka kembali.' },
  { number: '03', title: 'Catat progress', copy: 'Kumpulkan achievement dan lihat posisimu di leaderboard PixelPlay.' },
];

const genres = [
  { name: 'Action', mood: 'Tempo cepat', mark: 'A' },
  { name: 'Adventure', mood: 'Jelajah dunia', mark: '↗' },
  { name: 'RPG', mood: 'Cerita & karakter', mark: 'R' },
  { name: 'Shooter', mood: 'Bidik sasaran', mark: '+' },
  { name: 'Puzzle', mood: 'Asah logika', mark: '◇' },
  { name: 'Strategy', mood: 'Rencanakan langkah', mark: 'S' },
  { name: 'Horror', mood: 'Uji nyali', mark: '!' },
  { name: 'Arcade', mood: 'Satu ronde lagi', mark: '▦' },
];

const faqs = [
  {
    question: 'Apa itu PixelPlay?',
    answer: 'PixelPlay adalah tempat untuk menemukan game, menyimpan koleksi pribadi, dan melihat perjalanan bermainmu.',
  },
  {
    question: 'Progress apa saja yang bisa dicatat?',
    answer: 'Kamu bisa mencatat sesi bermain, melihat riwayat game di library, membuka pencapaian, dan mengumpulkan poin.',
  },
  {
    question: 'Apakah semua game bisa langsung dibeli?',
    answer: 'Game gratis bisa diklaim ke library. Pembayaran untuk game berbayar belum tersedia saat ini.',
  },
];

const Landing = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) navigate('/', { replace: true });
  }, [user, loading, navigate]);

  if (loading) return <div className="landing-loading"><span className="loader-mark" />Menyiapkan PixelPlay...</div>;

  const scrollToFeatures = () => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="landing">
      <header className="landing-topbar">
        <a href="#top" className="landing-brand" aria-label="PixelPlay">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
          <span className="brand-word">pixel<span>play</span></span>
        </a>
        <nav className="landing-nav" aria-label="Navigasi landing page">
          <button className="landing-nav-link" onClick={scrollToFeatures}>Cara kerja</button>
          <button className="landing-nav-link" onClick={() => navigate('/signin')}>Masuk</button>
          <button className="button button-primary landing-nav-cta" onClick={() => navigate('/signup')}>Buat akun <span aria-hidden="true">↗</span></button>
        </nav>
      </header>

      <main className="landing-main" id="top">
        <section className="landing-hero">
          <div className="landing-copy">
            <div className="eyebrow"><span className="eyebrow-dot" />RUANG MAINMU DIMULAI DI SINI</div>
            <h1>Main lebih jauh.<br />Koleksi <span>lebih seru.</span></h1>
            <p className="landing-lede">Satu tempat untuk menemukan game, menyimpan favorit, dan mencatat setiap pencapaianmu.</p>
            <div className="landing-actions">
              <button className="button button-primary button-large" onClick={() => navigate('/signup')}>Mulai bermain <span aria-hidden="true">↗</span></button>
              <button className="button button-quiet button-large" onClick={scrollToFeatures}>Kenali PixelPlay <span aria-hidden="true">↓</span></button>
            </div>
            <div className="landing-proof">
              <span className="proof-genre-count" aria-hidden="true">08</span>
              <p><strong>8 genre</strong><br /><span>untuk berbagai mood bermain</span></p>
            </div>
          </div>

          <div className="landing-art" aria-label="Pilihan game PixelPlay">
            <div className="art-frame art-frame-main">
              <img src={doom} alt="Artwork game Doom" />
              <div className="art-shade" />
              <div className="art-topline"><span>PIXELPLAY SELECTS</span><span>VOL. 01</span></div>
              <div className="art-caption"><span className="art-tag">AKSI / KLASIK</span><strong>Pilih quest<br />berikutnya.</strong></div>
              <div className="art-corner-mark" aria-hidden="true">↗</div>
            </div>
            <div className="art-float art-float-top"><span className="float-icon">✳</span><span>TEMUKAN<br /><b>GAME BARU</b></span></div>
            <div className="art-float art-float-bottom"><span className="signal-bars"><i /><i /><i /></span><span>SIAP MAIN<br /><b>SATU RONDE LAGI</b></span></div>
            <div className="art-orbit" aria-hidden="true" />
          </div>
        </section>

        <section className="landing-picks" aria-labelledby="picks-title">
          <div className="landing-section-heading">
            <div><span className="section-kicker">PILIHAN PIXELPLAY</span><h2 id="picks-title">Setiap mood, ada gamenya.</h2></div>
            <p>Dari aksi cepat sampai dunia yang bikin betah berlama-lama.</p>
          </div>
          <div className="landing-pick-grid">
            {picks.map((pick, index) => (
              <button className={`landing-pick-card pick-${pick.tone}`} key={pick.title} onClick={() => navigate('/signup')}>
                <div className="pick-art"><img src={pick.image} alt="" loading="lazy" /><span className="pick-index">0{index + 1}</span><span className="pick-arrow">↗</span></div>
                <div className="pick-info"><div><span>{pick.genre}</span><h3>{pick.title}</h3></div><span className="pick-open" aria-hidden="true">↗</span></div>
              </button>
            ))}
          </div>
        </section>

        <section className="landing-genres" aria-labelledby="genres-title">
          <div className="landing-section-heading">
            <div><span className="section-kicker">DELAPAN CARA BERMAIN</span><h2 id="genres-title">Pilih dunia yang cocok.</h2></div>
            <p>Mau tantangan singkat atau petualangan panjang? Mulai dari genre yang paling pas dengan mood-mu.</p>
          </div>
          <div className="landing-genre-grid">
            {genres.map((genre, index) => (
              <button
                className="landing-genre-card"
                key={genre.name}
                type="button"
                onClick={() => navigate('/signup')}
                aria-label={`Jelajahi ${genre.name}: ${genre.mood}`}
              >
                <span className="landing-genre-index">0{index + 1}</span>
                <span className="landing-genre-mark" aria-hidden="true">{genre.mark}</span>
                <span className="landing-genre-name">{genre.name}</span>
                <span className="landing-genre-mood">{genre.mood}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="landing-how" id="how-it-works">
          <div className="landing-section-heading">
            <div><span className="section-kicker">BUAT SESI MAIN LEBIH TERATUR</span><h2>Mulai sederhana.<br /><span>Main sesukamu.</span></h2></div>
            <p>PixelPlay menyatukan hal-hal yang bikin pengalaman main lebih teratur—tanpa kehilangan serunya.</p>
          </div>
          <div className="landing-feature-grid">
            {features.map((feature) => (
              <article className="landing-feature-card" key={feature.number}>
                <span className="feature-number">{feature.number}</span>
                <span className="feature-glyph" aria-hidden="true">{feature.number === '01' ? '⌕' : feature.number === '02' ? '▤' : '↗'}</span>
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="landing-faq" aria-labelledby="faq-title">
          <div className="landing-section-heading">
            <div><span className="section-kicker">YANG SERING DITANYAKAN</span><h2 id="faq-title">Sebelum mulai.</h2></div>
            <p>Info singkat tentang koleksi dan progress bermainmu di PixelPlay.</p>
          </div>
          <div className="landing-faq-list">
            {faqs.map((faq) => (
              <details className="landing-faq-item" key={faq.question}>
                <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="landing-cta">
          <div className="cta-grid-mark" aria-hidden="true" />
          <div><span className="section-kicker">GILIRANMU UNTUK MAIN</span><h2>Siap mulai koleksi?</h2><p>Buat akun dan jadikan PixelPlay tempat pulang untuk sesi main berikutnya.</p></div>
          <button className="button button-dark button-large" onClick={() => navigate('/signup')}>Gabung PixelPlay <span aria-hidden="true">↗</span></button>
        </section>
      </main>

      <footer className="landing-footer"><span>© 2026 PixelPlay</span><span>Dibuat untuk kamu yang suka bermain.</span></footer>
    </div>
  );
};

export default Landing;
