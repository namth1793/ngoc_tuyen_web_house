import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const services = [
  'Thiết kế Kiến trúc',
  'Thiết kế Nội thất',
  'Tư vấn Phong thủy',
  'Giám sát Thi công',
  'Thiết kế Cảnh quan',
  'Thiết kế Thương mại',
];

const quickLinks = [
  { to: '/', label: 'Trang chủ' },
  { to: '/gioi-thieu', label: 'Giới thiệu' },
  { to: '/kien-truc', label: 'Dự án Kiến trúc' },
  { to: '/noi-that', label: 'Dự án Nội thất' },
  { to: '/tin-tuc', label: 'Tin tức' },
  { to: '/lien-he', label: 'Liên hệ' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Column 1: About */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <img src={logo} alt="Hoàng Kim" className="h-10 w-auto object-contain brightness-0 invert" />
            </div>
            <p className="text-[#999999] text-sm font-body leading-relaxed mb-6">
              Studio kiến trúc và nội thất cao cấp với hơn 15 năm kinh nghiệm. Chúng tôi tạo ra không gian sống tinh tế, sang trọng và bền vững.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Facebook" className="w-9 h-9 border border-[#333333] flex items-center justify-center hover:border-[#C4A882] hover:text-[#C4A882] transition-colors duration-300 text-[#999999]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className="w-9 h-9 border border-[#333333] flex items-center justify-center hover:border-[#C4A882] hover:text-[#C4A882] transition-colors duration-300 text-[#999999]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              <a href="#" aria-label="YouTube" className="w-9 h-9 border border-[#333333] flex items-center justify-center hover:border-[#C4A882] hover:text-[#C4A882] transition-colors duration-300 text-[#999999]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="font-heading text-base mb-6 text-white">Dịch vụ</h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <span className="text-[#999999] text-sm font-body">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4 className="font-heading text-base mb-6 text-white">Liên kết nhanh</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#999999] text-sm font-body hover:text-[#C4A882] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-heading text-base mb-6 text-white">Liên hệ</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <svg className="flex-shrink-0 mt-0.5 text-[#C4A882]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span className="text-[#999999] text-sm font-body leading-relaxed">
                  123 Nguyễn Văn Linh, Hải Châu, Đà Nẵng
                </span>
              </li>
              <li className="flex gap-3">
                <svg className="flex-shrink-0 mt-0.5 text-[#C4A882]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.64 3.38 2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.84a16 16 0 0 0 6.29 6.29l.98-.98a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <a href="tel:+84905123456" className="text-[#999999] text-sm font-body hover:text-[#C4A882] transition-colors">
                  0905 123 456
                </a>
              </li>
              <li className="flex gap-3">
                <svg className="flex-shrink-0 mt-0.5 text-[#C4A882]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <a href="mailto:info@hoangkim.vn" className="text-[#999999] text-sm font-body hover:text-[#C4A882] transition-colors">
                  info@hoangkim.vn
                </a>
              </li>
              <li className="flex gap-3">
                <svg className="flex-shrink-0 mt-0.5 text-[#C4A882]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                <span className="text-[#999999] text-sm font-body">
                  T2–T7: 08:00 – 18:00
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#666666] text-xs font-body">
            © {year} Hoàng Kim Architecture & Interior. All rights reserved.
          </p>
          {/* Hidden admin link - invisible on dark background */}
          <Link
            to="/admin/login"
            className="hover:text-[#C4A882] transition-colors duration-300 opacity-30 hover:opacity-100 text-xs font-body"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
