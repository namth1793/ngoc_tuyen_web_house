import { useState, useEffect } from 'react';
import adminApi from '../../utils/adminApi';

export default function AdminContacts() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => { load(); }, []);

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/admin/contacts');
      setItems(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Xóa tin nhắn này?')) return;
    await adminApi.delete(`/admin/contacts/${id}`);
    load();
  };

  const formatDate = (dt) => {
    if (!dt) return '';
    return new Date(dt).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#1A1A1A]">Tin nhắn liên hệ</h2>
        <p className="text-sm text-gray-500 mt-0.5">{items.length} tin nhắn từ khách hàng</p>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Đang tải...</div>
      ) : (
        <div className="space-y-3">
          {items.map(item => (
            <div key={item.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div
                className="flex items-center gap-4 p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => setExpanded(expanded === item.id ? null : item.id)}
              >
                <div className="flex-shrink-0 w-10 h-10 bg-[#C4A882]/10 rounded-full flex items-center justify-center text-[#C4A882] font-bold text-sm">
                  {item.name?.[0]?.toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-[#1A1A1A]">{item.name}</span>
                    {item.phone && <span className="text-gray-400 text-xs">{item.phone}</span>}
                    {item.email && <span className="text-gray-400 text-xs hidden sm:inline">{item.email}</span>}
                  </div>
                  <div className="text-gray-500 text-sm truncate mt-0.5">{item.message || '(Không có tin nhắn)'}</div>
                </div>
                <div className="flex-shrink-0 flex items-center gap-3">
                  <span className="text-gray-400 text-xs hidden md:block">{formatDate(item.created_at)}</span>
                  <span className="text-gray-400">{expanded === item.id ? '▲' : '▼'}</span>
                </div>
              </div>

              {expanded === item.id && (
                <div className="border-t border-gray-50 px-4 py-4 bg-gray-50/50">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4 text-sm">
                    <div>
                      <span className="text-gray-400 text-xs block mb-1">Họ tên</span>
                      <span className="text-[#1A1A1A] font-medium">{item.name}</span>
                    </div>
                    {item.phone && (
                      <div>
                        <span className="text-gray-400 text-xs block mb-1">Điện thoại</span>
                        <a href={`tel:${item.phone}`} className="text-[#C4A882] hover:underline">{item.phone}</a>
                      </div>
                    )}
                    {item.email && (
                      <div>
                        <span className="text-gray-400 text-xs block mb-1">Email</span>
                        <a href={`mailto:${item.email}`} className="text-[#C4A882] hover:underline">{item.email}</a>
                      </div>
                    )}
                  </div>
                  {item.message && (
                    <div className="mb-4">
                      <span className="text-gray-400 text-xs block mb-1">Nội dung</span>
                      <p className="text-gray-700 text-sm leading-relaxed bg-white p-3 rounded border border-gray-100">{item.message}</p>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-xs">{formatDate(item.created_at)}</span>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-400 hover:text-red-600 text-xs font-medium"
                    >
                      Xóa tin nhắn
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
          {items.length === 0 && (
            <div className="bg-white rounded-lg shadow-sm text-center py-12 text-gray-400">
              <div className="text-4xl mb-3">📭</div>
              Chưa có tin nhắn nào.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
