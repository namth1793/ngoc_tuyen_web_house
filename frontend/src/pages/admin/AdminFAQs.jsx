import { useState, useEffect } from 'react';
import adminApi from '../../utils/adminApi';
import { Modal, Field, SaveBtn, inputCls, textareaCls } from './AdminComponents';

const EMPTY = { question: '', answer: '', order_num: 0 };

export default function AdminFAQs() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/admin/faqs');
      setItems(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  const openAdd = () => {
    const nextOrder = items.length > 0 ? Math.max(...items.map(i => i.order_num)) + 1 : 1;
    setForm({ ...EMPTY, order_num: nextOrder });
    setModal('add');
  };
  const openEdit = (item) => { setForm({ ...item }); setModal('edit'); };

  const handleDelete = async (id, question) => {
    if (!window.confirm(`Xóa câu hỏi này?`)) return;
    await adminApi.delete(`/admin/faqs/${id}`);
    load();
  };

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (modal === 'add') {
        await adminApi.post('/admin/faqs', form);
      } else {
        await adminApi.put(`/admin/faqs/${form.id}`, form);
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
          <h2 className="text-xl font-bold text-[#1A1A1A]">Quản lý FAQ</h2>
          <p className="text-sm text-gray-500 mt-0.5">{items.length} câu hỏi · Sắp xếp theo thứ tự hiển thị</p>
        </div>
        <button onClick={openAdd} className="px-4 py-2 bg-[#C4A882] hover:bg-[#b8976f] text-white text-sm rounded transition-colors">
          + Thêm câu hỏi
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Đang tải...</div>
      ) : (
        <div className="space-y-2">
          {items.map((item, idx) => (
            <div key={item.id} className="bg-white rounded-lg shadow-sm p-4 flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-[#C4A882]/10 rounded flex items-center justify-center text-[#C4A882] text-sm font-bold">
                {item.order_num}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-[#1A1A1A] mb-1">{item.question}</div>
                <div className="text-gray-500 text-sm leading-relaxed line-clamp-2">{item.answer}</div>
              </div>
              <div className="flex-shrink-0 flex items-start gap-2">
                <button onClick={() => openEdit(item)} className="text-blue-500 hover:text-blue-700 text-xs font-medium">Sửa</button>
                <button onClick={() => handleDelete(item.id)} className="text-red-400 hover:text-red-600 text-xs font-medium">Xóa</button>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <div className="bg-white rounded-lg shadow-sm text-center py-12 text-gray-400">Chưa có câu hỏi nào.</div>
          )}
        </div>
      )}

      {modal && (
        <Modal title={modal === 'add' ? 'Thêm câu hỏi mới' : 'Chỉnh sửa câu hỏi'} onClose={() => setModal(null)}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Field label="Thứ tự hiển thị">
              <input className={inputCls} type="number" value={form.order_num} onChange={e => set('order_num', Number(e.target.value))} />
            </Field>
            <Field label="Câu hỏi" required>
              <input className={inputCls} value={form.question} required onChange={e => set('question', e.target.value)} />
            </Field>
            <Field label="Câu trả lời" required>
              <textarea className={textareaCls} rows={5} value={form.answer} required onChange={e => set('answer', e.target.value)} />
            </Field>
            <SaveBtn saving={saving} onCancel={() => setModal(null)} />
          </form>
        </Modal>
      )}
    </div>
  );
}
