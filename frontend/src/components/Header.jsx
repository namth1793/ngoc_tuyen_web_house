import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo.png';

const navLinks = [
  { to: '/', label: 'Trang chủ' },
  { to: '/gioi-thieu', label: 'Giới thiệu' },
  { to: '/kien-truc', label: 'Kiến trúc' },
  { to: '/noi-that', label: 'Nội thất' },
  { to: '/tin-tuc', label: 'Tin tức' },
  { to: '/lien-he', label: 'Liên hệ' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const isHome = location.pathname === '/';
  const headerBg = scrolled || !isHome
    ? 'bg-white shadow-sm'
    : 'bg-transparent';
  const logoColor = scrolled || !isHome ? 'text-[#1A1A1A]' : 'text-white';
  const navColor = scrolled || !isHome ? 'text-[#1A1A1A]' : 'text-white';
  const burgerColor = scrolled || !isHome ? 'bg-[#1A1A1A]' : 'bg-white';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${headerBg}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center flex-shrink-0">
              <img src={logo} alt="Hoàng Kim" className="h-10 w-auto object-contain" />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `text-xs tracking-[0.2em] uppercase font-body font-medium transition-colors duration-300 pb-0.5 ${
                      isActive
                        ? 'text-[#C4A882] border-b border-[#C4A882]'
                        : `${navColor} hover:text-[#C4A882] opacity-90 hover:opacity-100`
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-4">
              <Link
                to="/lien-he"
                className={`hidden lg:inline-flex text-xs tracking-[0.2em] uppercase font-body px-5 py-2.5 border transition-all duration-300 ${
                  scrolled || !isHome
                    ? 'border-[#C4A882] text-[#C4A882] hover:bg-[#C4A882] hover:text-white'
                    : 'border-white text-white hover:bg-white hover:text-[#1A1A1A]'
                }`}
              >
                Tư vấn
              </Link>

              {/* Hamburger */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden flex flex-col gap-[5px] p-2"
                aria-label="Toggle menu"
              >
                <span className={`block w-6 h-px transition-all duration-300 ${burgerColor} ${menuOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
                <span className={`block w-4 h-px transition-all duration-300 ${burgerColor} ${menuOpen ? 'opacity-0 w-0' : ''}`} />
                <span className={`block w-6 h-px transition-all duration-300 ${burgerColor} ${menuOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-white flex flex-col pt-24 px-8 pb-12"
          >
            <nav className="flex flex-col gap-0">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 + 0.1 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `block font-heading text-3xl py-4 border-b border-gray-100 transition-colors duration-200 ${
                        isActive ? 'text-[#C4A882]' : 'text-[#1A1A1A] hover:text-[#C4A882]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-auto"
            >
              <p className="text-sm font-body text-[#999999] mb-1">Liên hệ tư vấn</p>
              <a href="tel:+84905123456" className="font-heading text-2xl text-[#1A1A1A] hover:text-[#C4A882] transition-colors">
                0905 123 456
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
