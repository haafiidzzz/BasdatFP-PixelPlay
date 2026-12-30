import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/', label: 'Jelajah', end: true },
  { to: '/shop', label: 'Toko' },
  { to: '/library', label: 'Koleksi' },
  { to: '/leaderboard', label: 'Peringkat' },
  { to: '/achievements', label: 'Pencapaian' },
];

const Navbar = () => {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => setSearchQuery(''), [location.pathname]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/landing');
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (query) navigate(`/?search=${encodeURIComponent(query)}`);
  };

  const displayName = profile?.username || user?.email?.split('@')[0] || 'Player';

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Navigasi utama">
        <Link className="nav-brand" to="/" aria-label="PixelPlay, beranda">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
          <span className="brand-word">pixel<span>play</span></span>
        </Link>

        <div className="navbar-menu">
          {navItems.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => isActive ? 'active' : ''}>
              {label}
            </NavLink>
          ))}
        </div>

        <div className="navbar-right">
          <form className="search-box" onSubmit={handleSearch} role="search">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
              <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <input
              aria-label="Cari game"
              type="search"
              placeholder="Cari game"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
            <kbd>/</kbd>
          </form>

          <div className="user-section">
            <span className="user-avatar-small" aria-hidden="true">{displayName.slice(0, 1).toUpperCase()}</span>
            <span className="user-greeting">{displayName}</span>
            <button onClick={handleSignOut} className="signout-btn" type="button">Keluar</button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
