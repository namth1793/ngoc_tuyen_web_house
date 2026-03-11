import { useState } from 'react';
import adminApi from '../../utils/adminApi';

// ===== IMAGE UPLOAD =====
export function ImageUpload({ value, onChange, label = 'Ảnh' }) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await adminApi.post('/upload/image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onChange(res.data.url);
    } catch (err) {
      alert(err.response?.data?.message || 'Upload ảnh thất bại.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {value && (
        <div className="relative inline-block mb-2">
          <img src={value} alt="" className="h-24 w-auto object-cover rounded border border-gray-200" />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center hover:bg-red-600"
          >×</button>
        </div>
      )}
      <label className={`cursor-pointer inline-flex items-center gap-2 px-3 py-2 border border-dashed border-gray-300 rounded text-sm text-gray-500 hover:border-[#C4A882] hover:text-[#C4A882] transition-colors ${uploading ? 'opacity-50 pointer-events-none' : ''}`}>
        <input type="file" accept="image/*" className="hidden" onChange={handleFile} disabled={uploading} />
        {uploading ? (
          <><span className="inline-block animate-spin">↻</span> Đang tải lên...</>
        ) : (
          <><span>📷</span> {value ? 'Đổi ảnh' : 'Chọn ảnh'}</>
        )}
      </label>
    </div>
  );
}

// ===== MULTI IMAGE UPLOAD =====
export function MultiImageUpload({ value = [], onChange, label = 'Hình ảnh' }) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await adminApi.post('/upload/image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onChange([...value, res.data.url]);
    } catch (err) {
      alert(err.response?.data?.message || 'Upload ảnh thất bại.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const remove = (idx) => onChange(value.filter((_, i) => i !== idx));

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <div className="flex flex-wrap gap-2 mb-2">
        {value.map((url, idx) => (
          <div key={idx} className="relative">
            <img src={url} alt="" className="h-20 w-28 object-cover rounded border border-gray-200" />
            <button
              type="button"
              onClick={() => remove(idx)}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center hover:bg-red-600"
            >×</button>
          </div>
        ))}
        <label className={`cursor-pointer h-20 w-28 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center text-gray-400 hover:border-[#C4A882] hover:text-[#C4A882] transition-colors text-xs text-center ${uploading ? 'opacity-50 pointer-events-none' : ''}`}>
          <input type="file" accept="image/*" className="hidden" onChange={handleFile} disabled={uploading} />
          {uploading ? <span className="inline-block animate-spin text-lg">↻</span> : <><span className="text-2xl leading-none">+</span><span>Thêm ảnh</span></>}
        </label>
      </div>
    </div>
  );
}

// ===== MODAL =====
export function Modal({ title, onClose, children, size = 'md' }) {
  const sizeMap = { sm: 'max-w-md', md: 'max-w-2xl', lg: 'max-w-4xl' };
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-10 overflow-y-auto">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className={`relative bg-white rounded-lg shadow-2xl w-full ${sizeMap[size]} my-4`}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-lg z-10">
          <h3 className="font-heading text-lg text-[#1A1A1A]">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none w-8 h-8 flex items-center justify-center">×</button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

// ===== FORM FIELD =====
export function Field({ label, required, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {children}
    </div>
  );
}

// ===== INPUT CLASSES =====
export const inputCls = 'w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#C4A882] transition-colors';
export const textareaCls = 'w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#C4A882] transition-colors resize-y';
export const selectCls = 'w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#C4A882] transition-colors bg-white';

// ===== SAVE BUTTON =====
export function SaveBtn({ saving, onCancel }) {
  return (
    <div className="flex justify-end gap-3 pt-4 mt-4 border-t border-gray-100">
      <button type="button" onClick={onCancel} className="px-4 py-2 border border-gray-200 rounded text-sm text-gray-600 hover:bg-gray-50 transition-colors">
        Hủy
      </button>
      <button type="submit" disabled={saving} className="px-6 py-2 bg-[#C4A882] hover:bg-[#b8976f] text-white rounded text-sm font-medium transition-colors disabled:opacity-50">
        {saving ? 'Đang lưu...' : 'Lưu lại'}
      </button>
    </div>
  );
}
