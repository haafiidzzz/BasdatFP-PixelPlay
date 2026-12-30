import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-container">
      <div className="footer-brand">
        <Link className="footer-logo" to="/">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
          <span className="brand-word">pixel<span>play</span></span>
        </Link>
        <p className="copyright">Tempat koleksi game, progress, dan pencapaianmu bertemu.</p>
      </div>
      <div className="footer-column">
        <h2 className="column-title">Jelajahi</h2>
        <Link to="/">Jelajah</Link>
        <Link to="/shop">Toko</Link>
        <Link to="/library">Koleksi</Link>
      </div>
      <div className="footer-column">
        <h2 className="column-title">Komunitas</h2>
        <Link to="/leaderboard">Peringkat</Link>
        <Link to="/achievements">Pencapaian</Link>
      </div>
      <div className="footer-note">
        <span className="footer-status"><i /> GAME ON</span>
        <p>PixelPlay · dibuat untuk pemain yang suka menjelajah.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
