import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../utils/api';
import ProjectCard from '../components/ProjectCard';
import ScrollReveal from '../components/ScrollReveal';

const filters = [
  { value: '', label: 'Tất cả' },
  { value: 'biet-thu', label: 'Biệt thự' },
  { value: 'nha-pho', label: 'Nhà phố' },
  { value: 'cong-trinh', label: 'Công trình thương mại' },
];

export default function Architecture() {
  const [projects, setProjects] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [activeFilter, setActiveFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/projects?category=architecture')
      .then((res) => {
        setProjects(res.data.data);
        setFiltered(res.data.data);
      })
      .catch(() => setError('Không thể tải dữ liệu. Vui lòng thử lại.'))
      .finally(() => setLoading(false));
  }, []);

  const handleFilter = (value) => {
    setActiveFilter(value);
    if (!value) {
      setFiltered(projects);
    } else {
      setFiltered(projects.filter((p) => p.slug.includes(value)));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[360px] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
            alt="Kiến trúc"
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
            <p className="text-xs tracking-[0.4em] uppercase font-body text-[#C4A882] mb-4">Dự án</p>
            <h1 className="font-heading text-5xl md:text-6xl text-white">Kiến trúc</h1>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Header + Filter */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
            <ScrollReveal>
              <div>
                <p className="section-label">Danh mục dự án</p>
                <h2 className="font-heading text-2xl md:text-3xl text-[#1A1A1A]">
                  {filtered.length} công trình kiến trúc
                </h2>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="flex flex-wrap gap-2">
                {filters.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => handleFilter(f.value)}
                    className={`px-5 py-2 text-xs tracking-[0.15em] uppercase font-body border transition-all duration-300 ${
                      activeFilter === f.value
                        ? 'bg-[#C4A882] border-[#C4A882] text-white'
                        : 'border-gray-200 text-[#666666] hover:border-[#C4A882] hover:text-[#C4A882]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Projects Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="skeleton" style={{ aspectRatio: '4/3' }} />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <p className="text-[#999999] font-body">{error}</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-[#999999] font-body">Không tìm thấy dự án nào.</p>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Info band */}
      <section className="py-16 bg-[#F9F7F4]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div>
                <p className="section-label">Kiến trúc của Hoàng Kim</p>
                <h2 className="font-heading text-2xl md:text-3xl text-[#1A1A1A] mb-6">
                  Mỗi công trình là một tuyên ngôn
                </h2>
                <div className="gold-line mb-6" />
                <p className="section-subtitle">
                  Chúng tôi thiết kế kiến trúc không phải để gây ấn tượng nhất thời, mà để tạo ra những công trình trường tồn – những nơi chốn con người muốn ở lại, muốn quay về, muốn thuộc về.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="font-heading text-4xl text-[#C4A882] font-bold mb-1">150+</div>
                  <div className="text-xs tracking-[0.15em] uppercase font-body text-[#999999]">Công trình</div>
                </div>
                <div>
                  <div className="font-heading text-4xl text-[#C4A882] font-bold mb-1">15+</div>
                  <div className="text-xs tracking-[0.15em] uppercase font-body text-[#999999]">Tỉnh thành</div>
                </div>
                <div>
                  <div className="font-heading text-4xl text-[#C4A882] font-bold mb-1">8</div>
                  <div className="text-xs tracking-[0.15em] uppercase font-body text-[#999999]">Giải thưởng</div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
