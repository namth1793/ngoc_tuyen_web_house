import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import adminApi from '../../utils/adminApi';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await adminApi.post('/auth/login', { email, password });
      localStorage.setItem('admin_token', res.data.token);
      localStorage.setItem('admin_user', JSON.stringify(res.data.user));
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Đăng nhập thất bại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1A1A1A] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo area */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 border border-[#C4A882] mb-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C4A882" strokeWidth="1.5">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
          </div>
          <h1 className="font-heading text-2xl text-white tracking-wider">HOÀNG KIM</h1>
          <p className="text-[#C4A882] text-xs tracking-[0.3em] uppercase mt-1">Admin Panel</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-[#242424] p-8 rounded-lg">
          {error && (
            <div className="mb-4 p-3 bg-red-900/30 border border-red-500/30 rounded text-red-400 text-sm">
              {error}
            </div>
          )}
          <div className="mb-4">
            <label className="block text-gray-400 text-xs tracking-wider uppercase mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#1A1A1A] border border-[#333333] text-white px-4 py-3 text-sm focus:outline-none focus:border-[#C4A882] transition-colors"
              placeholder="admin@hoangkim.vn"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-400 text-xs tracking-wider uppercase mb-2">Mật khẩu</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#1A1A1A] border border-[#333333] text-white px-4 py-3 text-sm focus:outline-none focus:border-[#C4A882] transition-colors"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#C4A882] hover:bg-[#b8976f] text-white py-3 text-sm tracking-[0.2em] uppercase font-medium transition-colors disabled:opacity-50"
          >
            {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </button>
        </form>

        <p className="text-center text-[#444] text-xs mt-6">
          <a href="/" className="hover:text-[#666] transition-colors">← Về trang chủ</a>
        </p>
      </div>
    </div>
  );
}
