import { useState, useEffect } from 'react';
import adminApi from '../../utils/adminApi';
import { ImageUpload, Modal, Field, SaveBtn, inputCls, textareaCls, selectCls } from './AdminComponents';

const EMPTY = {
  title: '', slug: '', excerpt: '', content: '', cover_image: '',
  category: 'architecture', published_at: new Date().toISOString().slice(0, 10),
};

function toSlug(str) {
  return str.toLowerCase()
    .replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, 'a')
    .replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, 'e')
    .replace(/ì|í|ị|ỉ|ĩ/g, 'i')
    .replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, 'o')
    .replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, 'u')
    .replace(/ỳ|ý|ỵ|ỷ|ỹ/g, 'y')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
}

export default function AdminNews() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/admin/news');
      setItems(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  const openAdd = () => { setForm(EMPTY); setModal('add'); };
  const openEdit = (item) => { setForm({ ...item }); setModal('edit'); };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Xóa bài viết "${title}"?`)) return;
    await adminApi.delete(`/admin/news/${id}`);
    load();
  };

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (modal === 'add') {
        await adminApi.post('/admin/news', form);
      } else {
        await adminApi.put(`/admin/news/${form.id}`, form);
      }
      setModal(null);
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Lỗi khi lưu.');
    } finally {
      setSaving(false);
    }
  };

  const catLabel = (c) => ({ architecture: 'Kiến trúc', interior: 'Nội thất', general: 'Chung' }[c] || c);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-[#1A1A1A]">Quản lý Tin tức</h2>
          <p className="text-sm text-gray-500 mt-0.5">{items.length} bài viết</p>
        </div>
        <button onClick={openAdd} className="px-4 py-2 bg-[#C4A882] hover:bg-[#b8976f] text-white text-sm rounded transition-colors">
          + Thêm bài viết
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Đang tải...</div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-4 py-3 text-gray-600 font-medium w-16">Ảnh</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Tiêu đề</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium hidden md:table-cell">Chuyên mục</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium hidden lg:table-cell">Ngày đăng</th>
                <th className="text-right px-4 py-3 text-gray-600 font-medium">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {items.map(item => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    {item.cover_image
                      ? <img src={item.cover_image} alt="" className="w-14 h-10 object-cover rounded" />
                      : <div className="w-14 h-10 bg-gray-100 rounded" />}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-[#1A1A1A] truncate max-w-[220px]">{item.title}</div>
                    <div className="text-gray-400 text-xs truncate max-w-[220px]">{item.excerpt}</div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="px-2 py-0.5 rounded-full text-xs bg-purple-50 text-purple-600">{catLabel(item.category)}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-600 hidden lg:table-cell">{item.published_at?.slice(0, 10)}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => openEdit(item)} className="text-blue-500 hover:text-blue-700 text-xs font-medium mr-3">Sửa</button>
                    <button onClick={() => handleDelete(item.id, item.title)} className="text-red-400 hover:text-red-600 text-xs font-medium">Xóa</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length === 0 && <div className="text-center py-12 text-gray-400">Chưa có bài viết nào.</div>}
        </div>
      )}

      {modal && (
        <Modal title={modal === 'add' ? 'Thêm bài viết mới' : 'Chỉnh sửa bài viết'} onClose={() => setModal(null)} size="lg">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Tiêu đề" required>
                <input className={inputCls} value={form.title} required onChange={e => {
                  const v = e.target.value;
                  setForm(f => ({ ...f, title: v, slug: modal === 'add' ? toSlug(v) : f.slug }));
                }} />
              </Field>
              <Field label="Slug" required>
                <input className={inputCls} value={form.slug} required onChange={e => set('slug', e.target.value)} />
              </Field>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Chuyên mục">
                <select className={selectCls} value={form.category} onChange={e => set('category', e.target.value)}>
                  <option value="architecture">Kiến trúc</option>
                  <option value="interior">Nội thất</option>
                  <option value="general">Chung</option>
                </select>
              </Field>
              <Field label="Ngày đăng">
                <input className={inputCls} type="date" value={form.published_at} onChange={e => set('published_at', e.target.value)} />
              </Field>
            </div>
            <Field label="Tóm tắt">
              <textarea className={textareaCls} rows={2} value={form.excerpt} onChange={e => set('excerpt', e.target.value)} />
            </Field>
            <Field label="Nội dung">
              <textarea className={textareaCls} rows={8} value={form.content} onChange={e => set('content', e.target.value)} placeholder="Hỗ trợ Markdown..." />
            </Field>
            <ImageUpload label="Ảnh bìa" value={form.cover_image} onChange={v => set('cover_image', v)} />
            <SaveBtn saving={saving} onCancel={() => setModal(null)} />
          </form>
        </Modal>
      )}
    </div>
  );
}
