import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import adminApi from '../../utils/adminApi';
import AdminProjects from './AdminProjects';
import AdminNews from './AdminNews';
import AdminTestimonials from './AdminTestimonials';
import AdminFAQs from './AdminFAQs';
import AdminContacts from './AdminContacts';

const NAV = [
  { id: 'overview', label: 'Tổng quan', icon: '◈' },
  { id: 'projects', label: 'Dự án', icon: '🏗' },
  { id: 'news', label: 'Tin tức', icon: '📰' },
  { id: 'testimonials', label: 'Đánh giá', icon: '⭐' },
  { id: 'faqs', label: 'FAQ', icon: '❓' },
  { id: 'contacts', label: 'Liên hệ', icon: '📩' },
];

// ===== OVERVIEW SECTION =====
function Overview() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    adminApi.get('/admin/stats').then(res => setStats(res.data.data)).catch(() => {});
  }, []);

  const cards = [
    { label: 'Dự án', value: stats?.projects, color: 'bg-blue-50 text-blue-600', icon: '🏗' },
    { label: 'Tin tức', value: stats?.news, color: 'bg-purple-50 text-purple-600', icon: '📰' },
    { label: 'Đánh giá', value: stats?.testimonials, color: 'bg-yellow-50 text-yellow-600', icon: '⭐' },
    { label: 'FAQ', value: stats?.faqs, color: 'bg-green-50 text-green-600', icon: '❓' },
    { label: 'Liên hệ', value: stats?.contacts, color: 'bg-red-50 text-red-500', icon: '📩' },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#1A1A1A]">Tổng quan</h2>
        <p className="text-sm text-gray-500 mt-0.5">Thống kê nội dung website Hoàng Kim</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {cards.map(card => (
          <div key={card.label} className="bg-white rounded-lg shadow-sm p-5">
            <div className="text-2xl mb-2">{card.icon}</div>
            <div className="text-3xl font-bold text-[#1A1A1A] mb-1">
              {stats ? card.value : <span className="animate-pulse">—</span>}
            </div>
            <div className="text-sm text-gray-500">{card.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="font-medium text-[#1A1A1A] mb-4">Thông tin đăng nhập Admin</h3>
        <div className="bg-[#F9F7F4] rounded p-4 text-sm text-gray-600 space-y-2">
          <div><span className="text-gray-400 w-20 inline-block">Email:</span> admin@hoangkim.vn</div>
          <div><span className="text-gray-400 w-20 inline-block">Mật khẩu:</span> admin123</div>
          <div className="pt-2 text-xs text-gray-400">
            Nhớ đổi mật khẩu sau khi cài đặt Cloudinary. File cấu hình: <code className="bg-gray-100 px-1 rounded">backend/.env</code>
          </div>
        </div>
        <div className="mt-4 text-sm text-gray-600">
          <h4 className="font-medium text-[#1A1A1A] mb-2">Cấu hình Cloudinary</h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            Để upload ảnh, bạn cần tạo file <code className="bg-gray-100 px-1 rounded">backend/.env</code> dựa theo <code className="bg-gray-100 px-1 rounded">backend/.env.example</code> và điền thông tin Cloudinary của bạn.
          </p>
        </div>
      </div>
    </div>
  );
}

// ===== MAIN DASHBOARD =====
export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (!token) { navigate('/admin/login'); return; }

    adminApi.get('/auth/me')
      .then(res => setUser(res.data.user))
      .catch(() => { navigate('/admin/login'); });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    navigate('/admin/login');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-400">Đang xác thực...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-56 bg-[#1A1A1A] text-white flex flex-col flex-shrink-0">
        {/* Logo */}
        <div className="px-5 py-6 border-b border-[#2A2A2A]">
          <div className="text-[#C4A882] font-heading text-base tracking-wider uppercase">Hoàng Kim</div>
          <div className="text-gray-500 text-xs mt-1 tracking-wider">Admin Panel</div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3">
          {NAV.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm text-left mb-1 transition-colors ${
                activeTab === item.id
                  ? 'bg-[#C4A882] text-white'
                  : 'text-gray-400 hover:bg-[#2A2A2A] hover:text-white'
              }`}
            >
              <span className="text-base leading-none">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* User + Logout */}
        <div className="px-4 py-4 border-t border-[#2A2A2A]">
          <div className="text-gray-400 text-xs mb-0.5 truncate">{user.email}</div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-gray-500 hover:text-white text-xs transition-colors mt-2"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {/* Topbar */}
        <div className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            {NAV.find(n => n.id === activeTab)?.icon} <span className="font-medium text-[#1A1A1A]">{NAV.find(n => n.id === activeTab)?.label}</span>
          </div>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#C4A882] hover:underline flex items-center gap-1"
          >
            Xem trang web →
          </a>
        </div>

        {/* Content */}
        {activeTab === 'overview' && <Overview />}
        {activeTab === 'projects' && <AdminProjects />}
        {activeTab === 'news' && <AdminNews />}
        {activeTab === 'testimonials' && <AdminTestimonials />}
        {activeTab === 'faqs' && <AdminFAQs />}
        {activeTab === 'contacts' && <AdminContacts />}
      </main>
    </div>
  );
}
