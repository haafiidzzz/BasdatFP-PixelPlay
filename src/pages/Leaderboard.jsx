import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { leaderboardService } from '../services/leaderboardService';
import './Leaderboard.css';

const Leaderboard = () => {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error } = await leaderboardService.getTopUsers(100);
      if (error) throw error;
      setLeaderboard(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getMedal = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return null;
  };

  const getAvatarUrl = (avatar_url, username) => {
    if (avatar_url) return avatar_url;
    return `https://placehold.co/80x80/4EC5C1/ffffff?text=${(username || 'U').charAt(0).toUpperCase()}`;
  };

  return (
    <div className="leaderboard-page">
      <div className="leaderboard-header">
        <span className="showcase-kicker">PIXELPLAY / KOMUNITAS</span>
        <h1 className="leaderboard-title">Papan peringkat.</h1>
        <p className="leaderboard-subtitle">Lihat pemain dengan poin tertinggi di PixelPlay.</p>
      </div>

      {loading && (
        <div className="leaderboard-state">
          <p>Memuat papan peringkat...</p>
        </div>
      )}

      {error && (
        <div className="leaderboard-state error">
          <p>Gagal memuat peringkat: {error}</p>
          <button onClick={fetchLeaderboard} className="retry-btn">Coba lagi</button>
        </div>
      )}

      {!loading && !error && leaderboard.length === 0 && (
        <div className="leaderboard-state empty">
          <p className="empty-icon">🎮</p>
          <p className="empty-title">Belum ada pemain</p>
          <p className="empty-text">
            Jadilah pemain pertama yang mengisi posisi teratas.
          </p>
        </div>
      )}

      {!loading && !error && leaderboard.length > 0 && (
        <div className="leaderboard-list">
          {leaderboard.map((player, index) => {
            const rank = index + 1;
            const medal = getMedal(rank);
            const isCurrentUser = user?.id === player.user_id;
            const isTop3 = rank <= 3;

            return (
              <div
                key={player.user_id}
                className={`leaderboard-item ${isCurrentUser ? 'current-user' : ''} ${isTop3 ? 'top-three' : ''}`}
              >
                <div className="rank-section">
                  {medal ? (
                    <span className="medal">{medal}</span>
                  ) : (
                    <span className="rank-number">#{rank}</span>
                  )}
                </div>

                <div className="avatar-section">
                  <img
                    src={getAvatarUrl(player.avatar_url, player.username)}
                    alt={player.username}
                    className="user-avatar"
                  />
                </div>

                <div className="user-info">
                  <div className="user-name">
                    {player.display_name || player.username}
                    {isCurrentUser && <span className="you-badge">KAMU</span>}
                  </div>
                  <div className="user-username">@{player.username}</div>
                </div>

                <div className="points-section">
                 <span className="points-value">
  {(player.total_points || 0).toLocaleString('id-ID')}
  </span>
  <span className="points-label">POIN</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Leaderboard;