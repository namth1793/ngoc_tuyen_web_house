import { useState } from 'react';
import { motion } from 'framer-motion';
import api from '../utils/api';
import ScrollReveal from '../components/ScrollReveal';

const contactInfo = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: 'Địa chỉ',
    value: '123 Nguyễn Văn Linh, Hải Châu, Đà Nẵng',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.64 3.38 2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.84a16 16 0 0 0 6.29 6.29l.98-.98a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    label: 'Điện thoại',
    value: '0905 123 456',
    href: 'tel:+84905123456',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: 'Email',
    value: 'info@ngoctuyen.vn',
    href: 'mailto:info@ngoctuyen.vn',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    label: 'Giờ làm việc',
    value: 'Thứ 2 – Thứ 7: 08:00 – 18:00\nChủ nhật: Theo lịch hẹn',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'loading' | 'success' | 'error'
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Vui lòng nhập họ tên';
    if (!form.phone.trim() && !form.email.trim()) e.phone = 'Vui lòng nhập số điện thoại hoặc email';
    if (!form.message.trim()) e.message = 'Vui lòng nhập nội dung';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus('loading');
    try {
      await api.post('/contact', form);
      setStatus('success');
      setForm({ name: '', phone: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[320px] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
            alt="Liên hệ"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <p className="text-xs tracking-[0.4em] uppercase font-body text-[#C4A882] mb-4">Kết nối với chúng tôi</p>
            <h1 className="font-heading text-5xl md:text-6xl text-white">Liên hệ</h1>
          </motion.div>
        </div>
      </section>

      {/* Main */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

            {/* Left: Contact info */}
            <ScrollReveal direction="left">
              <div>
                <p className="section-label">Thông tin liên hệ</p>
                <h2 className="section-title mb-6">Hãy bắt đầu cuộc trò chuyện</h2>
                <div className="gold-line mb-8" />
                <p className="section-subtitle mb-10">
                  Chúng tôi luôn sẵn sàng lắng nghe và tư vấn cho dự án của bạn. Mọi cuộc tư vấn ban đầu đều hoàn toàn miễn phí.
                </p>

                <div className="space-y-6 mb-12">
                  {contactInfo.map((info) => (
                    <div key={info.label} className="flex items-start gap-5">
                      <div className="flex-shrink-0 w-12 h-12 bg-[#F9F7F4] flex items-center justify-center text-[#C4A882]">
                        {info.icon}
                      </div>
                      <div>
                        <div className="text-xs tracking-[0.2em] uppercase font-body text-[#999999] mb-1">{info.label}</div>
                        {info.href ? (
                          <a href={info.href} className="font-body text-[#333333] hover:text-[#C4A882] transition-colors whitespace-pre-line">
                            {info.value}
                          </a>
                        ) : (
                          <p className="font-body text-[#333333] whitespace-pre-line">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Map placeholder */}
                <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
                  <img
                    src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80"
                    alt="Bản đồ vị trí Hoàng Kim"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <div className="bg-white px-6 py-3 text-center">
                      <div className="text-[#C4A882] font-heading text-sm">Hoàng Kim Studio</div>
                      <div className="text-[#999999] text-xs font-body">123 Nguyễn Văn Linh, Đà Nẵng</div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right: Form */}
            <ScrollReveal direction="right">
              <div>
                <p className="section-label">Gửi tin nhắn</p>
                <h2 className="section-title mb-6">Liên hệ tư vấn</h2>
                <div className="gold-line mb-8" />

                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-[#F9F7F4] p-8 text-center"
                  >
                    <div className="w-16 h-16 bg-[#C4A882] rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </div>
                    <h3 className="font-heading text-xl text-[#1A1A1A] mb-2">Cảm ơn bạn!</h3>
                    <p className="font-body text-[#666666] text-sm">
                      Chúng tôi đã nhận được tin nhắn và sẽ liên hệ lại trong vòng 24 giờ.
                    </p>
                    <button
                      onClick={() => setStatus(null)}
                      className="btn-outline mt-6"
                    >
                      Gửi tin nhắn khác
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs tracking-[0.15em] uppercase font-body text-[#666666] mb-2">
                          Họ tên *
                        </label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={handleChange('name')}
                          placeholder="Nguyễn Văn A"
                          className={`w-full px-4 py-3 border font-body text-sm focus:outline-none focus:border-[#C4A882] bg-white transition-colors ${
                            errors.name ? 'border-red-400' : 'border-gray-200'
                          }`}
                        />
                        {errors.name && (
                          <p className="text-red-500 text-xs mt-1 font-body">{errors.name}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs tracking-[0.15em] uppercase font-body text-[#666666] mb-2">
                          Số điện thoại
                        </label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={handleChange('phone')}
                          placeholder="0905 000 000"
                          className={`w-full px-4 py-3 border font-body text-sm focus:outline-none focus:border-[#C4A882] bg-white transition-colors ${
                            errors.phone ? 'border-red-400' : 'border-gray-200'
                          }`}
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-xs mt-1 font-body">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs tracking-[0.15em] uppercase font-body text-[#666666] mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={handleChange('email')}
                        placeholder="email@example.com"
                        className="w-full px-4 py-3 border border-gray-200 font-body text-sm focus:outline-none focus:border-[#C4A882] bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs tracking-[0.15em] uppercase font-body text-[#666666] mb-2">
                        Nội dung *
                      </label>
                      <textarea
                        value={form.message}
                        onChange={handleChange('message')}
                        rows={6}
                        placeholder="Mô tả dự án của bạn: loại công trình, diện tích, địa điểm, ngân sách dự kiến..."
                        className={`w-full px-4 py-3 border font-body text-sm focus:outline-none focus:border-[#C4A882] bg-white transition-colors resize-none ${
                          errors.message ? 'border-red-400' : 'border-gray-200'
                        }`}
                      />
                      {errors.message && (
                        <p className="text-red-500 text-xs mt-1 font-body">{errors.message}</p>
                      )}
                    </div>

                    {status === 'error' && (
                      <div className="bg-red-50 border border-red-200 px-4 py-3">
                        <p className="text-red-600 text-sm font-body">
                          Có lỗi xảy ra. Vui lòng thử lại hoặc liên hệ trực tiếp qua điện thoại.
                        </p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === 'loading' ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeOpacity="0.3"/>
                            <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                          </svg>
                          Đang gửi...
                        </span>
                      ) : (
                        'Gửi tin nhắn'
                      )}
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Bottom banner */}
      <section className="py-16 bg-[#F9F7F4]">
        <div className="container-custom">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {[
                { title: 'Tư vấn miễn phí', desc: 'Buổi tư vấn đầu tiên không mất chi phí, không ràng buộc.' },
                { title: 'Phản hồi trong 24h', desc: 'Chúng tôi cam kết phản hồi mọi yêu cầu trong vòng 24 giờ làm việc.' },
                { title: 'Bảo mật thông tin', desc: 'Mọi thông tin của bạn được bảo mật tuyệt đối theo chính sách của chúng tôi.' },
              ].map((item, i) => (
                <div key={item.title} className="p-8 bg-white">
                  <h3 className="font-heading text-lg text-[#1A1A1A] mb-3">{item.title}</h3>
                  <p className="font-body text-[#666666] text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  );
}
