import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { shopService } from '../services/shopService';
import './GameShowcase.css';
import { getGameImageUrl } from '../utils/gameImage';

const GameShowcase = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [games, setGames] = useState([]);
  const [ownedIds, setOwnedIds] = useState(new Set());
  const [buyingId, setBuyingId] = useState(null);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const searchQuery = new URLSearchParams(location.search).get('search') || '';

  useEffect(() => {
    let active = true;
    const fetchData = async () => {
      setLoading(true);
      setLoadError('');
      const { data, error } = await shopService.getAllGames();
      if (!active) return;
      if (error) {
        setLoadError(error.message || 'Katalog belum dapat dimuat.');
        setGames([]);
      } else {
        setGames(data || []);
      }
      if (user) {
        const { data: purchases, error: purchaseError } = await shopService.getUserPurchases(user.id);
        if (!active) return;
        if (purchaseError) setLoadError(purchaseError.message || 'Library belum dapat dimuat.');
        setOwnedIds(new Set((purchases || []).map((purchase) => purchase.game_id)));
      } else {
        setOwnedIds(new Set());
      }
      setLoading(false);
    };
    fetchData();
    return () => { active = false; };
  }, [user]);

  const showToast = (text, type = 'success') => {
    setToast({ text, type });
    window.setTimeout(() => setToast(null), 3000);
  };

  const handleClaim = async (game) => {
    if (!user) {
      showToast('Masuk dulu untuk menambahkan game.', 'error');
      return;
    }
    if (Number(game.price) > 0) {
      showToast('Pembayaran game berbayar belum tersedia.', 'error');
      return;
    }
    setBuyingId(game.id);
    try {
      const result = await shopService.purchaseGame(user.id, game.id, 0);
      if (result.success) {
        setOwnedIds((previous) => new Set([...previous, game.id]));
        showToast(`${game.nama} masuk ke library.`);
      } else {
        showToast(result.message || 'Game gagal ditambahkan.', 'error');
      }
    } catch {
      showToast('Game gagal ditambahkan. Coba lagi.', 'error');
    } finally {
      setBuyingId(null);
    }
  };

  const filteredGames = searchQuery
    ? games.filter((game) => game.nama.toLowerCase().includes(searchQuery.toLowerCase()))
    : games;
  const featured = filteredGames.slice(0, 3);
  const rest = filteredGames.slice(3);

  const GameAction = ({ game }) => {
    if (ownedIds.has(game.id)) return <span className="game-card-owned">IN LIBRARY</span>;
    if (Number(game.price) > 0) return <span className="game-card-coming-soon">COMING SOON</span>;
    return (
      <button className="game-card-buy" onClick={() => handleClaim(game)} disabled={buyingId === game.id}>
        {buyingId === game.id ? 'ADDING…' : 'GET FREE'}
      </button>
    );
  };

  return (
    <section className="game-showcase" aria-labelledby="showcase-title">
      {toast && <div className={`showcase-toast ${toast.type}`} role="status">{toast.text}</div>}
      <div className="showcase-heading">
        <div>
          <span className="showcase-kicker">PIXELPLAY / DISCOVER</span>
          <h1 id="showcase-title">{searchQuery ? 'Hasil pencarian' : 'Pilih petualanganmu.'}</h1>
        </div>
        <p>{searchQuery ? `Menampilkan game yang cocok dengan “${searchQuery}”.` : 'Game pilihan, koleksi personal, dan progress bermainmu dalam satu tempat.'}</p>
      </div>

      {loading ? (
        <div className="game-showcase-empty"><div><span className="empty-tag">LOADING LIBRARY</span><h2>Lagi menyiapkan koleksimu.</h2><p>Game sebentar lagi muncul di sini.</p></div><span className="loader-mark" /></div>
      ) : loadError ? (
        <div className="game-showcase-empty"><div><span className="empty-tag">KATALOG BELUM TERSEDIA</span><h2>Belum bisa memuat game.</h2><p>{loadError}</p></div><div className="empty-graphic" aria-hidden="true">↻</div></div>
      ) : filteredGames.length === 0 ? (
        <div className="game-showcase-empty"><div><span className="empty-tag">{searchQuery ? 'NO MATCH FOUND' : 'YOUR LIBRARY STARTS HERE'}</span><h2>{searchQuery ? 'Game-nya belum ketemu.' : 'Katalog sedang menunggu game pertamamu.'}</h2><p>{searchQuery ? 'Coba kata kunci lain atau hapus pencarian untuk melihat semua game.' : 'Jalankan supabase/seed.sql di Supabase SQL Editor untuk menambahkan katalog game.'}</p></div><div className="empty-graphic" aria-hidden="true">✳</div></div>
      ) : (
        <>
          <div className="featured-row">
            {featured.map((game, index) => (
              <article key={game.id} className={`featured-card game-card ${index === 0 ? 'featured-card-lead' : ''}`}>
                <img src={getGameImageUrl(game)} alt={game.nama} />
                <div className="game-card-overlay"><div><span className="game-card-category">{Number(game.price) === 0 ? 'FREE TO CLAIM' : 'IN THE COLLECTION'}</span><p className="game-card-name">{game.nama}</p></div><GameAction game={game} /></div>
              </article>
            ))}
          </div>
          {rest.length > 0 && (
            <div className="small-grid">
              {rest.map((game) => (
                <article key={game.id} className="small-card game-card">
                  <img src={getGameImageUrl(game)} alt={game.nama} loading="lazy" />
                  <div className="game-card-overlay"><div><span className="game-card-category">{Number(game.price) === 0 ? 'FREE TO CLAIM' : 'IN THE COLLECTION'}</span><p className="game-card-name">{game.nama}</p></div><GameAction game={game} /></div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default GameShowcase;
