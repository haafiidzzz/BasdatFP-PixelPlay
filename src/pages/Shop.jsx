import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { shopService } from '../services/shopService';
import { getGameImageUrl } from '../utils/gameImage';
import './Shop.css';

const Shop = () => {
  const { user } = useAuth();
  const [games, setGames] = useState([]);
  const [ownedIds, setOwnedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [buyingId, setBuyingId] = useState(null);
  const [message, setMessage] = useState(null);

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
        setLoading(false);
        return;
      }

      setGames(data || []);
      if (user) {
        const { data: purchases, error: purchaseError } = await shopService.getUserPurchases(user.id);
        if (!active) return;
        if (purchaseError) {
          setLoadError(purchaseError.message || 'Koleksi game belum dapat dimuat.');
        }
        setOwnedIds(new Set((purchases || []).map((purchase) => purchase.game_id)));
      } else {
        setOwnedIds(new Set());
      }
      setLoading(false);
    };

    fetchData();
    return () => { active = false; };
  }, [user]);

  const handleBuy = async (game) => {
    if (!user) {
      setMessage({ type: 'error', text: 'Masuk dulu untuk menambahkan game.' });
      return;
    }
    if (Number(game.price) > 0) {
      setMessage({ type: 'error', text: 'Pembayaran game berbayar belum tersedia.' });
      return;
    }

    setBuyingId(game.id);
    try {
      const result = await shopService.purchaseGame(user.id, game.id, 0);
      if (result.success) {
        setOwnedIds((previous) => new Set([...previous, game.id]));
        setMessage({ type: 'success', text: `${game.nama} berhasil ditambahkan ke koleksi.` });
      } else {
        setMessage({ type: 'error', text: result.message || 'Game gagal ditambahkan.' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'Game gagal ditambahkan. Coba lagi.' });
    } finally {
      setBuyingId(null);
      window.setTimeout(() => setMessage(null), 3500);
    }
  };

  return (
    <section className="shop-page">
      <header className="shop-header">
        <span className="showcase-kicker">PIXELPLAY / STORE</span>
        <h1 className="shop-title">Temukan game berikutnya.</h1>
        <p className="shop-subtitle">Pilih game untuk ditambahkan ke koleksi personalmu.</p>
      </header>

      {message && <div className={`shop-toast ${message.type}`} role="status">{message.text}</div>}

      {loading ? (
        <div className="shop-state"><span className="loader-mark" />Memuat katalog game...</div>
      ) : loadError ? (
        <div className="shop-state error" role="alert">{loadError}</div>
      ) : games.length === 0 ? (
        <div className="shop-state">Katalog masih kosong. Jalankan <code>supabase/seed.sql</code> di Supabase SQL Editor.</div>
      ) : (
        <div className="shop-grid">
          {games.map((game) => {
            const owned = ownedIds.has(game.id);
            const free = Number(game.price) === 0;
            return (
              <article key={game.id} className={`shop-card ${owned ? 'owned' : ''}`}>
                <div className="shop-card-cover">
                  <img src={getGameImageUrl(game)} alt={game.nama} loading="lazy" />
                  <span className="shop-card-price">{free ? 'GRATIS' : `Rp ${Number(game.price).toLocaleString('id-ID')}`}</span>
                  {owned && <span className="owned-badge">SUDAH DIMILIKI</span>}
                </div>
                <div className="shop-card-info">
                  <h2 className="shop-card-title">{game.nama}</h2>
                  <div className="shop-card-footer">
                    <span className="shop-card-caption">{free ? 'Tambahkan ke koleksi' : 'Pembayaran segera hadir'}</span>
                    {owned ? (
                      <button className="btn-owned" type="button" disabled>Di koleksi</button>
                    ) : (
                      <button
                        className="btn-buy"
                        type="button"
                        onClick={() => handleBuy(game)}
                        disabled={buyingId === game.id || !free}
                      >
                        {buyingId === game.id ? 'Menambahkan...' : free ? 'Klaim' : 'Segera'}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Shop;
