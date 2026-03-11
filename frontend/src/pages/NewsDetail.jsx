import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../utils/api';
import BlogCard from '../components/BlogCard';
import ScrollReveal from '../components/ScrollReveal';

function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('vi-VN', { day: '2-digit', month: 'long', year: 'numeric' });
}

// Simple markdown-lite renderer
function RenderContent({ content }) {
  if (!content) return null;

  const lines = content.split('\n');
  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={i} className="font-heading text-2xl md:text-3xl text-[#1A1A1A] mt-10 mb-4">
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} className="font-heading text-xl text-[#1A1A1A] mt-8 mb-3">
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith('**') && line.endsWith('**')) {
      elements.push(
        <p key={i} className="font-body font-semibold text-[#333333] mb-3">
          {line.slice(2, -2)}
        </p>
      );
    } else if (line.startsWith('- ')) {
      const items = [];
      let j = i;
      while (j < lines.length && lines[j].startsWith('- ')) {
        // Handle inline bold
        const text = lines[j].slice(2).replace(/\*\*(.*?)\*\*/g, (_, m) => `<strong>${m}</strong>`);
        items.push(<li key={j} className="font-body text-[#666666] leading-relaxed" dangerouslySetInnerHTML={{ __html: text }} />);
        j++;
      }
      elements.push(<ul key={i} className="list-disc list-inside space-y-2 mb-4 pl-2">{items}</ul>);
      i = j;
      continue;
    } else if (line.trim() === '') {
      // empty line - skip
    } else {
      const html = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      elements.push(
        <p key={i} className="font-body text-[#555555] text-base leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: html }} />
      );
    }
    i++;
  }

  return <>{elements}</>;
}

export default function NewsDetail() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    api.get(`/news/${slug}`)
      .then((res) => {
        setArticle(res.data.data);
        setRelated(res.data.related || []);
      })
      .catch(() => setError('Không tìm thấy bài viết.'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="pt-20">
        <div className="skeleton w-full" style={{ height: '50vh' }} />
        <div className="container-custom py-12 max-w-4xl">
          <div className="space-y-4">
            <div className="skeleton h-10 w-3/4" />
            <div className="skeleton h-4" />
            <div className="skeleton h-4 w-5/6" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="pt-32 text-center pb-32">
        <p className="font-body text-[#999999] mb-6">{error || 'Không tìm thấy bài viết.'}</p>
        <Link to="/tin-tuc" className="btn-primary">Quay lại tin tức</Link>
      </div>
    );
  }

  const categoryLabel = {
    architecture: 'Kiến trúc',
    interior: 'Nội thất',
    general: 'Tin tức',
  }[article.category] || 'Tin tức';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero */}
      <section className="relative w-full overflow-hidden pt-20">
        <div style={{ height: '55vh', minHeight: '350px' }}>
          <img
            src={article.cover_image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        </div>
        <div className="absolute inset-0 flex items-end">
          <div className="container-custom pb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs text-[#C4A882] tracking-[0.25em] uppercase font-body">{categoryLabel}</span>
                <span className="w-4 h-px bg-white/40" />
                <span className="text-xs text-white/70 font-body">{formatDate(article.published_at)}</span>
              </div>
              <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl text-white max-w-3xl leading-tight">
                {article.title}
              </h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-[#F9F7F4] py-3">
        <div className="container-custom">
          <div className="flex items-center gap-2 text-xs font-body text-[#999999]">
            <Link to="/" className="hover:text-[#C4A882] transition-colors">Trang chủ</Link>
            <span>/</span>
            <Link to="/tin-tuc" className="hover:text-[#C4A882] transition-colors">Tin tức</Link>
            <span>/</span>
            <span className="text-[#1A1A1A] truncate max-w-xs">{article.title}</span>
          </div>
        </div>
      </div>

      {/* Article content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Main article */}
            <article className="lg:col-span-2">
              <ScrollReveal>
                <div className="mb-8 pb-8 border-b border-gray-100">
                  <p className="font-body text-[#666666] text-lg leading-relaxed italic">
                    {article.excerpt}
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <div className="article-content">
                  <RenderContent content={article.content} />
                </div>
              </ScrollReveal>

              {/* Share */}
              <ScrollReveal delay={0.2}>
                <div className="mt-12 pt-8 border-t border-gray-100">
                  <div className="flex items-center gap-4">
                    <span className="text-xs tracking-[0.2em] uppercase font-body text-[#999999]">Chia sẻ:</span>
                    <div className="flex gap-2">
                      {['Facebook', 'Twitter', 'LinkedIn'].map((s) => (
                        <button
                          key={s}
                          className="text-xs tracking-wider uppercase font-body text-[#666666] border border-gray-200 px-3 py-1.5 hover:border-[#C4A882] hover:text-[#C4A882] transition-colors"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </article>

            {/* Sidebar */}
            <aside>
              <ScrollReveal direction="right" delay={0.2}>
                <div className="sticky top-28 space-y-8">
                  {/* Article info */}
                  <div className="bg-[#F9F7F4] p-6">
                    <h4 className="font-heading text-base text-[#1A1A1A] mb-4">Thông tin bài viết</h4>
                    <div className="space-y-3 text-sm font-body">
                      <div className="flex justify-between">
                        <span className="text-[#999999]">Chủ đề</span>
                        <span className="text-[#333333]">{categoryLabel}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#999999]">Ngày đăng</span>
                        <span className="text-[#333333]">{formatDate(article.published_at)}</span>
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="bg-[#1A1A1A] p-6">
                    <h4 className="font-heading text-base text-white mb-3">Có dự án cần tư vấn?</h4>
                    <p className="text-[#999999] text-sm font-body mb-4">Liên hệ với chúng tôi để được tư vấn miễn phí.</p>
                    <Link to="/lien-he" className="btn-primary w-full justify-center text-xs">
                      Liên hệ ngay
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </aside>
          </div>
        </div>
      </section>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="section-padding bg-[#F9F7F4]">
          <div className="container-custom">
            <ScrollReveal>
              <div className="mb-12">
                <p className="section-label">Bài viết liên quan</p>
                <h2 className="section-title">Tiếp tục đọc</h2>
              </div>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {related.map((a, i) => (
                <BlogCard key={a.id} article={a} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </motion.div>
  );
}
