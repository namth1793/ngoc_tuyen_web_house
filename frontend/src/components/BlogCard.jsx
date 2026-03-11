import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export default function BlogCard({ article, index = 0 }) {
  const categoryLabel = {
    architecture: 'Kiến trúc',
    interior: 'Nội thất',
    general: 'Tin tức',
  }[article.category] || 'Tin tức';

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link to={`/tin-tuc/${article.slug}`} className="block">
        <div className="overflow-hidden bg-gray-100" style={{ aspectRatio: '16/9' }}>
          <img
            src={article.cover_image}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div className="pt-5">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs text-[#C4A882] tracking-[0.2em] uppercase font-body font-medium">
              {categoryLabel}
            </span>
            <span className="w-4 h-px bg-[#D4BEA0]" />
            <span className="text-xs text-[#999999] font-body">{formatDate(article.published_at)}</span>
          </div>
          <h3 className="font-heading text-[#1A1A1A] text-lg leading-snug mb-2 group-hover:text-[#C4A882] transition-colors duration-300 line-clamp-2">
            {article.title}
          </h3>
          <p className="text-[#666666] text-sm font-body leading-relaxed line-clamp-2">
            {article.excerpt}
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-body text-[#1A1A1A] group-hover:text-[#C4A882] transition-colors duration-300">
            Đọc tiếp
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
              <path d="M11 1L15 5M15 5L11 9M15 5H1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
