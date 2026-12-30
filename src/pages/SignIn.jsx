import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/authService';
import './SignUp.css';

const SignIn = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    const { error } = await authService.signIn(formData);

    if (error) {
      setMessage({
        type: 'error',
        text: error.message === 'Invalid login credentials'
          ? 'Email atau password salah!'
          : error.message,
      });
      setLoading(false);
    } else {
      setMessage({ type: 'success', text: 'Login berhasil! Redirecting...' });
      // Redirect ke home setelah 1 detik
      setTimeout(() => {
        navigate('/');
      }, 1000);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <span className="showcase-kicker">PIXELPLAY / PLAYER ACCESS</span>
        <h1 className="auth-title">Senang melihatmu lagi.</h1>
        <p className="auth-subtitle">Masuk dan lanjutkan petualanganmu.</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">EMAIL</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="nama@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">PASSWORD</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Masukkan password"
              required
            />
          </div>

          {message.text && (
            <div className={`message message-${message.type}`}>
              {message.text}
            </div>
          )}

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Memeriksa akun...' : 'Masuk ke PixelPlay'}
          </button>
        </form>
        

        <p className="auth-footer">
          Belum punya akun?{' '}
          <Link to="/signup" className="auth-link">Buat akun</Link>
        </p>
      </div>
    </div>
  );
};

export default SignIn;