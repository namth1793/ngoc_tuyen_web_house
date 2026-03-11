import { useState, useEffect } from 'react';
import adminApi from '../../utils/adminApi';
import { ImageUpload, Modal, Field, SaveBtn, inputCls, textareaCls, selectCls } from './AdminComponents';

const EMPTY = { name: '', role: '', content: '', avatar: '', rating: 5 };

export default function AdminTestimonials() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/admin/testimonials');
      setItems(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  const openAdd = () => { setForm(EMPTY); setModal('add'); };
  const openEdit = (item) => { setForm({ ...item }); setModal('edit'); };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Xóa đánh giá của "${name}"?`)) return;
    await adminApi.delete(`/admin/testimonials/${id}`);
    load();
  };

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (modal === 'add') {
        await adminApi.post('/admin/testimonials', form);
      } else {
        await adminApi.put(`/admin/testimonials/${form.id}`, form);
      }
      setModal(null);
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Lỗi khi lưu.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-[#1A1A1A]">Quản lý Đánh giá</h2>
          <p className="text-sm text-gray-500 mt-0.5">{items.length} đánh giá</p>
        </div>
        <button onClick={openAdd} className="px-4 py-2 bg-[#C4A882] hover:bg-[#b8976f] text-white text-sm rounded transition-colors">
          + Thêm đánh giá
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Đang tải...</div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-4 py-3 text-gray-600 font-medium w-12">Avatar</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Tên</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium hidden md:table-cell">Vai trò</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium hidden lg:table-cell">Nội dung</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Sao</th>
                <th className="text-right px-4 py-3 text-gray-600 font-medium">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {items.map(item => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    {item.avatar
                      ? <img src={item.avatar} alt="" className="w-10 h-10 object-cover rounded-full" />
                      : <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 text-lg">{item.name?.[0]}</div>}
                  </td>
                  <td className="px-4 py-3 font-medium text-[#1A1A1A]">{item.name}</td>
                  <td className="px-4 py-3 text-gray-500 hidden md:table-cell text-xs">{item.role}</td>
                  <td className="px-4 py-3 text-gray-500 hidden lg:table-cell text-xs">
                    <span className="truncate block max-w-[200px]">{item.content}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-[#C4A882]">{'★'.repeat(item.rating || 5)}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => openEdit(item)} className="text-blue-500 hover:text-blue-700 text-xs font-medium mr-3">Sửa</button>
                    <button onClick={() => handleDelete(item.id, item.name)} className="text-red-400 hover:text-red-600 text-xs font-medium">Xóa</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length === 0 && <div className="text-center py-12 text-gray-400">Chưa có đánh giá nào.</div>}
        </div>
      )}

      {modal && (
        <Modal title={modal === 'add' ? 'Thêm đánh giá mới' : 'Chỉnh sửa đánh giá'} onClose={() => setModal(null)}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Họ tên" required>
                <input className={inputCls} value={form.name} required onChange={e => set('name', e.target.value)} />
              </Field>
              <Field label="Vai trò / Dự án">
                <input className={inputCls} value={form.role} placeholder="VD: Chủ biệt thự – Đà Nẵng" onChange={e => set('role', e.target.value)} />
              </Field>
            </div>
            <Field label="Đánh giá">
              <select className={selectCls} value={form.rating} onChange={e => set('rating', Number(e.target.value))}>
                {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} sao {'★'.repeat(n)}</option>)}
              </select>
            </Field>
            <Field label="Nội dung nhận xét">
              <textarea className={textareaCls} rows={4} value={form.content} onChange={e => set('content', e.target.value)} />
            </Field>
            <ImageUpload label="Ảnh đại diện" value={form.avatar} onChange={v => set('avatar', v)} />
            <SaveBtn saving={saving} onCancel={() => setModal(null)} />
          </form>
        </Modal>
      )}
    </div>
  );
}
