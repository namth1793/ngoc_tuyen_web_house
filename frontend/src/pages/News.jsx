import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../utils/api';
import BlogCard from '../components/BlogCard';
import ScrollReveal from '../components/ScrollReveal';

export default function News() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/news')
      .then((res) => setArticles(res.data.data))
      .catch(() => setError('Không thể tải bài viết. Vui lòng thử lại.'))
      .finally(() => setLoading(false));
  }, []);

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
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=80"
            alt="Tin tức"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="relative container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <p className="text-xs tracking-[0.4em] uppercase font-body text-[#C4A882] mb-4">Kiến thức & Cảm hứng</p>
            <h1 className="font-heading text-5xl md:text-6xl text-white">Tin tức</h1>
          </motion.div>
        </div>
      </section>

      {/* Articles */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <ScrollReveal>
            <div className="mb-12">
              <p className="section-label">Bài viết</p>
              <h2 className="section-title">Tất cả bài viết</h2>
            </div>
          </ScrollReveal>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <div className="skeleton" style={{ aspectRatio: '16/9' }} />
                  <div className="skeleton h-4 w-1/3" />
                  <div className="skeleton h-6" />
                  <div className="skeleton h-4" />
                  <div className="skeleton h-4 w-5/6" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <p className="text-[#999999] font-body">{error}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
              {articles.map((article, i) => (
                <BlogCard key={article.id} article={article} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-[#F9F7F4]">
        <div className="container-custom">
          <ScrollReveal>
            <div className="max-w-2xl mx-auto text-center">
              <p className="section-label">Cập nhật mới nhất</p>
              <h2 className="section-title mb-4">Đăng ký nhận tin</h2>
              <p className="section-subtitle mb-8">
                Nhận các bài viết về kiến trúc, thiết kế nội thất và cảm hứng sáng tạo ngay trong hộp thư của bạn.
              </p>
              <form
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Email của bạn"
                  className="flex-1 px-4 py-3 border border-gray-200 font-body text-sm focus:outline-none focus:border-[#C4A882] bg-white"
                />
                <button type="submit" className="btn-primary whitespace-nowrap">
                  Đăng ký
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  );
}
